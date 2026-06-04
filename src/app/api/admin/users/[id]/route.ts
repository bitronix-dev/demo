import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { adminStore } from "@/lib/admin-store";
import { findUserById, listOrders } from "@/lib/store";
import { sumsubDeepLink } from "@/lib/sumsub-admin";

export async function GET(
  _req: Request,
  ctx: { params: { id: string } },
) {
  if (!getCurrentAdmin()) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const u = findUserById(ctx.params.id);
  if (!u) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  const frozen = adminStore.frozen.get(u.id) ?? null;

  return NextResponse.json({
    id: u.id,
    email: u.email,
    emailVerified: u.emailVerified,
    kycStatus: u.kycStatus,
    kycApplicantId: u.kycApplicantId ?? null,
    sumsubDeepLink: sumsubDeepLink(u.kycApplicantId),
    walletBalancUSDCB: u.walletBalancUSDCB,
    walletBalanceUSDT: u.walletBalanceUSDT,
    walletBalanceUSDC: u.walletBalanceUSDC,
    lineUserId: u.lineUserId ?? null,
    createdAt: u.createdAt,
    frozen,
    orders: listOrders(u.id),
  });
}
