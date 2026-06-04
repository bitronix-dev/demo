"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { WebShell } from "@/components/WebShell";
import { useLang } from "@/contexts/LangContext";

export default function RegisterPage() {
  const { t } = useLang();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError(t("passwordRule"));
      return;
    }
    if (password !== confirm) {
      setError(
        t("password") + " ≠ " + t("confirmPassword"),
      );
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await r.json();
      if (!r.ok) {
        if (data.error === "email_exists") setError(t("emailExists"));
        else setError(data.error);
        return;
      }
      router.push(`/verify-email?email=${encodeURIComponent(email)}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <WebShell>
      <div className="mx-auto max-w-md py-8">
        <div className="card">
          <h1 className="text-2xl font-bold">{t("registerTitle")}</h1>
          <p className="mt-1 text-sm text-slate-500">{t("registerSub")}</p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label">{t("email")}</label>
              <input
                type="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="label">{t("password")}</label>
              <input
                type="password"
                required
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <p className="mt-1 text-xs text-slate-500">{t("passwordRule")}</p>
            </div>
            <div>
              <label className="label">{t("confirmPassword")}</label>
              <input
                type="password"
                required
                className="input"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>
            {error ? (
              <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {error}
              </div>
            ) : null}
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? t("loading") : t("register")}
            </button>
          </form>
          <div className="mt-4 text-center text-sm text-slate-500">
            {t("haveAccount")}{" "}
            <Link href="/login" className="font-medium text-brand-700">
              {t("login")}
            </Link>
          </div>
        </div>
      </div>
    </WebShell>
  );
}
