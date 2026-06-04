import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { audit, freezeUser, unfreezeUser } from "@/lib/admin-store";
import { findUserById } from "@/lib/store";

export async function POST(
  req: Request,
  ctx: { params: { id: string } },
) {
  const admin = getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const user = findUserById(ctx.params.id);
  if (!user) {
    return NextResponse.json({ error: "user_not_found" }, { status: 404 });
  }
  let body: { reason?: string };
  try {
    body = await req.json();
  } catch {
    body = {};
  }
  const info = freezeUser(user.id, body.reason || "unspecified", admin.id);
  audit(admin.id, admin.email, "user.freeze", user.id, {
    reason: info.reason,
  });
  return NextResponse.json({ ok: true, frozen: info });
}

export async function DELETE(
  _req: Request,
  ctx: { params: { id: string } },
) {
  const admin = getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const user = findUserById(ctx.params.id);
  if (!user) {
    return NextResponse.json({ error: "user_not_found" }, { status: 404 });
  }
  unfreezeUser(user.id);
  audit(admin.id, admin.email, "user.unfreeze", user.id);
  return NextResponse.json({ ok: true });
}
