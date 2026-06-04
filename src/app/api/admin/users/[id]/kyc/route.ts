import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { audit } from "@/lib/admin-store";
import { findUserById } from "@/lib/store";
import { adminKycAction, type AdminKycAction } from "@/lib/sumsub-admin";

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
  let body: { action?: AdminKycAction; reason?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const action = body.action;
  if (
    action !== "approve" &&
    action !== "reject" &&
    action !== "reset" &&
    action !== "sync"
  ) {
    return NextResponse.json({ error: "invalid_action" }, { status: 400 });
  }

  const result = await adminKycAction(user, action, { reason: body.reason });
  audit(admin.id, admin.email, `kyc.${action}`, user.id, {
    before: result.before,
    after: result.after,
    reason: body.reason,
  });

  return NextResponse.json(result);
}
