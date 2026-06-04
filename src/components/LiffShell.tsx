"use client";

import { type ReactNode } from "react";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/contexts/LangContext";

export function LiffShell({
  children,
  step,
  totalSteps = 3,
}: {
  children: ReactNode;
  step?: number;
  totalSteps?: number;
}) {
  const { t } = useLang();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-md">
        <header className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-md bg-line-green text-white">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.5 2 2 5.7 2 10.2c0 3 2 5.7 5 7.3-.2.7-.7 2.6-.8 3-.1.5.2.5.4.4.2-.1 3.1-2.1 4.3-2.9.4 0 .8.1 1.1.1 5.5 0 10-3.7 10-8.2S17.5 2 12 2Z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-slate-900">
              {t("appName")} · LIFF
            </span>
          </div>
          <LangToggle />
        </header>
        {typeof step === "number" ? (
          <div className="px-4">
            <div className="mb-1 flex justify-between text-xs text-slate-500">
              <span>
                {t("next") === "Next" ? "Step" : "ขั้นตอน"} {step}/{totalSteps}
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-line-green transition-all"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        ) : null}
        <div className="px-4 py-4">{children}</div>
      </div>
    </div>
  );
}
