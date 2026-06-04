"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/contexts/LangContext";

type Me = { id: string; email: string; name: string; role: string } | null;

export function AdminShell({
  children,
  requireAuth = true,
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
    fetch("/api/admin/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (cancelled) return;
        setMe(d ?? null);
        setLoading(false);
        if (requireAuth && !d) {
          router.replace("/admin/login");
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [requireAuth, router]);

  async function logout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  const nav: { href: string; label: string; icon: ReactNode }[] = [
    { href: "/admin", label: t("adminNavOverview"), icon: <IconHome /> },
    { href: "/admin/users", label: t("adminNavUsers"), icon: <IconUsers /> },
    { href: "/admin/kyc", label: t("adminNavKyc"), icon: <IconShield /> },
    { href: "/admin/orders", label: t("adminNavOrders"), icon: <IconList /> },
    { href: "/admin/pricing", label: t("adminNavPricing"), icon: <IconCoins /> },
  ];

  if (requireAuth && loading) {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-slate-500">
        {t("adminLoadingAdmin")}
      </div>
    );
  }

  if (!requireAuth) {
    return <div className="min-h-screen bg-slate-50">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-7xl">
        <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-white md:block">
          <div className="px-5 py-5">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-slate-900 text-white">
                <span className="text-xs font-bold">A</span>
              </div>
              <div>
                <div className="text-sm font-semibold">{t("adminBrand")}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  {t("adminConsole")}
                </div>
              </div>
            </div>
          </div>
          <nav className="flex flex-col gap-0.5 px-3 py-2">
            {nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span
                    className={`grid h-4 w-4 place-items-center ${
                      active ? "text-white" : "text-slate-400"
                    }`}
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="flex-1">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="flex items-center justify-between px-6 py-3">
              <div className="text-sm text-slate-500">
                {me ? (
                  <>
                    <span className="font-medium text-slate-700">
                      {me.name}
                    </span>{" "}
                    · {me.email} ·{" "}
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] uppercase">
                      {me.role}
                    </span>
                  </>
                ) : null}
              </div>
              <div className="flex items-center gap-2">
                <LangToggle />
                <button onClick={logout} className="btn-secondary text-xs">
                  {t("adminLogOut")}
                </button>
              </div>
            </div>
          </header>
          <main className="px-6 py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

// --- tiny inline icons ---
function IconHome() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21v-1a7 7 0 0 1 14 0v1" />
      <circle cx="17" cy="7" r="3" />
      <path d="M22 19v-.5a4.5 4.5 0 0 0-7-3.7" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3l8 4v6c0 4.5-3.5 7.5-8 8-4.5-.5-8-3.5-8-8V7l8-4Z" />
    </svg>
  );
}
function IconList() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 6h12M8 12h12M8 18h12" />
      <circle cx="4" cy="6" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="18" r="1" />
    </svg>
  );
}
function IconCoins() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="8" cy="7" rx="6" ry="3" />
      <path d="M2 7v6c0 1.7 2.7 3 6 3" />
      <path d="M2 13v4c0 1.7 2.7 3 6 3" />
      <ellipse cx="16" cy="14" rx="6" ry="3" />
      <path d="M10 14v6c0 1.7 2.7 3 6 3 3.3 0 6-1.3 6-3v-6" />
    </svg>
  );
}
