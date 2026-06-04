import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";

export async function GET() {
  const a = getCurrentAdmin();
  if (!a) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  return NextResponse.json({
    id: a.id,
    email: a.email,
    name: a.name,
    role: a.role,
  });
}
