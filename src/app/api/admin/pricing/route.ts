import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { adminStore, audit, setMarkup } from "@/lib/admin-store";

export async function GET() {
  if (!getCurrentAdmin()) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const items = Array.from(adminStore.pricing.entries()).map(([asset, m]) => ({
    asset,
    ...m,
  }));
  return NextResponse.json({ items });
}

export async function PUT(req: Request) {
  const admin = getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  let body: {
    asset?: string;
    buyMarkupPct?: number;
    sellMarkupPct?: number;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const asset = body.asset;
  if (!asset || typeof asset !== "string") {
    return NextResponse.json({ error: "missing_asset" }, { status: 400 });
  }
  // Validate ranges so admins can't enter -50% or 9999%
  const validate = (v: number | undefined) =>
    v === undefined ||
    (Number.isFinite(v) && v >= -0.5 && v <= 0.5);
  if (
    !validate(body.buyMarkupPct) ||
    !validate(body.sellMarkupPct)
  ) {
    return NextResponse.json(
      { error: "invalid_markup_range" },
      { status: 400 },
    );
  }
  const next = setMarkup(
    asset,
    {
      buyMarkupPct: body.buyMarkupPct,
      sellMarkupPct: body.sellMarkupPct,
    },
    admin.id,
  );
  audit(admin.id, admin.email, "pricing.update", asset, next);
  return NextResponse.json({ ok: true, asset, ...next });
}
