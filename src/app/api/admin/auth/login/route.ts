import { NextResponse } from "next/server";
import { setAdminSessionCookie } from "@/lib/admin-auth";
import {
  audit,
  createAdminSession,
  findAdminByEmail,
  verifyAdminPassword,
} from "@/lib/admin-store";

export async function POST(req: Request) {
  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";

  const admin = findAdminByEmail(email);
  if (!admin || !verifyAdminPassword(admin, password)) {
    return NextResponse.json(
      { error: "invalid_credentials" },
      { status: 401 },
    );
  }
  const session = createAdminSession(admin.id);
  setAdminSessionCookie(session.token);
  audit(admin.id, admin.email, "admin.login");

  return NextResponse.json({
    ok: true,
    admin: {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    },
  });
}
