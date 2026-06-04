import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { adminStore } from "@/lib/admin-store";
import { store } from "@/lib/store";

export async function GET(req: Request) {
  if (!getCurrentAdmin()) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") || "").toLowerCase();
  const status = url.searchParams.get("status") || "all";

  const users = Array.from(store.users.values())
    .filter((u) =>
      q ? u.email.includes(q) || u.id.includes(q) : true,
    )
    .filter((u) => (status === "all" ? true : u.kycStatus === status))
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .map((u) => ({
      id: u.id,
      email: u.email,
      emailVerified: u.emailVerified,
      kycStatus: u.kycStatus,
      kycApplicantId: u.kycApplicantId ?? null,
      createdAt: u.createdAt,
      lineUserId: u.lineUserId ?? null,
      frozen: adminStore.frozen.has(u.id),
    }));

  return NextResponse.json({ users, total: users.length });
}
