"use client";

import { useState } from "react";
import { useLang } from "@/contexts/LangContext";

/**
 * Mock Sumsub WebSDK widget.
 *
 * Real integration:
 *
 *   import snsWebSdk from "@sumsub/websdk";
 *   const sdk = snsWebSdk
 *     .init(accessToken, () => fetch("/api/kyc/start").then(r => r.json()).then(r => r.accessToken))
 *     .withConf({ lang: "th" })
 *     .on("idCheck.onApplicantStatusChanged", (e) => console.log(e))
 *     .build();
 *   sdk.launch("#sumsub-container");
 *
 * For the demo we render a styled "iframe" placeholder + buttons that
 * POST to /api/kyc/webhook so the rest of the flow works end-to-end.
 */
export function SumsubMockSdk({
  applicantId,
  onResult,
}: {
  applicantId: string;
  onResult: (status: "approved" | "rejected" | "review") => void;
}) {
  const { t, lang } = useLang();
  const [busy, setBusy] = useState<string | null>(null);

  async function submit(result: "approved" | "rejected" | "review") {
    setBusy(result);
    try {
      await fetch("/api/kyc/webhook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ applicantId, result }),
      });
      onResult(result);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          <span className="text-sm font-medium text-slate-700">
            {t("kycMockTitle")}
          </span>
        </div>
        <code className="text-[10px] text-slate-400">{applicantId}</code>
      </div>

      <div className="space-y-3 rounded-lg bg-white p-5 ring-1 ring-slate-200">
        <div className="text-xs text-slate-500">
          {lang === "th" ? "ขั้นตอน 1 / 3" : "Step 1 / 3"}
        </div>
        <div className="font-medium">
          {lang === "th" ? "อัปโหลดบัตรประชาชน" : "Upload your ID"}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="aspect-[3/2] rounded-lg bg-slate-100 ring-1 ring-slate-200">
            <div className="grid h-full place-items-center text-xs text-slate-400">
              {lang === "th" ? "ด้านหน้า" : "Front"}
            </div>
          </div>
          <div className="aspect-[3/2] rounded-lg bg-slate-100 ring-1 ring-slate-200">
            <div className="grid h-full place-items-center text-xs text-slate-400">
              {lang === "th" ? "ด้านหลัง" : "Back"}
            </div>
          </div>
        </div>
        <div className="text-xs text-slate-500">{t("kycMockSub")}</div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-primary"
          disabled={busy !== null}
          onClick={() => submit("approved")}
        >
          {busy === "approved"
            ? t("loading")
            : t("kycMockApprove")}
        </button>
        <button
          type="button"
          className="btn-danger"
          disabled={busy !== null}
          onClick={() => submit("rejected")}
        >
          {busy === "rejected" ? t("loading") : t("kycMockReject")}
        </button>
        <button
          type="button"
          className="btn-secondary"
          disabled={busy !== null}
          onClick={() => submit("review")}
        >
          {busy === "review"
            ? t("loading")
            : lang === "th"
              ? "ส่งผล: ตรวจสอบ"
              : "Submit: Review"}
        </button>
      </div>
    </div>
  );
}
