export type AdminRole = "owner" | "reviewer" | "support";

export type Admin = {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  role: AdminRole;
  createdAt: string;
};

export type AdminSession = {
  token: string;
  adminId: string;
  createdAt: string;
};

export type PricingMarkup = {
  // expressed as decimal — 0.005 == 0.5 %
  buyMarkupPct: number;
  sellMarkupPct: number;
  updatedAt: string;
  updatedBy?: string; // adminId
};

export type AdminAuditEntry = {
  id: string;
  ts: string;
  adminId: string;
  adminEmail: string;
  action: string; // kyc.approve, kyc.reject, kyc.reset, user.freeze, pricing.update, ...
  target?: string; // e.g. userId, applicantId
  meta?: Record<string, unknown>;
};

export type FrozenInfo = {
  userId: string;
  reason: string;
  by: string; // adminId
  ts: string;
};
