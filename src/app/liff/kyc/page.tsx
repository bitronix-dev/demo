"use client";

import { useEffect, useState } from "react";
import { KycBadge } from "@/components/StatusBadge";
import { LiffShell } from "@/components/LiffShell";
import { SumsubMockSdk } from "@/components/SumsubMockSdk";
import { useLang } from "@/contexts/LangContext";
import { closeLiff } from "@/lib/liff-mock";
import type { KycStatus } from "@/lib/types";

export default function LiffKycPage() {
  const { t, lang } = useLang();
  const [status, setStatus] = useState<KycStatus | null>(null);
  const [applicantId, setApplicantId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    fetch("/api/kyc/status")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setStatus(data.kycStatus);
      });
  }, []);

  async function start() {
    setStarting(true);
    try {
      const r = await fetch("/api/kyc/start", { method: "POST" });
      const data = await r.json();
      if (r.ok) {
        setApplicantId(data.applicantId);
        setStatus("pending");
      }
    } finally {
      setStarting(false);
    }
  }

  function handleResult(result: "approved" | "rejected" | "review") {
    setStatus(result);
  }

  const showSdk =
    applicantId !== null && (status === "pending" || status === "review");

  return (
    <LiffShell step={3}>
      <h1 className="text-xl font-bold">{t("kycTitle")}</h1>
      <p className="mt-1 text-sm text-slate-500">{t("kycSub")}</p>

      <div className="card mt-4 flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">
            {t("kycStatus")}
          </div>
          <div className="mt-2">
            {status ? <KycBadge status={status} /> : null}
          </div>
        </div>
      </div>

      {status === "not_started" ? (
        <div className="mt-4 space-y-3">
          <button
            type="button"
            onClick={start}
            disabled={starting}
            className="btn-line w-full"
          >
            {starting ? t("loading") : t("kycStart")}
          </button>
        </div>
      ) : null}

      {showSdk && applicantId ? (
        <div className="mt-4">
          <SumsubMockSdk applicantId={applicantId} onResult={handleResult} />
        </div>
      ) : null}

      {status === "approved" ? (
        <div className="mt-4 space-y-3">
          <div className="card border-emerald-200 bg-emerald-50">
            <div className="font-medium text-emerald-900">
              ✅ {t("kycApproved")}
            </div>
            <p className="mt-1 text-sm text-emerald-800">
              {lang === "th"
                ? "เปิดแชทเพื่อเริ่มซื้อขายได้เลย"
                : "Open chat to start trading."}
            </p>
          </div>
          <button type="button" onClick={closeLiff} className="btn-line w-full">
            {t("liffBackToLine")}
          </button>
        </div>
      ) : null}

      {status === "rejected" ? (
        <div className="mt-4 space-y-3">
          <div className="card border-rose-200 bg-rose-50">
            <div className="font-medium text-rose-900">{t("kycRejected")}</div>
          </div>
          <button type="button" onClick={start} className="btn-line w-full">
            {t("retry")}
          </button>
        </div>
      ) : null}
    </LiffShell>
  );
}
