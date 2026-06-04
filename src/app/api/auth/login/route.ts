import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth";
import {
  createSession,
  findUserByEmail,
  verifyPassword,
} from "@/lib/store";

export async function POST(req: Request) {
  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";

  const user = findUserByEmail(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }
  if (!user.emailVerified) {
    return NextResponse.json(
      { error: "email_not_verified", userId: user.id },
      { status: 403 },
    );
  }

  const session = createSession(user.id);
  setSessionCookie(session.token);

  return NextResponse.json({
    ok: true,
    userId: user.id,
    kycStatus: user.kycStatus,
  });
}
