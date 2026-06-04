"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LiffShell } from "@/components/LiffShell";
import { useLang } from "@/contexts/LangContext";
import { initLiff, type LiffProfile } from "@/lib/liff-mock";

export default function LiffRegisterPage() {
  const { t, lang } = useLang();
  const router = useRouter();
  const [profile, setProfile] = useState<LiffProfile | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    initLiff().then(setProfile);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError(t("passwordRule"));
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          lineUserId: profile?.userId,
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        if (data.error === "email_exists") setError(t("emailExists"));
        else setError(data.error);
        return;
      }
      router.push(`/liff/verify-email?email=${encodeURIComponent(email)}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <LiffShell step={1}>
      <div className="space-y-1">
        <h1 className="text-xl font-bold">{t("liffWelcome")}</h1>
        <p className="text-sm text-slate-500">{t("liffRegisterSub")}</p>
        {profile ? (
          <p className="text-xs text-slate-400">
            LINE: {profile.displayName} ·{" "}
            <code className="font-mono">
              {profile.userId.slice(0, 10)}…
            </code>
          </p>
        ) : null}
      </div>

      <form onSubmit={onSubmit} className="mt-5 space-y-4">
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

        {error ? (
          <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </div>
        ) : null}

        <button type="submit" disabled={busy} className="btn-line w-full">
          {busy
            ? t("loading")
            : lang === "th"
              ? "ดำเนินการต่อ"
              : t("continue")}
        </button>
      </form>

      <p className="mt-6 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-500">
        {t("liffOpenInLine")}
      </p>
    </LiffShell>
  );
}
