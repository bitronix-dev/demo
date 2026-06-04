import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { adminStore } from "@/lib/admin-store";

export async function GET(req: Request) {
  if (!getCurrentAdmin()) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const url = new URL(req.url);
  const limit = Math.min(
    Number(url.searchParams.get("limit") ?? "50") || 50,
    500,
  );
  return NextResponse.json({
    entries: adminStore.audit.slice(0, limit),
  });
}
