import { NextResponse } from "next/server";
import { updateUser } from "@/lib/store";
import { resolveApplicant } from "@/lib/sumsub-mock";
import type { KycStatus } from "@/lib/types";

/**
 * Mock Sumsub webhook receiver.
 *
 * Real Sumsub webhook payload examples:
 *   { type: "applicantReviewed", applicantId, reviewResult: { reviewAnswer: "GREEN"|"RED" } }
 *   { type: "applicantPending", applicantId }
 *
 * For the demo we accept either:
 *   - the real-ish shape above, OR
 *   - a simplified { applicantId, result: "approved"|"rejected"|"review" }
 *
 * In production you must verify the signature header `x-payload-digest`.
 */
export async function POST(req: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const applicantId =
    (payload.applicantId as string | undefined) ||
    (payload["applicant_id"] as string | undefined);

  if (!applicantId) {
    return NextResponse.json({ error: "missing_applicantId" }, { status: 400 });
  }

  const userId = resolveApplicant(applicantId);
  if (!userId) {
    return NextResponse.json({ error: "applicant_not_found" }, { status: 404 });
  }

  let status: KycStatus = "review";
  const simple = payload.result as string | undefined;
  if (simple === "approved") status = "approved";
  else if (simple === "rejected") status = "rejected";
  else if (simple === "review") status = "review";
  else if (payload.type === "applicantReviewed") {
    const review = payload.reviewResult as { reviewAnswer?: string } | undefined;
    status = review?.reviewAnswer === "GREEN" ? "approved" : "rejected";
  } else if (payload.type === "applicantPending") {
    status = "review";
  }

  updateUser(userId, { kycStatus: status });
  console.log(`[kyc-webhook] user=${userId} applicant=${applicantId} -> ${status}`);

  // In production this is also where you would push a LINE bot message
  // to the user via the LINE Messaging API:
  //
  //   await lineClient.pushMessage(user.lineUserId, kycResultFlex(status));

  return NextResponse.json({ ok: true, userId, status });
}
