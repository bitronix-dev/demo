import { cookies } from "next/headers";
import {
  findAdminById,
  findAdminSession,
} from "@/lib/admin-store";
import type { Admin } from "@/lib/admin-types";

export const ADMIN_SESSION_COOKIE = "cg_admin_session";

export function setAdminSessionCookie(token: string) {
  cookies().set({
    name: ADMIN_SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: false, // set true in production
    path: "/",
    maxAge: 60 * 60 * 12, // 12h
  });
}

export function clearAdminSessionCookie() {
  cookies().set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function getCurrentAdmin(): Admin | undefined {
  const token = cookies().get(ADMIN_SESSION_COOKIE)?.value;
  const s = findAdminSession(token);
  if (!s) return undefined;
  return findAdminById(s.adminId);
}
