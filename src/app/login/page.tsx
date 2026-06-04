"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { WebShell } from "@/components/WebShell";
import { useLang } from "@/contexts/LangContext";

export default function LoginPage() {
  const { t } = useLang();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const r = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await r.json();
      if (!r.ok) {
        if (data.error === "invalid_credentials") setError(t("invalidCreds"));
        else if (data.error === "email_not_verified") {
          router.push(`/verify-email?email=${encodeURIComponent(email)}`);
          return;
        } else setError(data.error);
        return;
      }
      router.push("/dashboard");
    } finally {
      setBusy(false);
    }
  }

  return (
    <WebShell>
      <div className="mx-auto max-w-md py-8">
        <div className="card">
          <h1 className="text-2xl font-bold">{t("loginTitle")}</h1>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label">{t("email")}</label>
              <input
                type="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
            </div>
            {error ? (
              <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {error}
              </div>
            ) : null}
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? t("loading") : t("login")}
            </button>
          </form>
          <div className="mt-4 text-center text-sm text-slate-500">
            {t("noAccount")}{" "}
            <Link href="/register" className="font-medium text-brand-700">
              {t("register")}
            </Link>
          </div>
        </div>
      </div>
    </WebShell>
  );
}
