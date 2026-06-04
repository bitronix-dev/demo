/* BITRONIX — classic flowcharts: client + admin */
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "BITRONIX";
pres.title = "BITRONIX — Flowcharts";

const INK = "1E293B";
const BRAND = "2563EB";
const SKY = "0EA5E9";
const LIGHT = "F8FAFC";
const WHITE = "FFFFFF";
const MUTED = "64748B";
const OK = "059669";
const NO = "DC2626";
const AMBER_BG = "FEF3C7";
const AMBER_LN = "D97706";
const AMBER_TX = "92400E";
const ARROW = "475569";
const F = "Tahoma";

const SZ = {
  term: { w: 2.1, h: 0.58 },
  proc: { w: 4.2, h: 0.9 },
  io: { w: 4.45, h: 0.9 },
  dec: { w: 3.3, h: 1.05 },
};

const CXA = 3.95;
const CXB = 9.5;
const ROWY = [2.0, 3.2, 4.4, 5.6, 6.8];

function drawNode(s, kind, cx, cy, text, accent) {
  const sz = SZ[kind];
  const x = cx - sz.w / 2;
  const y = cy - sz.h / 2;
  const sh = { type: "outer", color: "0B1A3A", blur: 5, offset: 2, angle: 90, opacity: 0.12 };
  if (kind === "term") {
    s.addShape(pres.shapes.OVAL, { x, y, w: sz.w, h: sz.h, fill: { color: accent }, shadow: sh });
    s.addText(text, {
      x, y, w: sz.w, h: sz.h, fontFace: F, fontSize: 12, bold: true,
      color: WHITE, align: "center", valign: "middle", margin: 0,
    });
  } else if (kind === "proc") {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w: sz.w, h: sz.h, rectRadius: 0.06,
      fill: { color: WHITE }, line: { color: accent, width: 1.5 }, shadow: sh,
    });
    s.addText(text, {
      x: x + 0.14, y, w: sz.w - 0.28, h: sz.h, fontFace: F, fontSize: 9.5,
      color: INK, align: "center", valign: "middle", margin: 0,
    });
  } else if (kind === "io") {
    s.addShape("parallelogram", {
      x, y, w: sz.w, h: sz.h,
      fill: { color: "EFF6FF" }, line: { color: accent, width: 1.5 }, shadow: sh,
    });
    s.addText(text, {
      x: x + 0.4, y, w: sz.w - 0.8, h: sz.h, fontFace: F, fontSize: 9.5,
      color: INK, align: "center", valign: "middle", margin: 0,
    });
  } else if (kind === "dec") {
    s.addShape("diamond", {
      x, y, w: sz.w, h: sz.h,
      fill: { color: AMBER_BG }, line: { color: AMBER_LN, width: 1.5 }, shadow: sh,
    });
    s.addText(text, {
      x: cx - sz.w * 0.36, y, w: sz.w * 0.72, h: sz.h, fontFace: F, fontSize: 9,
      bold: true, color: AMBER_TX, align: "center", valign: "middle", margin: 0,
    });
  }
  return {
    cx, cy,
    top: cy - sz.h / 2, bottom: cy + sz.h / 2,
    left: cx - sz.w / 2, right: cx + sz.w / 2,
  };
}

function seg(s, x1, y1, x2, y2, withArrow) {
  s.addShape(pres.shapes.LINE, {
    x: Math.min(x1, x2), y: Math.min(y1, y2),
    w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
    line: {
      color: ARROW, width: 1.75,
      endArrowType: withArrow ? "triangle" : "none",
    },
    flipH: x2 < x1, flipV: y2 < y1,
  });
}
const vArrow = (s, x, y1, y2) => seg(s, x, y1, x, y2, true);

function label(s, cx, cy, text, color) {
  s.addText(text, {
    x: cx - 1.05, y: cy - 0.16, w: 2.1, h: 0.32, fontFace: F, fontSize: 9,
    bold: true, color, align: "center", valign: "middle", margin: 0,
    fill: { color: LIGHT },
  });
}

function slideHeader(s, kicker, title, accent) {
  s.addText(kicker.toUpperCase(), {
    x: 0.55, y: 0.3, w: 12.2, h: 0.3, fontFace: F, fontSize: 11, bold: true,
    color: accent, charSpacing: 3, margin: 0,
  });
  s.addText(title, {
    x: 0.55, y: 0.55, w: 12.2, h: 0.5, fontFace: F, fontSize: 21, bold: true,
    color: INK, margin: 0,
  });
}

function legend(s) {
  const items = [
    { k: "term", t: "เริ่ม / จบ" },
    { k: "io", t: "กรอก / แสดงข้อมูล" },
    { k: "proc", t: "ขั้นตอน / กดปุ่ม" },
    { k: "dec", t: "ตัดสินใจ (เงื่อนไข)" },
  ];
  let lx = 0.6;
  const ly = 1.16;
  items.forEach((it) => {
    if (it.k === "term") {
      s.addShape(pres.shapes.OVAL, { x: lx, y: ly, w: 0.3, h: 0.19, fill: { color: MUTED } });
    } else if (it.k === "proc") {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx, y: ly, w: 0.3, h: 0.19, rectRadius: 0.03, fill: { color: WHITE }, line: { color: MUTED, width: 1 } });
    } else if (it.k === "io") {
      s.addShape("parallelogram", { x: lx, y: ly, w: 0.3, h: 0.19, fill: { color: "EFF6FF" }, line: { color: MUTED, width: 1 } });
    } else {
      s.addShape("diamond", { x: lx, y: ly - 0.05, w: 0.3, h: 0.28, fill: { color: AMBER_BG }, line: { color: AMBER_LN, width: 1 } });
    }
    s.addText(it.t, {
      x: lx + 0.4, y: ly - 0.09, w: 2.3, h: 0.36, fontFace: F, fontSize: 9,
      color: MUTED, valign: "middle", margin: 0,
    });
    lx += 3.0;
  });
}

// =========================================================
// SLIDE 1 — CLIENT
// =========================================================
{
  const s = pres.addSlide();
  s.background = { color: LIGHT };
  slideHeader(s, "Flowchart · ฝั่งลูกค้า (Client)", "ลูกค้า — เปิดบัญชี ยืนยันตัวตน และซื้อขายครั้งแรก", BRAND);
  legend(s);

  const a0 = drawNode(s, "term", CXA, ROWY[0], "เริ่ม", BRAND);
  const a1 = drawNode(s, "io", CXA, ROWY[1], "เปิด Website หรือ LINE LIFF\nกดเริ่มเปิดบัญชี", BRAND);
  const a2 = drawNode(s, "io", CXA, ROWY[2], "กรอกอีเมล + รหัสผ่าน\nกดปุ่ม 'สมัครสมาชิก'", BRAND);
  const a3 = drawNode(s, "io", CXA, ROWY[3], "กรอกรหัส OTP จากอีเมล\nกดปุ่ม 'ยืนยันรหัส'", BRAND);
  const a4 = drawNode(s, "dec", CXA, ROWY[4], "OTP ถูกต้อง?", BRAND);

  const b4 = drawNode(s, "proc", CXB, ROWY[4], "กดปุ่ม 'เริ่ม KYC' → อัปโหลดบัตร\nประชาชน + selfie ผ่าน Sumsub", BRAND);
  const b3 = drawNode(s, "dec", CXB, ROWY[3], "KYC ผ่าน?\n(รอ webhook)", BRAND);
  const b2 = drawNode(s, "io", CXB, ROWY[2], "หน้า Trade — เลือก buy/sell + จำนวน\nกด 'ตรวจสอบ' → OTP → 'ส่งคำสั่ง'", BRAND);
  const b1 = drawNode(s, "proc", CXB, ROWY[1], "ระบบแสดงผลคำสั่งสำเร็จ\nอัปเดต wallet และประวัติ", BRAND);
  const b0 = drawNode(s, "term", CXB, ROWY[0], "จบ", BRAND);

  vArrow(s, CXA, a0.bottom, a1.top);
  vArrow(s, CXA, a1.bottom, a2.top);
  vArrow(s, CXA, a2.bottom, a3.top);
  vArrow(s, CXA, a3.bottom, a4.top);

  // cross A4 True -> B4
  seg(s, a4.right, ROWY[4], b4.left, ROWY[4], true);
  label(s, (a4.right + b4.left) / 2, ROWY[4] - 0.22, "ถูกต้อง", OK);

  // A4 False -> loop to a3
  const xLA = a3.left - 0.55;
  seg(s, a4.left, ROWY[4], xLA, ROWY[4], false);
  seg(s, xLA, ROWY[4], xLA, ROWY[3], false);
  seg(s, xLA, ROWY[3], a3.left + 0.12, ROWY[3], true);
  label(s, xLA, (ROWY[3] + ROWY[4]) / 2, "ไม่ถูก", NO);

  vArrow(s, CXB, b4.top, b3.bottom);
  vArrow(s, CXB, b3.top, b2.bottom);
  label(s, CXB, (b3.top + b2.bottom) / 2, "ผ่าน", OK);
  vArrow(s, CXB, b2.top, b1.bottom);
  vArrow(s, CXB, b1.top, b0.bottom);

  // B3 False -> loop down to b4
  const xRB = b4.right + 0.55;
  seg(s, b3.right, ROWY[3], xRB, ROWY[3], false);
  seg(s, xRB, ROWY[3], xRB, ROWY[4], false);
  seg(s, xRB, ROWY[4], b4.right, ROWY[4], true);
  label(s, xRB, (ROWY[3] + ROWY[4]) / 2, "ไม่ผ่าน", NO);
}

// =========================================================
// SLIDE 2 — ADMIN
// =========================================================
{
  const s = pres.addSlide();
  s.background = { color: LIGHT };
  slideHeader(s, "Flowchart · ฝั่งผู้ดูแลระบบ (Admin)", "Admin — ตรวจ KYC อนุมัติ/ปฏิเสธ และคุมราคา", SKY);
  legend(s);

  const a0 = drawNode(s, "term", CXA, ROWY[0], "เริ่ม", SKY);
  const a1 = drawNode(s, "io", CXA, ROWY[1], "เข้า /admin/login — กรอกอีเมล +\nรหัสผ่าน admin → กด 'เข้าสู่ระบบ'", SKY);
  const a2 = drawNode(s, "dec", CXA, ROWY[2], "ล็อกอินสำเร็จ?", SKY);
  const a3 = drawNode(s, "proc", CXA, ROWY[3], "หน้า /admin — ดู stats, audit log\nและจำนวน KYC ที่รอตรวจ", SKY);
  const a4 = drawNode(s, "proc", CXA, ROWY[4], "ไป /admin/kyc — เปิดคิว เลือก user\nกด 'Sumsub ↗' ตรวจเอกสาร", SKY);

  const b4 = drawNode(s, "dec", CXB, ROWY[4], "เอกสาร + ใบหน้า\nผ่านเกณฑ์?", SKY);
  const b3 = drawNode(s, "proc", CXB, ROWY[3], "ผล sync กลับ Sumsub อัตโนมัติ\nบันทึกลง audit log", SKY);
  const b2 = drawNode(s, "proc", CXB, ROWY[2], "/admin/pricing — ปรับ markup\nซื้อ/ขาย → กดปุ่ม 'บันทึก'", SKY);
  const b1 = drawNode(s, "proc", CXB, ROWY[1], "/admin/orders — ตรวจออเดอร์\nและ freeze บัญชีที่ผิดปกติ", SKY);
  const b0 = drawNode(s, "term", CXB, ROWY[0], "จบ", SKY);

  vArrow(s, CXA, a0.bottom, a1.top);
  vArrow(s, CXA, a1.bottom, a2.top);
  vArrow(s, CXA, a2.bottom, a3.top);
  label(s, CXA, (a2.bottom + a3.top) / 2, "สำเร็จ", OK);
  vArrow(s, CXA, a3.bottom, a4.top);

  // A2 False -> loop to a1
  const xLA = a1.left - 0.55;
  seg(s, a2.left, ROWY[2], xLA, ROWY[2], false);
  seg(s, xLA, ROWY[2], xLA, ROWY[1], false);
  seg(s, xLA, ROWY[1], a1.left + 0.12, ROWY[1], true);
  label(s, xLA, (ROWY[1] + ROWY[2]) / 2, "ไม่สำเร็จ", NO);

  // cross A4 -> B4
  seg(s, a4.right, ROWY[4], b4.left, ROWY[4], true);

  // B4 True -> up to b3
  vArrow(s, CXB, b4.top, b3.bottom);
  label(s, CXB, (b4.top + b3.bottom) / 2, "ผ่าน → Approve", OK);

  // B4 False -> elbow right -> into b3
  const xRB = b3.right + 0.55;
  seg(s, b4.right, ROWY[4], xRB, ROWY[4], false);
  seg(s, xRB, ROWY[4], xRB, ROWY[3], false);
  seg(s, xRB, ROWY[3], b3.right, ROWY[3], true);
  label(s, xRB, (ROWY[3] + ROWY[4]) / 2, "ไม่ผ่าน → Reject", NO);

  vArrow(s, CXB, b3.top, b2.bottom);
  vArrow(s, CXB, b2.top, b1.bottom);
  vArrow(s, CXB, b1.top, b0.bottom);
}

pres.writeFile({ fileName: "BITRONIX-flowcharts.pptx" }).then(() => {
  console.log("flowcharts written");
});
