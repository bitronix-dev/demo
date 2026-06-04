import { NextResponse } from "next/server";
import { getMarkup } from "@/lib/admin-store";

// Mock realtime base price oscillating around a stable level.
// We only support USDT and USDC.
function basePriceFor(asset: string): number {
  const base =
    asset === "USDT" || asset === "USDC" ? 35 : 0;
  if (!base) return 0;
  const t = Date.now() / 1000;
  const wobble = Math.sin(t / 30) * (base * 0.005);
  return Math.round((base + wobble) * 100) / 100; // 2 decimal places for stablecoins
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const asset = url.searchParams.get("asset") ?? "USDT";
  const side = url.searchParams.get("side"); // "buy" | "sell" | null

  const base = basePriceFor(asset);
  if (!base) {
    return NextResponse.json({ error: "unsupported_asset" }, { status: 400 });
  }
  const markup = getMarkup(asset);

  // Customer-facing buy and sell prices once admin markups are applied.
  const buyPrice =
    Math.round(base * (1 + markup.buyMarkupPct) * 100) / 100;
  const sellPrice =
    Math.round(base * (1 - markup.sellMarkupPct) * 100) / 100;

  // Pick the right price for the requested side; default to the
  // mid (= base) when no side is provided so admin previews still work.
  let price: number;
  if (side === "buy") price = buyPrice;
  else if (side === "sell") price = sellPrice;
  else price = base;

  return NextResponse.json({
    asset,
    side: side ?? null,
    price,
    basePrice: base,
    buyPrice,
    sellPrice,
    markup: {
      buyMarkupPct: markup.buyMarkupPct,
      sellMarkupPct: markup.sellMarkupPct,
    },
    currency: "THB",
    ts: Date.now(),
  });
}
