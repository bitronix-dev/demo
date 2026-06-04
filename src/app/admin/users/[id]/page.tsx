"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { KycBadge } from "@/components/StatusBadge";
import { useLang } from "@/contexts/LangContext";
import type { KycStatus, Order } from "@/lib/types";

type Detail = {
  id: string;
  email: string;
  emailVerified: boolean;
  kycStatus: KycStatus;
  kycApplicantId: string | null;
  sumsubDeepLink: string | null;
  walletBalancUSDCB: number;
  walletBalanceUSDT: number;
  walletBalanceUSDC: number;
  lineUserId: string | null;
  createdAt: string;
  frozen: {
    reason: string;
    by: string;
    ts: string;
  } | null;
  orders: Order[];
};

export default function AdminUserDetailPage() {
  const { t } = useLang();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;
  const [user, setUser] = useState<Detail | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const r = await fetch(`/api/admin/users/${id}`);
    if (!r.ok) {
      setError("User not found");
      return;
    }
    const data: Detail = await r.json();
    setUser(data);
  }

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function kycAction(action: string, reason?: string) {
    setBusy(action);
    setError(null);
    try {
      const r = await fetch(`/api/admin/users/${id}/kyc`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action, reason }),
      });
      const data = await r.json();
      if (!r.ok) {
        setError(data.error);
        return;
      }
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function freeze() {
    const reason = window.prompt(t("adminFreezeReasonPrompt"));
    if (!reason) return;
    setBusy("freeze");
    try {
      await fetch(`/api/admin/users/${id}/freeze`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function unfreeze() {
    setBusy("unfreeze");
    try {
      await fetch(`/api/admin/users/${id}/freeze`, { method: "DELETE" });
      await load();
    } finally {
      setBusy(null);
    }
  }

  if (error) {
    return (
      <AdminShell>
        <div className="card border-rose-200 bg-rose-50 text-rose-700">
          {error}
        </div>
      </AdminShell>
    );
  }

  if (!user) {
    return (
      <AdminShell>
        <div className="text-sm text-slate-500">{t("adminLoadingDots")}</div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <button
        onClick={() => router.back()}
        className="mb-3 text-xs text-slate-500 hover:underline"
      >
        ← {t("adminBack")}
      </button>
      <div className="mb-5 flex flex-wrap items-baseline gap-3">
        <h1 className="text-xl font-semibold">{user.email}</h1>
        <span className="font-mono text-xs text-slate-500">{user.id}</span>
        {user.frozen ? (
          <span className="badge bg-rose-100 text-rose-800">
            {t("adminFrozen")}
          </span>
        ) : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card">
          <h2 className="text-xs uppercase tracking-wide text-slate-500">
            {t("adminKycStatusLabel")}
          </h2>
          <div className="mt-2">
            <KycBadge status={user.kycStatus} />
          </div>
          {user.kycApplicantId ? (
            <div className="mt-2 font-mono text-xs text-slate-500">
              {user.kycApplicantId}
            </div>
          ) : null}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={() => kycAction("approve")}
              disabled={busy !== null || user.kycStatus === "approved"}
              className="btn-primary text-xs"
            >
              {busy === "approve" ? "…" : t("adminKycApproveBtn")}
            </button>
            <button
              onClick={() => {
                const reason = window.prompt(t("adminRejectReasonPrompt"));
                if (reason !== null) kycAction("reject", reason || undefined);
              }}
              disabled={busy !== null || user.kycStatus === "rejected"}
              className="btn-danger text-xs"
            >
              {busy === "reject" ? "…" : t("adminKycRejectBtn")}
            </button>
            <button
              onClick={() => kycAction("reset")}
              disabled={busy !== null}
              className="btn-secondary text-xs"
            >
              {busy === "reset" ? "…" : t("adminKycResetBtn")}
            </button>
            <button
              onClick={() => kycAction("sync")}
              disabled={busy !== null || !user.kycApplicantId}
              className="btn-secondary text-xs"
            >
              {busy === "sync" ? "…" : t("adminKycSyncBtn")}
            </button>
          </div>
          {user.sumsubDeepLink ? (
            <a
              href={user.sumsubDeepLink}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800"
            >
              {t("adminOpenInSumsub")}
            </a>
          ) : null}
        </div>

        <div className="card">
          <h2 className="text-xs uppercase tracking-wide text-slate-500">
            {t("adminWalletBalances")}
          </h2>
          <div className="mt-3 space-y-2 text-sm">
            <Row label="THB" value={user.walletBalancUSDCB.toLocaleString()} />
            <Row label="USDT" value={user.walletBalanceUSDT.toLocaleString()} />
            <Row label="USDC" value={user.walletBalanceUSDC.toLocaleString()} />
          </div>
          <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <Row
              label={t("adminEmailVerifiedRow")}
              value={user.emailVerified ? t("adminYes") : t("adminNo")}
            />
            <Row
              label={t("adminLineUser")}
              value={user.lineUserId ?? "—"}
              mono={!!user.lineUserId}
            />
            <Row
              label={t("adminCreated")}
              value={new Date(user.createdAt).toLocaleString()}
            />
          </div>
        </div>

        <div className="card">
          <h2 className="text-xs uppercase tracking-wide text-slate-500">
            {t("adminAccountControl")}
          </h2>
          {user.frozen ? (
            <>
              <div className="mt-3 rounded-lg bg-rose-50 p-3 text-xs text-rose-800">
                <div className="font-medium">{t("adminFrozen")}</div>
                <div className="mt-1">{user.frozen.reason}</div>
                <div className="mt-1 text-rose-600">
                  by {user.frozen.by} ·{" "}
                  {new Date(user.frozen.ts).toLocaleString()}
                </div>
              </div>
              <button
                onClick={unfreeze}
                disabled={busy !== null}
                className="btn-primary mt-3 w-full text-xs"
              >
                {busy === "unfreeze" ? "…" : t("adminUnfreezeBtn")}
              </button>
            </>
          ) : (
            <button
              onClick={freeze}
              disabled={busy !== null}
              className="btn-danger mt-3 w-full text-xs"
            >
              {busy === "freeze" ? "…" : t("adminFreezeBtn")}
            </button>
          )}
        </div>
      </div>

      <div className="card mt-6">
        <h2 className="mb-3 text-sm font-semibold">
          {t("adminOrderHistory")}
        </h2>
        {user.orders.length === 0 ? (
          <div className="rounded-lg bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
            {t("adminNoOrdersYet")}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="py-2">{t("adminOrderTimeCol")}</th>
                <th>{t("adminSideLabel")}</th>
                <th>{t("adminAssetLabel")}</th>
                <th className="text-right">{t("adminOrderAmountCol")}</th>
                <th className="text-right">{t("adminOrderPriceCol")}</th>
                <th className="text-right">{t("adminOrderTotalCol")}</th>
              </tr>
            </thead>
            <tbody>
              {user.orders.map((o) => (
                <tr key={o.id} className="border-t border-slate-100">
                  <td className="py-2 text-xs text-slate-500">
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
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="mt-6 text-xs text-slate-500">
        <Link href="/admin/users" className="hover:underline">
          {t("adminAllUsersLink")}
        </Link>
      </div>
    </AdminShell>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string | number;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-slate-500">{label}</span>
      <span className={mono ? "font-mono text-xs" : "font-medium"}>
        {value}
      </span>
    </div>
  );
}
