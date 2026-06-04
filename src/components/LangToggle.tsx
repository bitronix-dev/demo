"use client";

import { useLang } from "@/contexts/LangContext";

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`inline-flex items-center rounded-full bg-slate-100 p-0.5 text-xs font-medium ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang("th")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "th"
            ? "bg-white text-brand-700 shadow-sm"
            : "text-slate-600 hover:text-slate-900"
        }`}
        aria-pressed={lang === "th"}
      >
        TH
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "en"
            ? "bg-white text-brand-700 shadow-sm"
            : "text-slate-600 hover:text-slate-900"
        }`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
