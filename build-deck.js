/* BITRONIX prototype deck — flow chart, sitemap, user journeys */
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "BITRONIX";
pres.title = "BITRONIX — Prototype Overview";

// ---- palette ----
const NAVY = "0B1A3A";
const NAVY2 = "16294F";
const INK = "1E293B";
const BRAND = "2563EB";
const BRAND_DK = "1D4ED8";
const LINEG = "06C755";
const SKY = "0EA5E9";
const LIGHT = "F4F7FB";
const WHITE = "FFFFFF";
const MUTED = "64748B";
const MUTED2 = "94A3B8";
const BORDER = "E2E8F0";
const OKG = "059669";

const F = "Tahoma";
const W = 13.333;
const ML = 0.55;
const CW = W - ML * 2; // 12.233

const shadow = () => ({
  type: "outer",
  color: "0B1A3A",
  blur: 9,
  offset: 3,
  angle: 135,
  opacity: 0.13,
});

function header(slide, kicker, title, accent) {
  slide.addText(kicker.toUpperCase(), {
    x: ML,
    y: 0.42,
    w: CW,
    h: 0.3,
    fontFace: F,
    fontSize: 11,
    bold: true,
    color: accent,
    charSpacing: 3,
    margin: 0,
  });
  slide.addText(title, {
    x: ML,
    y: 0.7,
    w: CW,
    h: 0.7,
    fontFace: F,
    fontSize: 27,
    bold: true,
    color: INK,
    margin: 0,
  });
}

// =========================================================
// SLIDE 1 — TITLE
// =========================================================
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  // motif: faint ovals
  s.addShape(pres.shapes.OVAL, {
    x: 9.8, y: -2.2, w: 5.6, h: 5.6,
    fill: { color: BRAND, transparency: 86 },
  });
  s.addShape(pres.shapes.OVAL, {
    x: -1.7, y: 5.0, w: 4.2, h: 4.2,
    fill: { color: SKY, transparency: 88 },
  });

  s.addText("PROTOTYPE OVERVIEW", {
    x: 0.9, y: 1.5, w: 7, h: 0.35,
    fontFace: F, fontSize: 13, bold: true, color: SKY, charSpacing: 4, margin: 0,
  });
  s.addText("BITRONIX", {
    x: 0.86, y: 1.85, w: 8.2, h: 1.3,
    fontFace: F, fontSize: 62, bold: true, color: WHITE, margin: 0,
  });
  s.addText("แพลตฟอร์มยืนยันตัวตน (KYC) และซื้อขายสินทรัพย์ดิจิทัล", {
    x: 0.9, y: 3.18, w: 8.0, h: 0.5,
    fontFace: F, fontSize: 16, color: "C7D6F0", margin: 0,
  });
  s.addText(
    "Flow Chart · Sitemap · User Journey  —  Journey 1 (LINE OA) + Journey 2 (Website) + Admin Console",
    {
      x: 0.9, y: 3.7, w: 8.1, h: 0.7,
      fontFace: F, fontSize: 12, color: MUTED2, margin: 0,
    },
  );

  // mini flow on right: Register -> KYC -> Trade
  const flow = [
    { t: "สมัคร", c: BRAND },
    { t: "ยืนยัน KYC", c: SKY },
    { t: "ซื้อขาย", c: LINEG },
  ];
  const fx = 9.55, fw = 3.0, fh = 0.92, fy0 = 1.95, fgap = 0.55;
  flow.forEach((f, i) => {
    const y = fy0 + i * (fh + fgap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: fx, y, w: fw, h: fh, rectRadius: 0.1,
      fill: { color: NAVY2 }, line: { color: f.c, width: 1.25 },
    });
    s.addShape(pres.shapes.OVAL, {
      x: fx + 0.22, y: y + fh / 2 - 0.21, w: 0.42, h: 0.42, fill: { color: f.c },
    });
    s.addText(String(i + 1), {
      x: fx + 0.22, y: y + fh / 2 - 0.21, w: 0.42, h: 0.42,
      fontFace: F, fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0,
    });
    s.addText(f.t, {
      x: fx + 0.78, y, w: fw - 0.9, h: fh,
      fontFace: F, fontSize: 15, bold: true, color: WHITE, valign: "middle", margin: 0,
    });
    if (i < flow.length - 1) {
      s.addShape(pres.shapes.LINE, {
        x: fx + fw / 2, y: y + fh + 0.05, w: 0, h: fgap - 0.1,
        line: { color: MUTED2, width: 2, endArrowType: "triangle" },
      });
    }
  });

  s.addText("Next.js 14  ·  TypeScript  ·  Tailwind  ·  TH / EN bilingual", {
    x: 0.9, y: 6.55, w: 8, h: 0.4,
    fontFace: F, fontSize: 11, color: MUTED2, margin: 0,
  });
}

// =========================================================
// SLIDE 2 — SYSTEM OVERVIEW
// =========================================================
{
  const s = pres.addSlide();
  s.background = { color: LIGHT };
  header(s, "ภาพรวมระบบ · System Overview", "ช่องทางลูกค้า 2 ทาง เชื่อมระบบหลังบ้านชุดเดียว", BRAND);

  // Zone A — channels
  const aX = ML, aW = 2.95;
  const chan = [
    { y: 1.95, h: 1.6, c: LINEG, t: "Journey 1", d: "LINE OA + LIFF mini app" },
    { y: 3.7, h: 1.6, c: BRAND, t: "Journey 2", d: "เว็บไซต์ (Website)" },
  ];
  chan.forEach((z) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: aX, y: z.y, w: aW, h: z.h, rectRadius: 0.08,
      fill: { color: WHITE }, line: { color: z.c, width: 1.5 }, shadow: shadow(),
    });
    s.addShape(pres.shapes.OVAL, {
      x: aX + 0.22, y: z.y + 0.24, w: 0.32, h: 0.32, fill: { color: z.c },
    });
    s.addText(z.t, {
      x: aX + 0.66, y: z.y + 0.18, w: aW - 0.85, h: 0.45,
      fontFace: F, fontSize: 14, bold: true, color: INK, valign: "middle", margin: 0,
    });
    s.addText(z.d, {
      x: aX + 0.24, y: z.y + 0.72, w: aW - 0.45, h: 0.75,
      fontFace: F, fontSize: 11, color: MUTED, margin: 0,
    });
  });

  // Zone B — core
  const bX = 3.95, bW = 4.55, bY = 1.95, bH = 3.35;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: bX, y: bY, w: bW, h: bH, rectRadius: 0.08,
    fill: { color: NAVY }, shadow: shadow(),
  });
  s.addText("BITRONIX Core", {
    x: bX + 0.3, y: bY + 0.22, w: bW - 0.6, h: 0.45,
    fontFace: F, fontSize: 16, bold: true, color: WHITE, margin: 0,
  });
  s.addText("Next.js API routes + mock backend", {
    x: bX + 0.3, y: bY + 0.62, w: bW - 0.6, h: 0.3,
    fontFace: F, fontSize: 10, color: SKY, margin: 0,
  });
  const coreItems = [
    "Auth — สมัคร / ยืนยันอีเมล / เข้าสู่ระบบ",
    "KYC orchestration — ออก access token, รับ webhook",
    "Wallet & Trade — ราคา realtime, คำสั่งซื้อ, OTP",
    "Pricing — ปรับ markup ซื้อ/ขาย รายเหรียญ",
    "Admin console — users, KYC queue, audit log",
  ];
  coreItems.forEach((it, i) => {
    s.addShape(pres.shapes.OVAL, {
      x: bX + 0.32, y: bY + 1.12 + i * 0.43 + 0.05, w: 0.12, h: 0.12, fill: { color: SKY },
    });
    s.addText(it, {
      x: bX + 0.56, y: bY + 1.12 + i * 0.43 - 0.04, w: bW - 0.86, h: 0.4,
      fontFace: F, fontSize: 10.5, color: "E2E8F0", valign: "middle", margin: 0,
    });
  });

  // Zone C — external
  const cX = 8.95, cW = 3.83;
  const ext = [
    { y: 1.95, h: 1.6, c: BRAND, t: "Sumsub", d: "ตรวจเอกสาร + selfie, ส่งผลผ่าน webhook" },
    { y: 3.7, h: 1.6, c: LINEG, t: "LINE Messaging API", d: "ส่ง Flex Message แจ้งผล KYC / ออเดอร์" },
  ];
  ext.forEach((z) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: cX, y: z.y, w: cW, h: z.h, rectRadius: 0.08,
      fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: shadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: cX, y: z.y, w: 0.1, h: z.h, fill: { color: z.c },
    });
    s.addText(z.t, {
      x: cX + 0.3, y: z.y + 0.18, w: cW - 0.5, h: 0.45,
      fontFace: F, fontSize: 14, bold: true, color: INK, valign: "middle", margin: 0,
    });
    s.addText(z.d, {
      x: cX + 0.3, y: z.y + 0.68, w: cW - 0.52, h: 0.8,
      fontFace: F, fontSize: 11, color: MUTED, margin: 0,
    });
  });

  // arrows A->B, B->C
  s.addShape(pres.shapes.LINE, {
    x: aX + aW + 0.06, y: 3.62, w: bX - (aX + aW) - 0.12, h: 0,
    line: { color: MUTED, width: 2.25, endArrowType: "triangle" },
  });
  s.addShape(pres.shapes.LINE, {
    x: bX + bW + 0.06, y: 3.62, w: cX - (bX + bW) - 0.12, h: 0,
    line: { color: MUTED, width: 2.25, endArrowType: "triangle", beginArrowType: "triangle" },
  });

  // stat callouts
  const stats = [
    { n: "2", l: "ช่องทางลูกค้า (journeys)" },
    { n: "18", l: "หน้าเว็บทั้งหมด (pages)" },
    { n: "24", l: "API routes" },
    { n: "TH / EN", l: "รองรับ 2 ภาษา" },
  ];
  const stW = (CW - 3 * 0.3) / 4;
  stats.forEach((st, i) => {
    const x = ML + i * (stW + 0.3);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: 5.62, w: stW, h: 1.2, rectRadius: 0.08,
      fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: shadow(),
    });
    s.addText(st.n, {
      x: x + 0.1, y: 5.74, w: stW - 0.2, h: 0.62,
      fontFace: F, fontSize: 27, bold: true, color: BRAND, align: "center", margin: 0,
    });
    s.addText(st.l, {
      x: x + 0.1, y: 6.34, w: stW - 0.2, h: 0.38,
      fontFace: F, fontSize: 10, color: MUTED, align: "center", margin: 0,
    });
  });
}

// =========================================================
// flow-chart helper
// =========================================================
function flowChartSlide(kicker, title, accent, steps, note) {
  const s = pres.addSlide();
  s.background = { color: LIGHT };
  header(s, kicker, title, accent);

  const n = steps.length;
  const gap = 0.38;
  const cardW = (CW - gap * (n - 1)) / n;
  const cardY = 2.3, cardH = 3.35;

  steps.forEach((st, i) => {
    const x = ML + i * (cardW + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: cardY, w: cardW, h: cardH, rectRadius: 0.09,
      fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: shadow(),
    });
    // badge
    const bd = 0.6;
    s.addShape(pres.shapes.OVAL, {
      x: x + cardW / 2 - bd / 2, y: cardY - bd / 2, w: bd, h: bd,
      fill: { color: accent }, line: { color: WHITE, width: 2 },
    });
    s.addText(String(i + 1), {
      x: x + cardW / 2 - bd / 2, y: cardY - bd / 2, w: bd, h: bd,
      fontFace: F, fontSize: 17, bold: true, color: WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(st.title, {
      x: x + 0.1, y: cardY + 0.5, w: cardW - 0.2, h: 0.95,
      fontFace: F, fontSize: 12.5, bold: true, color: INK,
      align: "center", valign: "top", margin: 0,
    });
    s.addText(st.detail, {
      x: x + 0.13, y: cardY + 1.42, w: cardW - 0.26, h: 1.8,
      fontFace: F, fontSize: 9.5, color: MUTED,
      align: "center", valign: "top", margin: 0,
    });
    if (i < n - 1) {
      s.addShape(pres.shapes.LINE, {
        x: x + cardW + 0.06, y: cardY + cardH / 2, w: gap - 0.12, h: 0,
        line: { color: accent, width: 2.5, endArrowType: "triangle" },
      });
    }
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: ML, y: 6.05, w: CW, h: 0.78, rectRadius: 0.07,
    fill: { color: WHITE }, line: { color: BORDER, width: 1 },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: ML, y: 6.05, w: 0.1, h: 0.78, fill: { color: accent },
  });
  s.addText(note, {
    x: ML + 0.3, y: 6.05, w: CW - 0.55, h: 0.78,
    fontFace: F, fontSize: 10.5, color: INK, valign: "middle", margin: 0,
  });
  return s;
}

// SLIDE 3 — Journey 1 flow
flowChartSlide(
  "Flow Chart · Journey 1",
  "LINE OA — เปิดบัญชีและซื้อขายภายในแอป LINE",
  LINEG,
  [
    { title: "เพิ่มเพื่อน LINE OA", detail: "ลูกค้า add BITRONIX OA — บอทส่ง Flex Message พร้อมลิงก์เปิดบัญชี" },
    { title: "เปิด LIFF mini app", detail: "กรอกอีเมล + รหัสผ่าน ในฟอร์มที่ฝังอยู่ใน LINE" },
    { title: "ยืนยันอีเมล", detail: "กรอกรหัส OTP 6 หลัก เพื่อยืนยันอีเมล" },
    { title: "ทำ KYC ใน LIFF", detail: "อัปโหลดเอกสาร + selfie ผ่าน Sumsub WebSDK ภายใน LIFF" },
    { title: "รอ Webhook", detail: "Sumsub ส่งผลกลับ — บอทแจ้งผล approve / reject ผ่าน Flex" },
    { title: "ซื้อขาย", detail: "สั่งซื้อ/ขายผ่าน Flex Message ยืนยันด้วย OTP" },
  ],
  "บอทแจ้งทุกสถานะกลับผ่าน Flex Message — ลูกค้าทำครบทั้ง flow ได้โดยไม่ออกจากแอป LINE",
);

// SLIDE 4 — Journey 2 flow
flowChartSlide(
  "Flow Chart · Journey 2",
  "Website — เปิดบัญชีและซื้อขายผ่านเว็บไซต์",
  BRAND,
  [
    { title: "เข้าเว็บไซต์", detail: "กดสมัคร — กรอกอีเมล + รหัสผ่าน ในหน้า register" },
    { title: "ยืนยันอีเมล", detail: "กรอกรหัส OTP 6 หลัก ที่ส่งไปยังอีเมล" },
    { title: "เข้าสู่ระบบ", detail: "Login — Dashboard แสดงสถานะ KYC เป็น pending" },
    { title: "ทำ KYC ในหน้า", detail: "Sumsub WebSDK ฝังในหน้า KYC ไม่ redirect ออกนอกเว็บ" },
    { title: "รอ Webhook", detail: "Sumsub ส่งผลกลับ — อัปเดตสถานะ KYC อัตโนมัติ" },
    { title: "ปลดล็อกเทรด", detail: "เมื่อ approved เมนูซื้อขายเปิด — สั่งคำสั่งยืนยันด้วย OTP" },
  ],
  "Dashboard แสดง KYC status badge (pending / approved / rejected) + wallet + ประวัติ — ทุกอย่างจบในเว็บเดียว",
);

// =========================================================
// SLIDE 5 — SITEMAP
// =========================================================
{
  const s = pres.addSlide();
  s.background = { color: LIGHT };
  header(s, "Sitemap · โครงสร้างหน้าทั้งหมด", "18 หน้า แยกเป็น Website · LIFF · Admin", BRAND);

  const cols = [
    {
      title: "Website", c: BRAND, n: "7 หน้า",
      rows: [
        ["/", "Landing page"],
        ["/register", "สมัครสมาชิก"],
        ["/verify-email", "ยืนยันอีเมล (OTP)"],
        ["/login", "เข้าสู่ระบบ"],
        ["/dashboard", "wallet + KYC badge + ประวัติ"],
        ["/kyc", "Sumsub WebSDK embed"],
        ["/trade", "ซื้อขาย + ราคา realtime + OTP"],
      ],
    },
    {
      title: "LINE LIFF", c: LINEG, n: "4 หน้า",
      rows: [
        ["/liff", "เมนูเริ่มต้นใน LIFF"],
        ["/liff/register", "ฟอร์มสมัคร (เก็บ lineUserId)"],
        ["/liff/verify-email", "ยืนยันอีเมล (OTP)"],
        ["/liff/kyc", "Sumsub WebSDK ใน LIFF"],
      ],
    },
    {
      title: "Admin Console", c: SKY, n: "7 หน้า",
      rows: [
        ["/admin/login", "เข้าสู่ระบบผู้ดูแล"],
        ["/admin", "ภาพรวม + audit log"],
        ["/admin/users", "รายชื่อผู้ใช้ + ค้นหา"],
        ["/admin/users/[id]", "รายละเอียด + KYC actions"],
        ["/admin/kyc", "คิว KYC + ลิงก์ Sumsub"],
        ["/admin/orders", "log ออเดอร์ทั้งหมด"],
        ["/admin/pricing", "ปรับ markup ซื้อ/ขาย"],
      ],
    },
  ];

  const gap = 0.4;
  const colW = (CW - gap * 2) / 3;
  const colY = 1.62, colH = 4.15;

  cols.forEach((col, ci) => {
    const x = ML + ci * (colW + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: colY, w: colW, h: colH, rectRadius: 0.07,
      fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: shadow(),
    });
    // header band
    s.addShape(pres.shapes.RECTANGLE, {
      x: x + 0.22, y: colY + 0.26, w: 0.13, h: 0.34, fill: { color: col.c },
    });
    s.addText(col.title, {
      x: x + 0.45, y: colY + 0.2, w: colW - 1.4, h: 0.46,
      fontFace: F, fontSize: 14.5, bold: true, color: INK, valign: "middle", margin: 0,
    });
    s.addText(col.n, {
      x: x + colW - 1.15, y: colY + 0.22, w: 0.95, h: 0.42,
      fontFace: F, fontSize: 9.5, bold: true, color: col.c,
      align: "right", valign: "middle", margin: 0,
    });

    const rowH = (colH - 0.85) / col.rows.length;
    col.rows.forEach((r, ri) => {
      const ry = colY + 0.78 + ri * rowH;
      if (ri > 0) {
        s.addShape(pres.shapes.LINE, {
          x: x + 0.22, y: ry, w: colW - 0.44, h: 0,
          line: { color: "EEF2F7", width: 1 },
        });
      }
      s.addText(r[0], {
        x: x + 0.24, y: ry + 0.04, w: colW - 0.48, h: 0.26,
        fontFace: F, fontSize: 10.5, bold: true, color: BRAND_DK, margin: 0,
      });
      s.addText(r[1], {
        x: x + 0.24, y: ry + 0.28, w: colW - 0.48, h: 0.24,
        fontFace: F, fontSize: 9, color: MUTED, margin: 0,
      });
    });
  });

  // API strip
  const apiY = 5.95;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: ML, y: apiY, w: CW, h: 0.92, rectRadius: 0.07,
    fill: { color: NAVY },
  });
  s.addText("24 API ROUTES", {
    x: ML + 0.3, y: apiY + 0.12, w: 2.3, h: 0.68,
    fontFace: F, fontSize: 12, bold: true, color: WHITE, valign: "middle", margin: 0,
  });
  const groups = ["Auth ×5", "KYC ×3", "Trade / Wallet ×4", "OTP / LINE ×2", "Admin ×11"];
  const gW = 1.78, gGap = 0.16;
  groups.forEach((g, i) => {
    const gx = ML + 2.55 + i * (gW + gGap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: gx, y: apiY + 0.24, w: gW, h: 0.44, rectRadius: 0.22,
      fill: { color: NAVY2 }, line: { color: SKY, width: 0.75 },
    });
    s.addText(g, {
      x: gx, y: apiY + 0.24, w: gW, h: 0.44,
      fontFace: F, fontSize: 9.5, color: "DCE7F7", align: "center", valign: "middle", margin: 0,
    });
  });
}

// =========================================================
// user-journey helper
// =========================================================
function journeySlide(kicker, title, accent, stages, footer) {
  const s = pres.addSlide();
  s.background = { color: LIGHT };
  header(s, kicker, title, accent);

  const n = stages.length;
  const gap = 0.34;
  const cardW = (CW - gap * (n - 1)) / n;
  const cardY = 2.35, cardH = 3.5;

  stages.forEach((st, i) => {
    const x = ML + i * (cardW + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: cardY, w: cardW, h: cardH, rectRadius: 0.09,
      fill: { color: WHITE }, line: { color: BORDER, width: 1 }, shadow: shadow(),
    });
    // top accent number block
    s.addShape(pres.shapes.OVAL, {
      x: x + 0.22, y: cardY + 0.22, w: 0.5, h: 0.5, fill: { color: accent },
    });
    s.addText(String(i + 1), {
      x: x + 0.22, y: cardY + 0.22, w: 0.5, h: 0.5,
      fontFace: F, fontSize: 15, bold: true, color: WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(st.th, {
      x: x + 0.8, y: cardY + 0.2, w: cardW - 0.95, h: 0.36,
      fontFace: F, fontSize: 12.5, bold: true, color: INK, valign: "middle", margin: 0,
    });
    s.addText(st.en, {
      x: x + 0.8, y: cardY + 0.52, w: cardW - 0.95, h: 0.26,
      fontFace: F, fontSize: 8.5, italic: true, color: MUTED2, valign: "middle", margin: 0,
    });
    s.addShape(pres.shapes.LINE, {
      x: x + 0.22, y: cardY + 0.92, w: cardW - 0.44, h: 0,
      line: { color: "EEF2F7", width: 1 },
    });
    s.addText(st.do, {
      x: x + 0.24, y: cardY + 1.04, w: cardW - 0.48, h: 1.85,
      fontFace: F, fontSize: 9.5, color: INK, valign: "top", margin: 0,
    });
    // touchpoint chip
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x + 0.22, y: cardY + cardH - 0.62, w: cardW - 0.44, h: 0.42, rectRadius: 0.21,
      fill: { color: LIGHT }, line: { color: BORDER, width: 0.75 },
    });
    s.addText(st.page, {
      x: x + 0.26, y: cardY + cardH - 0.62, w: cardW - 0.52, h: 0.42,
      fontFace: F, fontSize: 8.5, bold: true, color: accent,
      align: "center", valign: "middle", margin: 0,
    });
    if (i < n - 1) {
      s.addShape(pres.shapes.LINE, {
        x: x + cardW + 0.04, y: cardY + cardH / 2, w: gap - 0.08, h: 0,
        line: { color: accent, width: 2.25, endArrowType: "triangle" },
      });
    }
  });

  s.addText(footer, {
    x: ML, y: 6.15, w: CW, h: 0.7,
    fontFace: F, fontSize: 11, color: MUTED, italic: true, valign: "middle", margin: 0,
  });
  return s;
}

// SLIDE 6 — Trader journey
journeySlide(
  "User Journey · ลูกค้าที่เทรด",
  "เส้นทางลูกค้า — จากสมัครถึงซื้อขายครั้งแรก",
  BRAND,
  [
    {
      th: "สมัคร", en: "Sign up",
      do: "กรอกอีเมล + ตั้งรหัสผ่าน เริ่มได้ทั้งบนเว็บหรือใน LINE LIFF",
      page: "/register · /liff/register",
    },
    {
      th: "ยืนยันอีเมล", en: "Verify email",
      do: "รับรหัส OTP 6 หลัก กรอกเพื่อยืนยันตัวตนเบื้องต้น",
      page: "/verify-email",
    },
    {
      th: "ยืนยันตัวตน", en: "KYC",
      do: "อัปโหลดบัตรประชาชน + ถ่าย selfie ผ่าน Sumsub WebSDK",
      page: "/kyc · /liff/kyc",
    },
    {
      th: "รออนุมัติ", en: "Review",
      do: "Webhook อัปเดตผล — เห็นสถานะผ่าน badge บน Dashboard หรือ Flex จากบอท",
      page: "KYC status badge",
    },
    {
      th: "ซื้อขาย", en: "Trade",
      do: "buy / sell ดูราคา realtime ตรวจคำสั่ง ยืนยันด้วย OTP สำเร็จ",
      page: "/trade",
    },
  ],
  "ลูกค้าใหม่ทำครบ flow ได้ในเวลาประมาณ 5 นาที — เมนูซื้อขายจะถูกล็อกจนกว่า KYC จะ approved",
);

// SLIDE 7 — Admin journey
journeySlide(
  "User Journey · ผู้ดูแลระบบ (Admin)",
  "เส้นทาง Admin — operate ระบบหลังบ้านประจำวัน",
  SKY,
  [
    {
      th: "เข้าสู่ระบบ", en: "Login",
      do: "ผู้ดูแลล็อกอินด้วยอีเมล + รหัสผ่าน admin (มี role: owner / reviewer / support)",
      page: "/admin/login",
    },
    {
      th: "ดูภาพรวม", en: "Monitor",
      do: "เห็นจำนวนผู้ใช้ สถานะ KYC ปริมาณออเดอร์ 24 ชม. และ audit log สด",
      page: "/admin",
    },
    {
      th: "ตรวจ KYC", en: "Review queue",
      do: "เปิดคิวรอตรวจ — กด Sumsub ↗ เข้า cockpit เพื่อดูเอกสาร / face match",
      page: "/admin/kyc",
    },
    {
      th: "ตัดสินใจ", en: "Decide",
      do: "อนุมัติ / ปฏิเสธ / รีเซ็ต KYC หรือระงับบัญชี — ทุกอย่าง sync กลับ Sumsub",
      page: "/admin/users/[id]",
    },
    {
      th: "คุมราคา", en: "Pricing & orders",
      do: "ปรับ markup ซื้อ/ขายรายเหรียญ พร้อม preview ราคา และตรวจ log ออเดอร์ทั้งหมด",
      page: "/admin/pricing · /admin/orders",
    },
  ],
  "ทุกการกระทำของ admin ถูกบันทึกใน audit log — เปลี่ยน markup มีผลกับราคาฝั่งลูกค้าทันที",
);

// =========================================================
// SLIDE 8 — ROADMAP / CLOSING
// =========================================================
{
  const s = pres.addSlide();
  s.background = { color: NAVY };
  s.addShape(pres.shapes.OVAL, {
    x: 10.4, y: 4.3, w: 5.0, h: 5.0, fill: { color: BRAND, transparency: 88 },
  });

  s.addText("ROADMAP", {
    x: ML, y: 0.5, w: CW, h: 0.32,
    fontFace: F, fontSize: 12, bold: true, color: SKY, charSpacing: 4, margin: 0,
  });
  s.addText("จาก Prototype สู่ Production", {
    x: ML, y: 0.78, w: CW, h: 0.65,
    fontFace: F, fontSize: 27, bold: true, color: WHITE, margin: 0,
  });
  s.addText("ส่วนที่ยังเป็น mock — สลับเป็นของจริงได้โดยไม่ต้องรื้อ UI", {
    x: ML, y: 1.42, w: CW, h: 0.4,
    fontFace: F, fontSize: 12, color: "C7D6F0", margin: 0,
  });

  const rows = [
    ["Sumsub WebSDK (จำลอง UI)", "Sumsub WebSDK + REST API + HMAC signing"],
    ["KYC webhook (เรียกในเครื่อง)", "Sumsub webhook + ตรวจ x-payload-digest"],
    ["LIFF profile & LINE bot (mock)", "@line/liff init + @line/bot-sdk + /api/line/webhook"],
    ["In-memory store", "PostgreSQL + Prisma (persistent)"],
    ["Email & OTP (mock 000000 / 123456)", "Resend / SES + SMS gateway"],
  ];
  const rY = 2.0, rH = 0.56, rGap = 0.12;
  // column headers
  s.addText("ตอนนี้ (Prototype / Mock)", {
    x: ML + 0.25, y: rY - 0.34, w: 5.5, h: 0.3,
    fontFace: F, fontSize: 10, bold: true, color: MUTED2, margin: 0,
  });
  s.addText("Production", {
    x: ML + 6.7, y: rY - 0.34, w: 5.5, h: 0.3,
    fontFace: F, fontSize: 10, bold: true, color: SKY, margin: 0,
  });
  rows.forEach((r, i) => {
    const y = rY + i * (rH + rGap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: ML, y, w: CW, h: rH, rectRadius: 0.06, fill: { color: NAVY2 },
    });
    s.addText(r[0], {
      x: ML + 0.25, y, w: 5.7, h: rH,
      fontFace: F, fontSize: 10.5, color: "C7D6F0", valign: "middle", margin: 0,
    });
    s.addShape(pres.shapes.LINE, {
      x: ML + 6.15, y: y + rH / 2, w: 0.4, h: 0,
      line: { color: SKY, width: 2, endArrowType: "triangle" },
    });
    s.addText(r[1], {
      x: ML + 6.7, y, w: CW - 6.95, h: rH,
      fontFace: F, fontSize: 10.5, bold: true, color: WHITE, valign: "middle", margin: 0,
    });
  });

  // go-live steps
  const gY = 5.7;
  s.addText("ลำดับ Go-live", {
    x: ML, y: gY - 0.32, w: 6, h: 0.3,
    fontFace: F, fontSize: 10, bold: true, color: MUTED2, margin: 0,
  });
  const steps = [
    "1  Deploy ขึ้น Vercel",
    "2  ใส่ LINE + Sumsub keys",
    "3  Verified OA & เปิดใช้จริง",
  ];
  const sW = (CW - 2 * 0.3) / 3;
  steps.forEach((st, i) => {
    const x = ML + i * (sW + 0.3);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: gY, w: sW, h: 0.78, rectRadius: 0.09,
      fill: { color: NAVY2 }, line: { color: BRAND, width: 1.25 },
    });
    s.addText(st, {
      x: x + 0.1, y: gY, w: sW - 0.2, h: 0.78,
      fontFace: F, fontSize: 12, bold: true, color: WHITE,
      align: "center", valign: "middle", margin: 0,
    });
    if (i < steps.length - 1) {
      s.addShape(pres.shapes.LINE, {
        x: x + sW + 0.04, y: gY + 0.39, w: 0.22, h: 0,
        line: { color: BRAND, width: 2.25, endArrowType: "triangle" },
      });
    }
  });

  s.addText("BITRONIX — KYC + Trade Platform · Prototype build", {
    x: ML, y: 6.78, w: CW, h: 0.4,
    fontFace: F, fontSize: 9.5, color: MUTED2, margin: 0,
  });
}

pres.writeFile({ fileName: "BITRONIX-prototype-overview.pptx" }).then(() => {
  console.log("deck written");
});
