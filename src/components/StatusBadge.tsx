"use client";

import { useLang } from "@/contexts/LangContext";
import type { KycStatus } from "@/lib/types";

export function KycBadge({ status }: { status: KycStatus }) {
  const { t } = useLang();
  switch (status) {
    case "approved":
      return (
        <span className="badge-approved">
          <Dot className="bg-emerald-500" /> {t("kycApproved")}
        </span>
      );
    case "rejected":
      return (
        <span className="badge-rejected">
          <Dot className="bg-rose-500" /> {t("kycRejected")}
        </span>
      );
    case "review":
      return (
        <span className="badge-review">
          <Dot className="bg-sky-500" /> {t("kycReview")}
        </span>
      );
    case "pending":
      return (
        <span className="badge-pending">
          <Dot className="bg-amber-500" /> {t("kycPending")}
        </span>
      );
    case "not_started":
    default:
      return (
        <span className="badge bg-slate-100 text-slate-700">
          <Dot className="bg-slate-400" /> {t("kycNotStarted")}
        </span>
      );
  }
}

function Dot({ className }: { className: string }) {
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${className}`} />;
}
