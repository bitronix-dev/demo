"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { KycBadge } from "@/components/StatusBadge";
import { useLang } from "@/contexts/LangContext";
import type { KycStatus } from "@/lib/types";

type Row = {
  id: string;
  email: string;
  emailVerified: boolean;
  kycStatus: KycStatus;
  kycApplicantId: string | null;
  createdAt: string;
  frozen: boolean;
  lineUserId: string | null;
};

export default function AdminUsersPage() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const url = new URL("/api/admin/users", window.location.origin);
      if (q) url.searchParams.set("q", q);
      if (status !== "all") url.searchParams.set("status", status);
      const r = await fetch(url.toString());
      const data = await r.json();
      setRows(data.users ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  return (
    <AdminShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("adminUsersTitle")}</h1>
        <div className="text-xs text-slate-500">
          {rows.length}{" "}
          {rows.length === 1 ? t("adminUserUnit") : t("adminUsersUnit")}
        </div>
      </div>

      <div className="card mb-4 flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[200px]">
          <label className="label">{t("adminSearchLabel")}</label>
          <input
            className="input"
            placeholder={t("adminSearchPh")}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load()}
          />
        </div>
        <div>
          <label className="label">{t("adminKycStatusLabel")}</label>
          <select
            className="input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">{t("adminAll")}</option>
            <option value="not_started">{t("adminNotStarted")}</option>
            <option value="pending">{t("adminPending")}</option>
            <option value="review">{t("adminReview")}</option>
            <option value="approved">{t("adminApproved")}</option>
            <option value="rejected">{t("adminRejected")}</option>
          </select>
        </div>
        <button onClick={load} className="btn-primary">
          {loading ? t("adminLoadingDots") : t("adminSearchBtn")}
        </button>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-2.5">{t("adminTableEmail")}</th>
              <th>{t("adminTableUserId")}</th>
              <th>{t("adminTableKyc")}</th>
              <th>{t("adminTableEmailVerified")}</th>
              <th>{t("adminTableSource")}</th>
              <th>{t("adminTableCreated")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                  {t("adminNoUsersMatch")}
                </td>
              </tr>
            ) : (
              rows.map((u) => (
                <tr key={u.id} className="border-t border-slate-100">
                  <td className="px-4 py-2.5 font-medium">
                    {u.email}{" "}
                    {u.frozen ? (
                      <span className="ml-1 badge bg-rose-100 text-rose-800">
                        {t("adminFrozen")}
                      </span>
                    ) : null}
                  </td>
                  <td className="font-mono text-xs text-slate-500">{u.id}</td>
                  <td>
                    <KycBadge status={u.kycStatus} />
                  </td>
                  <td className="text-xs">
                    {u.emailVerified ? (
                      <span className="text-emerald-600">
                        ✓ {t("adminYes")}
                      </span>
                    ) : (
                      <span className="text-slate-400">{t("adminNo")}</span>
                    )}
                  </td>
                  <td className="text-xs text-slate-600">
                    {u.lineUserId ? t("adminSourceLine") : t("adminSourceWebsite")}
                  </td>
                  <td className="text-xs text-slate-500">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <Link
                      href={`/admin/users/${u.id}`}
                      className="text-xs font-medium text-brand-700 hover:underline"
                    >
                      {t("adminView")} →
                    </Link>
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
