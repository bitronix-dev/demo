"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { useLang } from "@/contexts/LangContext";
import type { Order } from "@/lib/types";

export default function AdminOrdersPage() {
  const { t } = useLang();
  const [orders, setOrders] = useState<Order[]>([]);
  const [side, setSide] = useState<string>("all");
  const [asset, setAsset] = useState<string>("all");
  const [totalVolume, setTotalVolume] = useState(0);

  async function load() {
    const url = new URL("/api/admin/orders", window.location.origin);
    if (side !== "all") url.searchParams.set("side", side);
    if (asset !== "all") url.searchParams.set("asset", asset);
    const r = await fetch(url.toString());
    const data = await r.json();
    setOrders(data.orders ?? []);
    setTotalVolume(data.totalVolume ?? 0);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side, asset]);

  return (
    <AdminShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("adminOrdersTitle")}</h1>
        <div className="text-xs text-slate-500">
          {orders.length} · ฿{totalVolume.toLocaleString()} {t("adminTotalVolume")}
        </div>
      </div>

      <div className="card mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="label">{t("adminSideLabel")}</label>
          <select
            className="input"
            value={side}
            onChange={(e) => setSide(e.target.value)}
          >
            <option value="all">{t("adminAll")}</option>
            <option value="buy">{t("adminBuyOpt")}</option>
            <option value="sell">{t("adminSellOpt")}</option>
          </select>
        </div>
        <div>
          <label className="label">{t("adminAssetLabel")}</label>
          <select
            className="input"
            value={asset}
            onChange={(e) => setAsset(e.target.value)}
          >
            <option value="all">{t("adminAll")}</option>
            <option value="USDT">USDT</option>
            <option value="USDC">USDC</option>
          </select>
        </div>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-2.5">{t("adminOrderTimeCol")}</th>
              <th>{t("adminOrderIdCol")}</th>
              <th>{t("adminOrderUserCol")}</th>
              <th>{t("adminSideLabel")}</th>
              <th>{t("adminAssetLabel")}</th>
              <th className="text-right">{t("adminOrderAmountCol")}</th>
              <th className="text-right">{t("adminOrderPriceCol")}</th>
              <th className="text-right">{t("adminOrderTotalCol")}</th>
              <th>{t("adminOrderStatusCol")}</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
                  {t("adminNoOrdersMatch")}
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id} className="border-t border-slate-100">
                  <td className="px-4 py-2 text-xs text-slate-500">
                    {new Date(o.createdAt).toLocaleString()}
                  </td>
                  <td className="font-mono text-xs">{o.id}</td>
                  <td>
                    <Link
                      href={`/admin/users/${o.userId}`}
                      className="font-mono text-xs text-brand-700 hover:underline"
                    >
                      {o.userId}
                    </Link>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        o.side === "buy"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {o.side}
                    </span>
                  </td>
                  <td>{o.asset}</td>
                  <td className="text-right">
                    {o.amount} {o.asset}
                  </td>
                  <td className="text-right">฿{o.price.toLocaleString()}</td>
                  <td className="text-right font-semibold">
                    ฿{o.total.toLocaleString()}
                  </td>
                  <td>
                    <span className="badge bg-slate-100 text-slate-700">
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
