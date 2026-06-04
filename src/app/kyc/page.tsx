"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KycBadge } from "@/components/StatusBadge";
import { SumsubMockSdk } from "@/components/SumsubMockSdk";
import { WebShell } from "@/components/WebShell";
import { useLang } from "@/contexts/LangContext";
import type { KycStatus } from "@/lib/types";

export default function KycPage() {
  const { t, lang } = useLang();
  const [status, setStatus] = useState<KycStatus | null>(null);
  const [applicantId, setApplicantId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    fetch("/api/kyc/status")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setStatus(data.kycStatus);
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
    <WebShell requireAuth>
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold">{t("kycTitle")}</h1>
          <p className="text-sm text-slate-500">{t("kycSub")}</p>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wide text-slate-500">
              {t("kycStatus")}
            </div>
            <div className="mt-2">
              {status ? <KycBadge status={status} /> : null}
            </div>
          </div>
          {status === "approved" ? (
            <Link href="/trade" className="btn-primary">
              {t("navTrade")}
            </Link>
          ) : null}
        </div>

        {status === "not_started" ? (
          <div className="card space-y-4">
            <h2 className="font-semibold">
              {lang === "th"
                ? "เตรียมเอกสารต่อไปนี้"
                : "Prepare these documents"}
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
              <li>
                {lang === "th"
                  ? "บัตรประชาชนหรือพาสปอร์ต"
                  : "National ID or passport"}
              </li>
              <li>
                {lang === "th"
                  ? "ภาพถ่ายใบหน้า (selfie)"
                  : "Selfie photo"}
              </li>
              <li>
                {lang === "th"
                  ? "เอกสารยืนยันที่อยู่ (ถ้ามี)"
                  : "Proof of address (if any)"}
              </li>
            </ul>
            <button
              type="button"
              className="btn-primary"
              onClick={start}
              disabled={starting}
            >
              {starting ? t("loading") : t("kycStart")}
            </button>
          </div>
        ) : null}

        {showSdk && applicantId ? (
          <SumsubMockSdk applicantId={applicantId} onResult={handleResult} />
        ) : null}

        {status === "approved" ? (
          <div className="card border-emerald-200 bg-emerald-50">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                ✓
              </div>
              <div>
                <div className="font-medium text-emerald-900">
                  {t("kycApproved")}
                </div>
                <p className="mt-1 text-sm text-emerald-800">
                  {lang === "th"
                    ? "บัญชีของคุณพร้อมซื้อขายแล้ว"
                    : "Your account is ready to trade."}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {status === "rejected" ? (
          <div className="card border-rose-200 bg-rose-50">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-rose-100 text-rose-700">
                !
              </div>
              <div className="flex-1">
                <div className="font-medium text-rose-900">{t("kycRejected")}</div>
                <p className="mt-1 text-sm text-rose-800">
                  {lang === "th"
                    ? "กรุณาส่งเอกสารใหม่อีกครั้ง"
                    : "Please resubmit your documents."}
                </p>
                <button
                  type="button"
                  className="btn-primary mt-3 text-sm"
                  onClick={start}
                >
                  {t("retry")}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </WebShell>
  );
}
