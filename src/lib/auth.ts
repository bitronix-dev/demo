import { cookies } from "next/headers";
import { findSession, findUserById } from "@/lib/store";
import type { User } from "@/lib/types";

export const SESSION_COOKIE = "cg_session";

export function setSessionCookie(token: string) {
  cookies().set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: false, // local dev — set true in production
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7d
  });
}

export function clearSessionCookie() {
  cookies().set({
    name: SESSION_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function getCurrentUser(): User | undefined {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const session = findSession(token);
  if (!session) return undefined;
  return findUserById(session.userId);
}
