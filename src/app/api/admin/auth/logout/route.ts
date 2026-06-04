import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_SESSION_COOKIE,
  clearAdminSessionCookie,
} from "@/lib/admin-auth";
import { destroyAdminSession } from "@/lib/admin-store";

export async function POST() {
  const token = cookies().get(ADMIN_SESSION_COOKIE)?.value;
  destroyAdminSession(token);
  clearAdminSessionCookie();
  return NextResponse.json({ ok: true });
}
