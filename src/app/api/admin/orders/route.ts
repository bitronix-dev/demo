import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { store } from "@/lib/store";

export async function GET(req: Request) {
  if (!getCurrentAdmin()) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const url = new URL(req.url);
  const side = url.searchParams.get("side");
  const asset = url.searchParams.get("asset");
  const userId = url.searchParams.get("userId");

  const orders = store.orders
    .filter((o) => (side ? o.side === side : true))
    .filter((o) => (asset ? o.asset === asset : true))
    .filter((o) => (userId ? o.userId === userId : true))
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  const totalVolume = orders.reduce((sum, o) => sum + o.total, 0);

  return NextResponse.json({
    orders,
    total: orders.length,
    totalVolume,
  });
}
