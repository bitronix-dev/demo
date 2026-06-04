"use client";

import Link from "next/link";
import { LiffShell } from "@/components/LiffShell";
import { useLang } from "@/contexts/LangContext";

export default function LiffIndex() {
  const { t, lang } = useLang();
  return (
    <LiffShell>
      <h1 className="text-xl font-bold">{t("liffWelcome")}</h1>
      <p className="mt-1 text-sm text-slate-500">{t("liffRegisterSub")}</p>
      <div className="mt-6 space-y-2">
        <Link href="/liff/register" className="btn-line block text-center">
          {t("register")}
        </Link>
        <Link
          href="/liff/kyc"
          className="btn-secondary block text-center"
        >
          {lang === "th" ? "เริ่มยืนยันตัวตน" : "Start KYC"}
        </Link>
      </div>
      <p className="mt-6 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-500">
        {t("liffOpenInLine")}
      </p>
    </LiffShell>
  );
}
