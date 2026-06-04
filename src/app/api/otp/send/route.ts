import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { issueOtp } from "@/lib/store";

export async function POST(req: Request) {
  const u = getCurrentUser();
  if (!u) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });

  let body: { purpose?: string };
  try {
    body = await req.json();
  } catch {
    body = {};
  }
  const purpose = body.purpose || "trade";
  issueOtp(u.id, purpose);
  return NextResponse.json({ ok: true, purpose });
}
