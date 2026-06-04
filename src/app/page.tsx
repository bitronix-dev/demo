"use client";

import Link from "next/link";
import { WebShell } from "@/components/WebShell";
import { useLang } from "@/contexts/LangContext";

export default function LandingPage() {
  const { t, lang } = useLang();

  return (
    <WebShell>
      <section className="grid gap-10 py-8 md:grid-cols-2 md:py-16">
        <div className="flex flex-col justify-center">
          <span className="mb-3 inline-block w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            {lang === "th" ? "เปิดบัญชีฟรี" : "Open an account for free"}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            {t("landingHero")}
          </h1>
          <p className="mt-4 max-w-md text-slate-600">{t("landingSub")}</p>
          <div className="mt-6 flex gap-3">
            <Link href="/register" className="btn-primary">
              {t("ctaGetStarted")}
            </Link>
            <Link href="/login" className="btn-secondary">
              {t("ctaSignIn")}
            </Link>
          </div>
          <div className="mt-8 grid max-w-md grid-cols-3 gap-4 text-center">
            <Stat label={lang === "th" ? "ผู้ใช้" : "Users"} value="120k+" />
            <Stat label={lang === "th" ? "เหรียญ" : "Assets"} value="50+" />
            <Stat label="Uptime" value="99.9%" />
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500">USDT / THB</div>
                <div className="text-2xl font-bold">฿2,400,000</div>
              </div>
              <span className="badge-approved">+1.2%</span>
            </div>
            <div className="h-32 w-full rounded-lg bg-gradient-to-br from-brand-50 to-brand-100">
              <svg viewBox="0 0 200 80" className="h-full w-full">
                <polyline
                  points="0,60 20,55 40,58 60,40 80,45 100,30 120,35 140,20 160,28 180,18 200,22"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button className="btn-primary text-sm">{t("buy")}</button>
              <button className="btn-secondary text-sm">{t("sell")}</button>
            </div>
          </div>
        </div>
      </section>
    </WebShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}
