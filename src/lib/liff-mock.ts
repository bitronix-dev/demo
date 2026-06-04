"use client";

/**
 * Mock LIFF helpers.
 *
 * In production install `@line/liff` and:
 *
 *   import liff from "@line/liff";
 *   await liff.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID! });
 *   const profile = await liff.getProfile();
 *   const idToken = liff.getIDToken();
 *
 * For dev we read an optional `?liffMock=1&userId=U…` query and fall back
 * to a fixture so the app works in a regular browser.
 */

export type LiffProfile = {
  userId: string;
  displayName: string;
  pictureUrl?: string;
};

export async function initLiff(): Promise<LiffProfile> {
  // Pretend LIFF SDK init takes a moment.
  await new Promise((r) => setTimeout(r, 150));
  const params = new URLSearchParams(window.location.search);
  return {
    userId: params.get("userId") || "U_demo_user_001",
    displayName: params.get("name") || "คุณลูกค้า",
  };
}

export function closeLiff() {
  // In production: liff.closeWindow()
  if (typeof window !== "undefined") {
    window.alert("LIFF window closed (mock)");
  }
}
