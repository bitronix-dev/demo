import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { clearSessionCookie, SESSION_COOKIE } from "@/lib/auth";
import { destroySession } from "@/lib/store";

export async function POST() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  destroySession(token);
  clearSessionCookie();
  return NextResponse.json({ ok: true });
}
