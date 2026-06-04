export type Lang = "th" | "en";

export const dict = {
  // Shared
  appName: { th: "BITRONIX", en: "BITRONIX" },
  tagline: {
    th: "แพลตฟอร์มซื้อขายสินทรัพย์ดิจิทัล",
    en: "Digital asset trading platform",
  },
  loading: { th: "กำลังโหลด...", en: "Loading..." },
  submit: { th: "ยืนยัน", en: "Submit" },
  cancel: { th: "ยกเลิก", en: "Cancel" },
  continue: { th: "ดำเนินการต่อ", en: "Continue" },
  back: { th: "ย้อนกลับ", en: "Back" },
  next: { th: "ถัดไป", en: "Next" },
  logout: { th: "ออกจากระบบ", en: "Logout" },
  retry: { th: "ลองอีกครั้ง", en: "Try again" },
  success: { th: "สำเร็จ", en: "Success" },
  failed: { th: "ล้มเหลว", en: "Failed" },

  // Nav
  navDashboard: { th: "แดชบอร์ด", en: "Dashboard" },
  navTrade: { th: "ซื้อขาย", en: "Trade" },
  navKyc: { th: "ยืนยันตัวตน", en: "KYC" },

  // Landing
  landingHero: {
    th: "ซื้อขายสินทรัพย์ดิจิทัลอย่างปลอดภัย",
    en: "Trade digital assets securely",
  },
  landingSub: {
    th: "เปิดบัญชีใน 5 นาที ยืนยันตัวตนผ่านระบบ KYC มาตรฐานสากล",
    en: "Open an account in 5 minutes. KYC verified to international standards.",
  },
  ctaGetStarted: { th: "เริ่มใช้งาน", en: "Get started" },
  ctaSignIn: { th: "เข้าสู่ระบบ", en: "Sign in" },

  // Auth
  email: { th: "อีเมล", en: "Email" },
  password: { th: "รหัสผ่าน", en: "Password" },
  confirmPassword: { th: "ยืนยันรหัสผ่าน", en: "Confirm password" },
  register: { th: "สมัครสมาชิก", en: "Create account" },
  login: { th: "เข้าสู่ระบบ", en: "Sign in" },
  registerTitle: { th: "สร้างบัญชี", en: "Create your account" },
  registerSub: {
    th: "กรอกอีเมลและตั้งรหัสผ่านเพื่อเริ่มต้นใช้งาน",
    en: "Enter your email and set a password to get started.",
  },
  loginTitle: { th: "เข้าสู่ระบบ", en: "Sign in" },
  haveAccount: { th: "มีบัญชีอยู่แล้ว?", en: "Already have an account?" },
  noAccount: { th: "ยังไม่มีบัญชี?", en: "Don't have an account?" },
  passwordRule: {
    th: "อย่างน้อย 8 ตัวอักษร ผสมตัวเลขและตัวอักษร",
    en: "At least 8 characters with letters and numbers",
  },
  emailExists: { th: "อีเมลนี้ถูกใช้งานแล้ว", en: "Email already in use" },
  invalidCreds: {
    th: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
    en: "Invalid email or password",
  },

  // Email verify
  verifyTitle: { th: "ยืนยันอีเมลของคุณ", en: "Verify your email" },
  verifySub: {
    th: "เราส่งรหัส 6 หลักไปยังอีเมลของคุณ",
    en: "We sent a 6-digit code to your email.",
  },
  verifyCode: { th: "รหัสยืนยัน", en: "Verification code" },
  verifyConfirm: { th: "ยืนยันรหัส", en: "Verify code" },
  resendCode: { th: "ส่งรหัสอีกครั้ง", en: "Resend code" },
  verifiedTitle: { th: "ยืนยันอีเมลแล้ว", en: "Email verified" },
  verifyMockHint: {
    th: "(โหมดทดสอบ — รหัสคือ 000000 หรือดูในคอนโซลเซิร์ฟเวอร์)",
    en: "(Mock mode — code is 000000 or check server console)",
  },

  // KYC
  kycTitle: { th: "ยืนยันตัวตน (KYC)", en: "Identity verification (KYC)" },
  kycSub: {
    th: "อัปโหลดเอกสารและถ่ายภาพใบหน้าผ่าน Sumsub",
    en: "Upload documents and take a selfie via Sumsub.",
  },
  kycStart: { th: "เริ่มกระบวนการ KYC", en: "Start KYC" },
  kycPending: { th: "อยู่ระหว่างตรวจสอบ", en: "Pending review" },
  kycApproved: { th: "ยืนยันตัวตนสำเร็จ", en: "Approved" },
  kycRejected: { th: "ยืนยันตัวตนไม่ผ่าน", en: "Rejected" },
  kycReview: { th: "กำลังตรวจสอบ", en: "Under review" },
  kycNotStarted: { th: "ยังไม่ได้เริ่ม", en: "Not started" },
  kycMockTitle: { th: "Sumsub WebSDK (จำลอง)", en: "Sumsub WebSDK (mock)" },
  kycMockSub: {
    th: "ใน production จะ embed iframe ของ Sumsub พร้อม access token",
    en: "In production this embeds the Sumsub iframe with an access token.",
  },
  kycMockApprove: { th: "ส่งผล: อนุมัติ", en: "Submit: Approve" },
  kycMockReject: { th: "ส่งผล: ไม่อนุมัติ", en: "Submit: Reject" },
  kycLockedTrade: {
    th: "ต้องยืนยันตัวตนก่อนจึงจะซื้อขายได้",
    en: "You must complete KYC before trading.",
  },

  // Dashboard
  dashTitle: { th: "ภาพรวม", en: "Overview" },
  walletBalance: { th: "ยอดคงเหลือ", en: "Wallet balance" },
  recentActivity: { th: "ธุรกรรมล่าสุด", en: "Recent activity" },
  noActivity: { th: "ยังไม่มีธุรกรรม", en: "No activity yet" },
  kycStatus: { th: "สถานะ KYC", en: "KYC status" },

  // Trade
  tradeTitle: { th: "ซื้อขาย", en: "Trade" },
  buy: { th: "ซื้อ", en: "Buy" },
  sell: { th: "ขาย", en: "Sell" },
  asset: { th: "เหรียญ", en: "Asset" },
  amount: { th: "จำนวน", en: "Amount" },
  price: { th: "ราคา", en: "Price" },
  total: { th: "รวม", en: "Total" },
  placeOrder: { th: "ส่งคำสั่ง", en: "Place order" },
  reviewOrder: { th: "ตรวจสอบคำสั่งซื้อ", en: "Review order" },
  otpTitle: { th: "ยืนยันด้วย OTP", en: "Confirm with OTP" },
  otpSub: {
    th: "ป้อนรหัส 6 หลัก (โหมดทดสอบ: 123456)",
    en: "Enter 6-digit code (mock: 123456)",
  },
  orderPlaced: { th: "ส่งคำสั่งสำเร็จ", en: "Order placed" },
  orderId: { th: "หมายเลขคำสั่ง", en: "Order ID" },
  history: { th: "ประวัติ", en: "History" },

  // LIFF
  liffWelcome: {
    th: "ยินดีต้อนรับสู่ BITRONIX",
    en: "Welcome to BITRONIX",
  },
  liffRegisterSub: {
    th: "กรอกข้อมูลเพื่อเปิดบัญชี การยืนยันตัวตนจะดำเนินต่อภายในแอป LINE",
    en: "Fill in to open an account. KYC continues inside LINE.",
  },
  liffBackToLine: { th: "กลับไปที่ LINE", en: "Back to LINE" },
  liffOpenInLine: {
    th: "เปิดหน้านี้ใน LINE App เพื่อประสบการณ์ที่ดีที่สุด",
    en: "Open this page in the LINE app for the best experience.",
  },

  // ---- Admin ----
  adminBrand: { th: "BITRONIX Admin", en: "BITRONIX Admin" },
  adminConsole: { th: "คอนโซลผู้ดูแลระบบ", en: "Operator console" },
  adminLogOut: { th: "ออกจากระบบ", en: "Log out" },
  adminSignIn: { th: "เข้าสู่ระบบ", en: "Sign in" },
  adminSigningIn: { th: "กำลังเข้าสู่ระบบ…", en: "Signing in…" },
  adminEmail: { th: "อีเมล", en: "Email" },
  adminPassword: { th: "รหัสผ่าน", en: "Password" },
  adminLoginTitle: { th: "เข้าสู่ระบบหลังบ้าน", en: "Sign in to admin" },
  adminSeedHintLabel: { th: "บัญชีทดสอบ", en: "Seed admin" },

  adminNavOverview: { th: "ภาพรวม", en: "Overview" },
  adminNavUsers: { th: "ผู้ใช้งาน", en: "Users" },
  adminNavKyc: { th: "คิว KYC", en: "KYC queue" },
  adminNavOrders: { th: "ออเดอร์", en: "Orders" },
  adminNavPricing: { th: "ราคา", en: "Pricing" },

  adminOverviewTitle: { th: "ภาพรวม", en: "Overview" },
  adminTotalUsers: { th: "ผู้ใช้ทั้งหมด", en: "Total users" },
  adminKycApprovedCount: { th: "KYC อนุมัติ", en: "KYC approved" },
  adminKycPendingCount: { th: "KYC รอตรวจสอบ", en: "KYC pending" },
  adminFrozenAccounts: { th: "บัญชีถูกระงับ", en: "Frozen accounts" },
  adminOrders24h: { th: "ออเดอร์ (24 ชม. ล่าสุด)", en: "Orders (last 24h)" },
  adminCount: { th: "จำนวน", en: "Count" },
  adminVolumeTHB: { th: "ปริมาณ (THB)", en: "Volume (THB)" },
  adminLifetimeOrders: { th: "ออเดอร์สะสม", en: "Lifetime orders" },
  adminViewOrderLog: { th: "ดู log ออเดอร์", en: "View order log" },
  adminAdjustPricing: { th: "ปรับราคา", en: "Adjust pricing" },
  adminKycBreakdown: { th: "สถานะ KYC แยกตามขั้น", en: "KYC breakdown" },
  adminNotStarted: { th: "ยังไม่เริ่ม", en: "Not started" },
  adminPending: { th: "รอตรวจ", en: "Pending" },
  adminReview: { th: "กำลังตรวจ", en: "Review" },
  adminApproved: { th: "อนุมัติ", en: "Approved" },
  adminRejected: { th: "ไม่ผ่าน", en: "Rejected" },
  adminOpenKycQueue: { th: "เปิดคิว KYC", en: "Open KYC queue" },
  adminRecentActions: { th: "การดำเนินการล่าสุด", en: "Recent admin actions" },
  adminLiveAuditLog: { th: "Audit log สด", en: "Live audit log" },
  adminNoActionsYet: { th: "ยังไม่มีการดำเนินการ", en: "No actions yet" },
  adminTime: { th: "เวลา", en: "Time" },
  adminActor: { th: "ผู้ทำรายการ", en: "Actor" },
  adminAction: { th: "การกระทำ", en: "Action" },
  adminTarget: { th: "เป้าหมาย", en: "Target" },

  adminUsersTitle: { th: "ผู้ใช้งาน", en: "Users" },
  adminUserUnit: { th: "ผู้ใช้", en: "user" },
  adminUsersUnit: { th: "ผู้ใช้", en: "users" },
  adminSearchLabel: { th: "ค้นหา", en: "Search" },
  adminSearchPh: { th: "อีเมลหรือ user id", en: "email or user id" },
  adminKycStatusLabel: { th: "สถานะ KYC", en: "KYC status" },
  adminAll: { th: "ทั้งหมด", en: "All" },
  adminSearchBtn: { th: "ค้นหา", en: "Search" },
  adminLoadingDots: { th: "กำลังโหลด…", en: "Loading…" },
  adminTableEmail: { th: "อีเมล", en: "Email" },
  adminTableUserId: { th: "User ID", en: "User ID" },
  adminTableKyc: { th: "KYC", en: "KYC" },
  adminTableEmailVerified: { th: "ยืนยันอีเมล", en: "Email verified" },
  adminTableSource: { th: "ที่มา", en: "Source" },
  adminTableCreated: { th: "สร้างเมื่อ", en: "Created" },
  adminFrozen: { th: "ระงับ", en: "Frozen" },
  adminView: { th: "ดู", en: "View" },
  adminSourceLine: { th: "LINE OA", en: "LINE OA" },
  adminSourceWebsite: { th: "เว็บไซต์", en: "Website" },
  adminNoUsersMatch: { th: "ไม่พบผู้ใช้", en: "No users match" },
  adminYes: { th: "ใช่", en: "Yes" },
  adminNo: { th: "ไม่", en: "No" },

  adminBack: { th: "ย้อนกลับ", en: "Back" },
  adminWalletBalances: { th: "ยอดเงินในกระเป๋า", en: "Wallet balances" },
  adminEmailVerifiedRow: { th: "ยืนยันอีเมลแล้ว", en: "Email verified" },
  adminLineUser: { th: "LINE user", en: "LINE user" },
  adminCreated: { th: "สร้างเมื่อ", en: "Created" },
  adminAccountControl: { th: "ควบคุมบัญชี", en: "Account control" },
  adminFreezeBtn: { th: "ระงับบัญชี", en: "Freeze account" },
  adminUnfreezeBtn: { th: "ปลดระงับ", en: "Unfreeze account" },
  adminFreezeReasonPrompt: {
    th: "เหตุผลในการระงับบัญชีนี้?",
    en: "Reason for freezing this account?",
  },
  adminRejectReasonPrompt: { th: "เหตุผลในการปฏิเสธ?", en: "Reject reason?" },
  adminKycApproveBtn: { th: "อนุมัติ", en: "Approve" },
  adminKycRejectBtn: { th: "ปฏิเสธ", en: "Reject" },
  adminKycResetBtn: { th: "รีเซ็ต", en: "Reset" },
  adminKycSyncBtn: { th: "Sync", en: "Sync" },
  adminOpenInSumsub: { th: "เปิดใน Sumsub ↗", en: "Open in Sumsub ↗" },
  adminOrderHistory: { th: "ประวัติการซื้อขาย", en: "Order history" },
  adminNoOrdersYet: { th: "ยังไม่มีออเดอร์", en: "No orders yet" },
  adminAllUsersLink: { th: "← ผู้ใช้ทั้งหมด", en: "← All users" },

  adminKycQueueTitle: { th: "คิว KYC", en: "KYC queue" },
  adminApplicantsUnit: { th: "ผู้สมัคร", en: "applicants" },
  adminQueueEmpty: { th: "คิวว่าง", en: "Queue is empty" },
  adminApplicantCol: { th: "ผู้สมัคร", en: "Applicant" },
  adminStatusCol: { th: "สถานะ", en: "Status" },
  adminSubmittedCol: { th: "ส่งเมื่อ", en: "Submitted" },
  adminActionsCol: { th: "การดำเนินการ", en: "Actions" },
  adminUserCol: { th: "ผู้ใช้", en: "User" },
  adminSumsubBtn: { th: "Sumsub ↗", en: "Sumsub ↗" },
  adminSumsubReviewTooltip: {
    th: "ตรวจสอบเอกสารใน Sumsub",
    en: "Review documents in Sumsub",
  },
  adminKycFootnote: {
    th: "Approve/Reject จะ sync สถานะกลับ Sumsub ผ่าน API (mock ใน dev) ส่วนการตรวจเอกสาร (face match, ซูมรูป, audit trail) กด Sumsub ↗ เพื่อเปิดผู้สมัครใน cockpit",
    en: "Approve/Reject syncs status back to Sumsub via API (mocked in dev). For document review (face match, photo zoom, audit trail), click Sumsub ↗ to open the applicant in the Sumsub cockpit.",
  },

  adminOrdersTitle: { th: "ออเดอร์", en: "Orders" },
  adminTotalVolume: { th: "ปริมาณรวม", en: "total volume" },
  adminSideLabel: { th: "ฝั่ง", en: "Side" },
  adminAssetLabel: { th: "เหรียญ", en: "Asset" },
  adminBuyOpt: { th: "ซื้อ", en: "Buy" },
  adminSellOpt: { th: "ขาย", en: "Sell" },
  adminOrderIdCol: { th: "Order ID", en: "Order ID" },
  adminOrderUserCol: { th: "ผู้ใช้", en: "User" },
  adminOrderAmountCol: { th: "จำนวน", en: "Amount" },
  adminOrderPriceCol: { th: "ราคา", en: "Price" },
  adminOrderTotalCol: { th: "รวม", en: "Total" },
  adminOrderStatusCol: { th: "สถานะ", en: "Status" },
  adminOrderTimeCol: { th: "เวลา", en: "Time" },
  adminNoOrdersMatch: { th: "ไม่พบออเดอร์", en: "No orders match" },

  adminPricingTitle: { th: "ราคา & ส่วนต่าง", en: "Pricing & markup" },
  adminPriceFormulaTitle: { th: "วิธีคำนวณราคา", en: "How prices are computed" },
  adminPriceFormulaRange: {
    th: "Range อนุญาต ±50% (เก็บเป็น decimal: 0.005 = 0.5%, 0.02 = 2%)",
    en: "Allowed range ±50% (stored as decimal: 0.005 = 0.5%, 0.02 = 2%)",
  },
  adminBuyMarkup: { th: "ส่วนต่างฝั่งซื้อ", en: "Buy markup" },
  adminSellMarkup: { th: "ส่วนต่างฝั่งขาย", en: "Sell markup" },
  adminCustomerPaysMore: {
    th: "ลูกค้าจ่ายเพิ่ม",
    en: "customer pays more",
  },
  adminCustomerGetsLess: {
    th: "ลูกค้าได้น้อยลง",
    en: "customer gets less",
  },
  adminLivePreview: { th: "Preview ราคา realtime", en: "Live preview" },
  adminBase: { th: "Base", en: "Base" },
  adminBuy: { th: "Buy", en: "Buy" },
  adminSell: { th: "Sell", en: "Sell" },
  adminNoLivePriceFeed: {
    th: "ไม่มี price feed สำหรับเหรียญนี้",
    en: "No live price feed for this asset.",
  },
  adminResetBtn: { th: "รีเซ็ต", en: "Reset" },
  adminSaveBtn: { th: "บันทึก", en: "Save" },
  adminSavingBtn: { th: "กำลังบันทึก…", en: "Saving…" },
  adminUpdated: { th: "อัปเดตเมื่อ", en: "Updated" },

  adminLoadingAdmin: { th: "กำลังโหลด admin…", en: "Loading admin…" },
} as const;

export type DictKey = keyof typeof dict;

export function t(lang: Lang, key: DictKey): string {
  const entry = dict[key];
  return entry[lang];
}
