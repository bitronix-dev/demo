"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { WebShell } from "@/components/WebShell";
import { useLang } from "@/contexts/LangContext";

function VerifyEmailInner() {
  const { t } = useLang();
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [resent, setResent] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const r = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = await r.json();
      if (!r.ok) {
        setError(data.error || "verify_failed");
        return;
      }
      router.push("/kyc");
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    await fetch("/api/auth/verify-email", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setResent(true);
    setTimeout(() => setResent(false), 2000);
  }

  return (
    <WebShell>
      <div className="mx-auto max-w-md py-8">
        <div className="card">
          <h1 className="text-2xl font-bold">{t("verifyTitle")}</h1>
          <p className="mt-1 text-sm text-slate-500">{t("verifySub")}</p>
          <p className="mt-2 text-sm font-medium text-slate-700">{email}</p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label">{t("verifyCode")}</label>
              <input
                inputMode="numeric"
                maxLength={6}
                required
                className="input tracking-[0.5em] text-center text-lg"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
              />
              <p className="mt-1 text-xs text-slate-500">{t("verifyMockHint")}</p>
            </div>
            {error ? (
              <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {error}
              </div>
            ) : null}
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? t("loading") : t("verifyConfirm")}
            </button>
          </form>
          <div className="mt-3 text-center text-sm">
            <button
              type="button"
              onClick={resend}
              className="font-medium text-brand-700 hover:underline"
            >
              {resent ? t("success") : t("resendCode")}
            </button>
          </div>
        </div>
      </div>
    </WebShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailInner />
    </Suspense>
  );
}
