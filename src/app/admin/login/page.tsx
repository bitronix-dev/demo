"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/contexts/LangContext";

export default function AdminLoginPage() {
  const { t } = useLang();
  const router = useRouter();
  const [email, setEmail] = useState("admin@bitronix.local");
  const [password, setPassword] = useState("admin1234");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const r = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await r.json();
      if (!r.ok) {
        setError(data.error || "login_failed");
        return;
      }
      router.push("/admin");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-slate-900 text-white">
              <span className="text-sm font-bold">A</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold">{t("adminBrand")}</h1>
              <p className="text-xs text-slate-500">{t("adminLoginTitle")}</p>
            </div>
          </div>
          <LangToggle />
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="label">{t("adminEmail")}</label>
            <input
              type="email"
              required
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="label">{t("adminPassword")}</label>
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
          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy ? t("adminSigningIn") : t("adminSignIn")}
          </button>
        </form>
        <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <strong>{t("adminSeedHintLabel")}</strong>: admin@bitronix.local /
          admin1234
        </p>
      </div>
    </div>
  );
}
