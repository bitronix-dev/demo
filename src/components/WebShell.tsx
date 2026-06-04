"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/contexts/LangContext";

type Me = { email: string; kycStatus: string } | null;

export function WebShell({
  children,
  requireAuth = false,
}: {
  children: ReactNode;
  requireAuth?: boolean;
}) {
  const { t } = useLang();
  const pathname = usePathname();
  const router = useRouter();
  const [me, setMe] = useState<Me>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        setMe(data ?? null);
        setLoading(false);
        if (requireAuth && !data) {
          router.replace("/login");
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [requireAuth, router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  const navLink = (href: string, label: string) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
          active
            ? "bg-brand-50 text-brand-700"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href={me ? "/dashboard" : "/"} className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2 4 6v6c0 5 4 9 8 10 4-1 8-5 8-10V6l-8-4Z" />
              </svg>
            </div>
            <span className="font-semibold text-slate-900">{t("appName")}</span>
          </Link>
          {me ? (
            <nav className="hidden items-center gap-1 md:flex">
              {navLink("/dashboard", t("navDashboard"))}
              {navLink("/trade", t("navTrade"))}
              {navLink("/kyc", t("navKyc"))}
            </nav>
          ) : null}
          <div className="flex items-center gap-2">
            <LangToggle />
            {loading ? null : me ? (
              <button
                type="button"
                onClick={handleLogout}
                className="btn-secondary text-xs"
              >
                {t("logout")}
              </button>
            ) : (
              <Link href="/login" className="btn-primary text-xs">
                {t("ctaSignIn")}
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <footer className="mx-auto max-w-6xl px-4 py-6 text-xs text-slate-500">
        © {new Date().getFullYear()} {t("appName")} · {t("tagline")}
      </footer>
    </div>
  );
}
