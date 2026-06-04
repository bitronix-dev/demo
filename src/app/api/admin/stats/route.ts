import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { adminStats } from "@/lib/admin-store";

export async function GET() {
  if (!getCurrentAdmin()) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  return NextResponse.json(adminStats());
}
