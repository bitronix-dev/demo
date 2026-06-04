import { NextResponse } from "next/server";
import { createUser, findUserByEmail, issueEmailCode } from "@/lib/store";

export async function POST(req: Request) {
  let body: { email?: string; password?: string; lineUserId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "weak_password" }, { status: 400 });
  }
  if (findUserByEmail(email)) {
    return NextResponse.json({ error: "email_exists" }, { status: 409 });
  }

  const user = createUser(email, password);
  if (body.lineUserId) {
    user.lineUserId = body.lineUserId;
  }
  issueEmailCode(email);

  return NextResponse.json({
    ok: true,
    userId: user.id,
    email: user.email,
    nextStep: "verify_email",
  });
}
