import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth";
import {
  consumeEmailCode,
  createSession,
  findUserByEmail,
  issueEmailCode,
  updateUser,
} from "@/lib/store";

export async function POST(req: Request) {
  let body: { email?: string; code?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const code = (body.code || "").trim();

  const user = findUserByEmail(email);
  if (!user) {
    return NextResponse.json({ error: "user_not_found" }, { status: 404 });
  }
  if (!consumeEmailCode(email, code)) {
    return NextResponse.json({ error: "invalid_code" }, { status: 400 });
  }
  updateUser(user.id, { emailVerified: true });
  const session = createSession(user.id);
  setSessionCookie(session.token);

  return NextResponse.json({
    ok: true,
    userId: user.id,
    emailVerified: true,
  });
}

// Resend code
export async function PUT(req: Request) {
  let body: { email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const email = (body.email || "").trim().toLowerCase();
  if (!findUserByEmail(email)) {
    return NextResponse.json({ error: "user_not_found" }, { status: 404 });
  }
  issueEmailCode(email);
  return NextResponse.json({ ok: true });
}
