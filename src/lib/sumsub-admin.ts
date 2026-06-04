import { store, updateUser } from "@/lib/store";
import type { KycStatus, User } from "@/lib/types";

/**
 * Mock implementation of Sumsub admin operations.
 *
 * Real production code (using @sumsub/api-client or raw fetch with HMAC):
 *
 *   await sumsubFetch(`/resources/applicants/${applicantId}/status/pending`, {
 *     method: "POST",
 *     body: JSON.stringify({ reviewAnswer: "GREEN" }),
 *   });
 *
 *   await sumsubFetch(`/resources/applicants/${applicantId}/review`, {
 *     method: "POST",
 *     body: JSON.stringify({
 *       reviewAnswer: "RED",
 *       rejectLabels: ["BAD_PHOTO"],
 *       reviewRejectType: "RETRY",
 *     }),
 *   });
 *
 *   await sumsubFetch(`/resources/applicants/${applicantId}/reset`, {
 *     method: "POST",
 *   });
 *
 *   const data = await sumsubFetch(`/resources/applicants/${applicantId}/status`);
 *
 * The mock just mutates our local store + returns a stubbed envelope.
 */

export type AdminKycAction = "approve" | "reject" | "reset" | "sync";

type AdminKycResult = {
  ok: boolean;
  before: KycStatus;
  after: KycStatus;
  applicantId?: string;
  sumsubDeepLink: string | null;
};

function buildDeepLink(applicantId: string | undefined): string | null {
  if (!applicantId) return null;
  // The real Sumsub dashboard URL pattern
  return `https://cockpit.sumsub.com/checkus/#/applicant/${applicantId}/basicInfo`;
}

export async function adminKycAction(
  user: User,
  action: AdminKycAction,
  opts: { reason?: string } = {},
): Promise<AdminKycResult> {
  const before = user.kycStatus;
  const applicantId = user.kycApplicantId;
  let after: KycStatus = before;

  switch (action) {
    case "approve":
      after = "approved";
      break;
    case "reject":
      after = "rejected";
      break;
    case "reset":
      after = "not_started";
      updateUser(user.id, { kycApplicantId: undefined });
      break;
    case "sync":
      // In real life: GET /resources/applicants/{applicantId}/status
      // For the mock, we just re-read the existing status.
      after = before;
      break;
  }

  if (action !== "sync") {
    updateUser(user.id, { kycStatus: after });
  }

  console.log(
    `[sumsub-admin] user=${user.id} action=${action} ${before}→${after}${
      opts.reason ? ` reason=${opts.reason}` : ""
    }`,
  );

  return {
    ok: true,
    before,
    after,
    applicantId,
    sumsubDeepLink: buildDeepLink(applicantId),
  };
}

/**
 * Build the same deep-link without performing an action — useful for the
 * "Open in Sumsub" button.
 */
export function sumsubDeepLink(applicantId: string | undefined): string | null {
  return buildDeepLink(applicantId);
}

/**
 * Mock "list applicants" call. In production this paginates over
 * Sumsub's applicants index. For us we just iterate the local users
 * and project the relevant subset.
 */
export function listApplicants(filter?: {
  status?: KycStatus | "all";
  q?: string;
}) {
  const users = Array.from(store.users.values());
  return users
    .filter((u) => {
      if (!u.kycApplicantId && filter?.status && filter.status !== "all") {
        return filter.status === u.kycStatus;
      }
      if (filter?.status && filter.status !== "all") {
        return u.kycStatus === filter.status;
      }
      return true;
    })
    .filter((u) =>
      filter?.q ? u.email.includes(filter.q.toLowerCase()) : true,
    )
    .map((u) => ({
      userId: u.id,
      email: u.email,
      applicantId: u.kycApplicantId ?? null,
      kycStatus: u.kycStatus,
      sumsubDeepLink: buildDeepLink(u.kycApplicantId),
      createdAt: u.createdAt,
    }));
}
