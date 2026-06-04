"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KycBadge } from "@/components/StatusBadge";
import { WebShell } from "@/components/WebShell";
import { useLang } from "@/contexts/LangContext";
import type { KycStatus, Order } from "@/lib/types";

type Me = { email: string; kycStatus: KycStatus } | null;
type Balance = { THB: number; USDT: number; USDC: number } | null;

export default function DashboardPage() {
  const { t, lang } = useLang();
  const [me, setMe] = useState<Me>(null);
  const [bal, setBal] = useState<Balance>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/wallet/balance").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/trade/order").then((r) => (r.ok ? r.json() : { orders: [] })),
    ]).then(([m, b, o]) => {
      setMe(m);
      setBal(b);
      setOrders(o?.orders ?? []);
    });
  }, []);

  return (
    <WebShell requireAuth>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">{t("dashTitle")}</h1>
          <p className="text-sm text-slate-500">{me?.email}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="card md:col-span-2">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500">
                  {t("walletBalance")}
                </div>
                <div className="mt-1 text-3xl font-bold">
                  ฿{(bal?.THB ?? 0).toLocaleString()}
                </div>
              </div>
              <Link href="/trade" className="btn-primary text-sm">
                {t("navTrade")}
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <AssetRow asset="USDT" amount={bal?.USDT ?? 0} />
              <AssetRow asset="USDC" amount={bal?.USDC ?? 0} />
            </div>
          </div>
          <div className="card">
            <div className="text-xs uppercase tracking-wide text-slate-500">
              {t("kycStatus")}
            </div>
            <div className="mt-2">
              {me ? <KycBadge status={me.kycStatus} /> : null}
            </div>
            {me && me.kycStatus !== "approved" ? (
              <Link href="/kyc" className="mt-4 inline-flex btn-primary text-sm">
                {me.kycStatus === "not_started"
                  ? t("kycStart")
                  : lang === "th"
                    ? "ดูสถานะ"
                    : "View status"}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold">{t("recentActivity")}</h2>
          </div>
          {orders.length === 0 ? (
            <div className="rounded-lg bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
              {t("noActivity")}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase text-slate-500">
                  <tr>
                    <th className="py-2">{lang === "th" ? "เวลา" : "Time"}</th>
                    <th>{lang === "th" ? "ประเภท" : "Type"}</th>
                    <th>{t("asset")}</th>
                    <th className="text-right">{t("amount")}</th>
                    <th className="text-right">{t("total")}</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-t border-slate-100">
                      <td className="py-2 text-slate-500">
                        {new Date(o.createdAt).toLocaleString()}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            o.side === "buy"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {o.side === "buy" ? t("buy") : t("sell")}
                        </span>
                      </td>
                      <td>{o.asset}</td>
                      <td className="text-right">
                        {o.amount} {o.asset}
                      </td>
                      <td className="text-right font-medium">
                        ฿{o.total.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </WebShell>
  );
}

function AssetRow({ asset, amount }: { asset: string; amount: number }) {
  return (
    <div className="rounded-lg bg-slate-50 px-4 py-3">
      <div className="text-xs uppercase tracking-wide text-slate-500">
        {asset}
      </div>
      <div className="mt-0.5 text-lg font-semibold">{amount}</div>
    </div>
  );
}
