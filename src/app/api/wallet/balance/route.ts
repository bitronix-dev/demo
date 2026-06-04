import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const u = getCurrentUser();
  if (!u) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  return NextResponse.json({
    THB: u.walletBalancUSDCB,
    USDT: u.walletBalanceUSDT,
    USDC: u.walletBalanceUSDC,
  });
}
