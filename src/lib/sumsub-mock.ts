import { randomBytes } from "crypto";
import { store } from "@/lib/store";

/**
 * Mock implementation of Sumsub access token generation.
 *
 * In production:
 *   const token = await sumsubClient.generateAccessToken({
 *     userId,
 *     levelName: 'basic-kyc-level',
 *     ttlInSecs: 600,
 *   });
 *
 * Here we just return a stub token bound to the userId so the mock
 * SumsubMockSdk component can submit a result + we can map it back
 * to a user when the webhook fires.
 */
export function generateAccessToken(userId: string): {
  token: string;
  applicantId: string;
} {
  const applicantId = "appl_" + randomBytes(8).toString("hex");
  const token = "sbx_" + randomBytes(16).toString("hex");
  store.kycTokens.set(applicantId, userId);
  return { token, applicantId };
}

export function resolveApplicant(applicantId: string): string | undefined {
  return store.kycTokens.get(applicantId);
}
