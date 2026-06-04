import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { updateUser } from "@/lib/store";
import { generateAccessToken } from "@/lib/sumsub-mock";

export async function POST() {
  const u = getCurrentUser();
  if (!u) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const { token, applicantId } = generateAccessToken(u.id);
  updateUser(u.id, { kycApplicantId: applicantId, kycStatus: "pending" });

  return NextResponse.json({
    ok: true,
    accessToken: token, // pass to Sumsub WebSDK launch()
    applicantId,
    levelName: "basic-kyc-level",
    userId: u.id,
  });
}
