import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const u = getCurrentUser();
  if (!u) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  return NextResponse.json({
    id: u.id,
    email: u.email,
    emailVerified: u.emailVerified,
    kycStatus: u.kycStatus,
  });
}
