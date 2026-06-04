"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { useLang } from "@/contexts/LangContext";

type Stats = {
  totalUsers: number;
  verifiedEmail: number;
  kyc: {
    not_started: number;
    pending: number;
    review: number;
    approved: number;
    rejected: number;
  };
  orders: { total: number; last24h: number; volume24hTHB: number };
  frozenCount: number;
} | null;

type AuditEntry = {
  id: string;
  ts: string;
  adminEmail: string;
  action: string;
  target?: string;
};

export default function AdminHome() {
  const { t } = useLang();
  const [stats, setStats] = useState<Stats>(null);
  const [audit, setAudit] = useState<AuditEntry[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/stats").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/admin/audit?limit=12").then((r) =>
        r.ok ? r.json() : { entries: [] },
      ),
    ]).then(([s, a]) => {
      setStats(s);
      setAudit(a.entries ?? []);
    });
  }, []);

  return (
    <AdminShell>
      <div className="mb-5 flex items-baseline justify-between">
        <h1 className="text-xl font-semibold">{t("adminOverviewTitle")}</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Stat label={t("adminTotalUsers")} value={stats?.totalUsers ?? "—"} />
        <Stat
          label={t("adminKycApprovedCount")}
          value={stats?.kyc.approved ?? "—"}
          tone="emerald"
        />
        <Stat
          label={t("adminKycPendingCount")}
          value={(stats?.kyc.pending ?? 0) + (stats?.kyc.review ?? 0)}
          tone="amber"
        />
        <Stat
          label={t("adminFrozenAccounts")}
          value={stats?.frozenCount ?? "—"}
          tone="rose"
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="card md:col-span-2">
          <h2 className="text-sm font-semibold">{t("adminOrders24h")}</h2>
          <div className="mt-3 grid grid-cols-3 gap-4">
            <Sub label={t("adminCount")} value={stats?.orders.last24h ?? 0} />
            <Sub
              label={t("adminVolumeTHB")}
              value={`฿${(stats?.orders.volume24hTHB ?? 0).toLocaleString()}`}
            />
            <Sub
              label={t("adminLifetimeOrders")}
              value={stats?.orders.total ?? 0}
            />
          </div>
          <div className="mt-5 flex gap-2 text-xs">
            <Link href="/admin/orders" className="btn-secondary text-xs">
              {t("adminViewOrderLog")}
            </Link>
            <Link href="/admin/pricing" className="btn-secondary text-xs">
              {t("adminAdjustPricing")}
            </Link>
          </div>
        </div>
        <div className="card">
          <h2 className="text-sm font-semibold">{t("adminKycBreakdown")}</h2>
          <div className="mt-3 space-y-2 text-sm">
            <Row label={t("adminNotStarted")} value={stats?.kyc.not_started ?? 0} />
            <Row label={t("adminPending")} value={stats?.kyc.pending ?? 0} />
            <Row label={t("adminReview")} value={stats?.kyc.review ?? 0} />
            <Row label={t("adminApproved")} value={stats?.kyc.approved ?? 0} />
            <Row label={t("adminRejected")} value={stats?.kyc.rejected ?? 0} />
          </div>
          <Link
            href="/admin/kyc"
            className="btn-secondary mt-4 inline-flex w-full justify-center text-xs"
          >
            {t("adminOpenKycQueue")}
          </Link>
        </div>
      </div>

      <div className="card mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold">{t("adminRecentActions")}</h2>
          <span className="text-xs text-slate-500">{t("adminLiveAuditLog")}</span>
        </div>
        {audit.length === 0 ? (
          <div className="rounded-lg bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
            {t("adminNoActionsYet")}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="py-1.5">{t("adminTime")}</th>
                <th>{t("adminActor")}</th>
                <th>{t("adminAction")}</th>
                <th>{t("adminTarget")}</th>
              </tr>
            </thead>
            <tbody>
              {audit.map((a) => (
                <tr key={a.id} className="border-t border-slate-100">
                  <td className="py-1.5 font-mono text-xs text-slate-500">
                    {new Date(a.ts).toLocaleTimeString()}
                  </td>
                  <td>{a.adminEmail}</td>
                  <td>
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                      {a.action}
                    </code>
                  </td>
                  <td className="font-mono text-xs text-slate-500">
                    {a.target || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}

function Stat({
  label,
  value,
  tone = "slate",
}: {
  label: string;
  value: number | string;
  tone?: "slate" | "emerald" | "amber" | "rose";
}) {
  const colors: Record<string, string> = {
    slate: "text-slate-900",
    emerald: "text-emerald-600",
    amber: "text-amber-600",
    rose: "text-rose-600",
  };
  return (
    <div className="card">
      <div className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className={`mt-1 text-3xl font-bold ${colors[tone]}`}>{value}</div>
    </div>
  );
}

function Sub({ label, value }: { label: string; value: number | string }) {
  return (
    <div>
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-0.5 text-lg font-semibold">{value}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-600">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
