import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { isUserFrozen } from "@/lib/admin-store";
import {
  consumeOtp,
  createOrder,
  listOrders,
  updateUser,
} from "@/lib/store";
import type { User } from "@/lib/types";

export async function GET() {
  const u = getCurrentUser();
  if (!u) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  return NextResponse.json({ orders: listOrders(u.id) });
}

const ASSET_BALANCE_KEY = {
  USDT: "walletBalanceUSDT",
  USDC: "walletBalanceUSDC",
} as const satisfies Record<"USDT" | "USDC", keyof User>;

export async function POST(req: Request) {
  const u = getCurrentUser();
  if (!u) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  if (u.kycStatus !== "approved") {
    return NextResponse.json({ error: "kyc_required" }, { status: 403 });
  }
  if (isUserFrozen(u.id)) {
    return NextResponse.json({ error: "account_frozen" }, { status: 403 });
  }

  let body: {
    side?: "buy" | "sell";
    asset?: "USDT" | "USDC";
    amount?: number;
    price?: number;
    otp?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const side = body.side;
  const asset = body.asset;
  const amount = Number(body.amount);
  const price = Number(body.price);
  const otp = body.otp || "";

  if (side !== "buy" && side !== "sell") {
    return NextResponse.json({ error: "invalid_side" }, { status: 400 });
  }
  if (asset !== "USDT" && asset !== "USDC") {
    return NextResponse.json({ error: "invalid_asset" }, { status: 400 });
  }
  if (!(amount > 0) || !(price > 0)) {
    return NextResponse.json({ error: "invalid_amount" }, { status: 400 });
  }
  if (!consumeOtp(u.id, "trade", otp)) {
    return NextResponse.json({ error: "invalid_otp" }, { status: 400 });
  }

  const total = amount * price;
  const balanceKey = ASSET_BALANCE_KEY[asset];

  if (side === "buy") {
    if (u.walletBalancUSDCB < total) {
      return NextResponse.json({ error: "insufficient_thb" }, { status: 400 });
    }
    updateUser(u.id, {
      walletBalancUSDCB: u.walletBalancUSDCB - total,
      [balanceKey]: (u[balanceKey] as number) + amount,
    } as Partial<User>);
  } else {
    if ((u[balanceKey] as number) < amount) {
      return NextResponse.json({ error: "insufficient_asset" }, { status: 400 });
    }
    updateUser(u.id, {
      walletBalancUSDCB: u.walletBalancUSDCB + total,
      [balanceKey]: (u[balanceKey] as number) - amount,
    } as Partial<User>);
  }

  const order = createOrder({
    userId: u.id,
    side,
    asset,
    amount,
    price,
    total,
    status: "filled",
  });

  return NextResponse.json({ ok: true, order });
}
