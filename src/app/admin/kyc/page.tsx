"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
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
};

export default function AdminKycQueuePage() {
  const { t } = useLang();
  const [tab, setTab] = useState<KycStatus | "all">("pending");
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const url = new URL("/api/admin/users", window.location.origin);
      if (tab !== "all") url.searchParams.set("status", tab);
      const r = await fetch(url.toString());
      const data = await r.json();
      setRows(data.users ?? []);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    load();
  }, [load]);

  async function kycAction(userId: string, action: string, reason?: string) {
    setBusy(`${userId}:${action}`);
    try {
      await fetch(`/api/admin/users/${userId}/kyc`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action, reason }),
      });
      await load();
    } finally {
      setBusy(null);
    }
  }

  function sumsubDeepLink(applicantId: string | null) {
    if (!applicantId) return null;
    return `https://cockpit.sumsub.com/checkus/#/applicant/${applicantId}/basicInfo`;
  }

  const tabs: { key: KycStatus | "all"; label: string }[] = [
    { key: "pending", label: t("adminPending") },
    { key: "review", label: t("adminReview") },
    { key: "approved", label: t("adminApproved") },
    { key: "rejected", label: t("adminRejected") },
    { key: "all", label: t("adminAll") },
  ];

  return (
    <AdminShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("adminKycQueueTitle")}</h1>
        <div className="text-xs text-slate-500">
          {loading
            ? t("adminLoadingDots")
            : `${rows.length} ${t("adminApplicantsUnit")}`}
        </div>
      </div>

      <div className="mb-4 flex gap-1 rounded-lg bg-slate-100 p-1">
        {tabs.map((tabItem) => (
          <button
            key={tabItem.key}
            onClick={() => setTab(tabItem.key)}
            className={`flex-1 rounded-md py-2 text-sm font-medium transition ${
              tab === tabItem.key
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tabItem.label}
          </button>
        ))}
      </div>

      <div className="card p-0">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-2.5">{t("adminUserCol")}</th>
              <th>{t("adminApplicantCol")}</th>
              <th>{t("adminStatusCol")}</th>
              <th>{t("adminSubmittedCol")}</th>
              <th className="px-4 text-right">{t("adminActionsCol")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                  {t("adminQueueEmpty")}
                </td>
              </tr>
            ) : (
              rows.map((u) => {
                const deepLink = sumsubDeepLink(u.kycApplicantId);
                return (
                  <tr key={u.id} className="border-t border-slate-100">
                    <td className="px-4 py-2.5">
                      <Link
                        href={`/admin/users/${u.id}`}
                        className="font-medium text-brand-700 hover:underline"
                      >
                        {u.email}
                      </Link>
                      <div className="font-mono text-[10px] text-slate-500">
                        {u.id}
                      </div>
                    </td>
                    <td className="font-mono text-xs text-slate-500">
                      {u.kycApplicantId ?? "—"}
                    </td>
                    <td>
                      <KycBadge status={u.kycStatus} />
                    </td>
                    <td className="text-xs text-slate-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <div className="inline-flex gap-1.5">
                        {deepLink ? (
                          <a
                            href={deepLink}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-secondary text-xs"
                            title={t("adminSumsubReviewTooltip")}
                          >
                            {t("adminSumsubBtn")}
                          </a>
                        ) : null}
                        <button
                          onClick={() => kycAction(u.id, "approve")}
                          disabled={
                            busy !== null || u.kycStatus === "approved"
                          }
                          className="btn-primary text-xs"
                        >
                          {busy === `${u.id}:approve`
                            ? "…"
                            : t("adminKycApproveBtn")}
                        </button>
                        <button
                          onClick={() => {
                            const reason = window.prompt(
                              t("adminRejectReasonPrompt"),
                            );
                            if (reason !== null)
                              kycAction(u.id, "reject", reason || undefined);
                          }}
                          disabled={
                            busy !== null || u.kycStatus === "rejected"
                          }
                          className="btn-danger text-xs"
                        >
                          {busy === `${u.id}:reject`
                            ? "…"
                            : t("adminKycRejectBtn")}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-500">{t("adminKycFootnote")}</p>
    </AdminShell>
  );
}
