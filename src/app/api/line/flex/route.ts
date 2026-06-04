import { NextResponse } from "next/server";
import {
  kycApprovedFlex,
  kycRejectedFlex,
  otpPromptFlex,
  registerLinkFlex,
  tradeConfirmFlex,
  tradeSummaryFlex,
} from "@/lib/flex-templates";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const name = url.searchParams.get("name") || "all";

  const all = {
    register_link: registerLinkFlex({
      liffUrl: "https://liff.line.me/REPLACE_LIFF_ID",
    }),
    kyc_approved: kycApprovedFlex({ name: "คุณลูกค้า" }),
    kyc_rejected: kycRejectedFlex({
      name: "คุณลูกค้า",
      reason: "เอกสารไม่ชัดเจน",
    }),
    trade_confirm: tradeConfirmFlex({
      side: "buy",
      asset: "USDT",
      amount: 100,
      price: 35,
      total: 3_500,
    }),
    otp_prompt: otpPromptFlex({ ref: "ABC123" }),
    order_summary: tradeSummaryFlex({
      orderId: "ord_demo",
      side: "buy",
      asset: "USDT",
      amount: 100,
      total: 3_500,
    }),
  };

  if (name === "all") return NextResponse.json(all);
  const key = name as keyof typeof all;
  if (!(key in all)) {
    return NextResponse.json({ error: "unknown_template" }, { status: 404 });
  }
  return NextResponse.json(all[key]);
}
