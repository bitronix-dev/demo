/**
 * LINE Flex Message templates.
 *
 * These return plain objects matching the LINE Messaging API "flex"
 * message shape. Use them with:
 *
 *   await lineClient.pushMessage(lineUserId, registerLinkFlex({ liffUrl }));
 *
 * The JSON is intentionally pure data (no app imports) so it can be
 * exported to `flex-templates/*.json` for testing in the LINE Flex
 * Message Simulator.
 */

const PRIMARY = "#2563eb";
const LINE_GREEN = "#06C755";
const MUTED = "#64748b";

export function registerLinkFlex({ liffUrl }: { liffUrl: string }) {
  return {
    type: "flex",
    altText: "ยินดีต้อนรับสู่ BITRONIX — เปิดบัญชีของคุณ",
    contents: {
      type: "bubble",
      hero: {
        type: "box",
        layout: "vertical",
        backgroundColor: PRIMARY,
        paddingAll: "20px",
        contents: [
          {
            type: "text",
            text: "BITRONIX",
            color: "#ffffff",
            weight: "bold",
            size: "xl",
          },
          {
            type: "text",
            text: "Digital asset trading",
            color: "#dbeafe",
            size: "sm",
          },
        ],
      },
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          {
            type: "text",
            text: "ยินดีต้อนรับ! 🎉",
            weight: "bold",
            size: "lg",
          },
          {
            type: "text",
            text: "กดปุ่มด้านล่างเพื่อเปิดบัญชีและยืนยันตัวตน ใช้เวลาประมาณ 5 นาที",
            wrap: true,
            size: "sm",
            color: MUTED,
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "primary",
            color: PRIMARY,
            action: { type: "uri", label: "เปิดบัญชี", uri: liffUrl },
          },
          {
            type: "text",
            text: "การลงทุนมีความเสี่ยง โปรดศึกษาก่อนตัดสินใจ",
            size: "xxs",
            color: MUTED,
            align: "center",
            wrap: true,
          },
        ],
      },
    },
  };
}

export function kycApprovedFlex({ name }: { name: string }) {
  return {
    type: "flex",
    altText: `${name} ยืนยันตัวตนสำเร็จ`,
    contents: {
      type: "bubble",
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          {
            type: "text",
            text: "✅ ยืนยันตัวตนสำเร็จ",
            weight: "bold",
            size: "lg",
            color: "#059669",
          },
          {
            type: "text",
            text: `สวัสดี ${name} บัญชีของคุณพร้อมใช้งานแล้ว`,
            wrap: true,
            size: "sm",
            color: MUTED,
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "button",
            style: "primary",
            color: PRIMARY,
            action: {
              type: "message",
              label: "เริ่มซื้อขาย",
              text: "ฉันต้องการซื้อขาย",
            },
          },
        ],
      },
    },
  };
}

export function kycRejectedFlex({
  name,
  reason,
}: {
  name: string;
  reason: string;
}) {
  return {
    type: "flex",
    altText: `${name} ยืนยันตัวตนไม่ผ่าน`,
    contents: {
      type: "bubble",
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          {
            type: "text",
            text: "⚠️ ยืนยันตัวตนไม่ผ่าน",
            weight: "bold",
            size: "lg",
            color: "#dc2626",
          },
          {
            type: "text",
            text: `เหตุผล: ${reason}`,
            wrap: true,
            size: "sm",
          },
          {
            type: "text",
            text: "กรุณาส่งเอกสารใหม่อีกครั้ง",
            wrap: true,
            size: "sm",
            color: MUTED,
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "button",
            style: "primary",
            color: PRIMARY,
            action: {
              type: "uri",
              label: "ส่งเอกสารใหม่",
              uri: "https://liff.line.me/REPLACE_LIFF_ID/kyc",
            },
          },
        ],
      },
    },
  };
}

export function tradeConfirmFlex({
  side,
  asset,
  amount,
  price,
  total,
}: {
  side: "buy" | "sell";
  asset: string;
  amount: number;
  price: number;
  total: number;
}) {
  const sideLabel = side === "buy" ? "ซื้อ" : "ขาย";
  const sideColor = side === "buy" ? "#059669" : "#dc2626";
  return {
    type: "flex",
    altText: `ยืนยัน${sideLabel} ${asset} ${amount}`,
    contents: {
      type: "bubble",
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          {
            type: "text",
            text: `${sideLabel} ${asset}`,
            weight: "bold",
            size: "lg",
            color: sideColor,
          },
          { type: "separator" },
          row("จำนวน", `${amount} ${asset}`),
          row("ราคา", `${price.toLocaleString()} THB`),
          row("รวม", `${total.toLocaleString()} THB`, true),
        ],
      },
      footer: {
        type: "box",
        layout: "horizontal",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "secondary",
            action: { type: "postback", label: "ยกเลิก", data: "trade=cancel" },
          },
          {
            type: "button",
            style: "primary",
            color: PRIMARY,
            action: {
              type: "postback",
              label: "ยืนยัน",
              data: `trade=confirm&side=${side}&asset=${asset}&amount=${amount}`,
            },
          },
        ],
      },
    },
  };
}

export function otpPromptFlex({ ref }: { ref: string }) {
  return {
    type: "flex",
    altText: `กรอก OTP เพื่อยืนยันรายการ (ref ${ref})`,
    contents: {
      type: "bubble",
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          { type: "text", text: "🔐 ยืนยันด้วย OTP", weight: "bold", size: "lg" },
          {
            type: "text",
            text: "ส่งรหัสไปยังเบอร์ของคุณแล้ว กรุณากรอกเพื่อยืนยันรายการ",
            wrap: true,
            size: "sm",
            color: MUTED,
          },
          row("Ref", ref),
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "button",
            style: "primary",
            color: PRIMARY,
            action: {
              type: "uri",
              label: "กรอก OTP",
              uri: `https://liff.line.me/REPLACE_LIFF_ID/otp?ref=${ref}`,
            },
          },
        ],
      },
    },
  };
}

export function tradeSummaryFlex({
  orderId,
  side,
  asset,
  amount,
  total,
}: {
  orderId: string;
  side: "buy" | "sell";
  asset: string;
  amount: number;
  total: number;
}) {
  const sideLabel = side === "buy" ? "ซื้อ" : "ขาย";
  return {
    type: "flex",
    altText: `${sideLabel} ${asset} สำเร็จ`,
    contents: {
      type: "bubble",
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          {
            type: "text",
            text: `✅ ${sideLabel}สำเร็จ`,
            weight: "bold",
            size: "lg",
            color: "#059669",
          },
          { type: "separator" },
          row("Order", orderId),
          row("Asset", asset),
          row("Amount", `${amount} ${asset}`),
          row("Total", `${total.toLocaleString()} THB`, true),
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "button",
            style: "secondary",
            action: {
              type: "message",
              label: "ดูประวัติ",
              text: "ประวัติการซื้อขาย",
            },
          },
        ],
      },
    },
  };
}

function row(label: string, value: string, emphasize = false) {
  return {
    type: "box",
    layout: "horizontal",
    contents: [
      { type: "text", text: label, size: "sm", color: MUTED, flex: 2 },
      {
        type: "text",
        text: value,
        size: "sm",
        weight: emphasize ? "bold" : "regular",
        color: emphasize ? "#0f172a" : "#0f172a",
        align: "end",
        flex: 3,
      },
    ],
  };
}

// Re-export for static JSON dump (used by scripts/dump-flex.ts if needed).
export const sampleLineGreen = LINE_GREEN;
