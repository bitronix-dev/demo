import { randomBytes } from "crypto";
import { hashPassword, randomId, store, verifyPassword } from "@/lib/store";
import type {
  Admin,
  AdminAuditEntry,
  AdminRole,
  AdminSession,
  FrozenInfo,
  PricingMarkup,
} from "@/lib/admin-types";

type AdminStore = {
  admins: Map<string, Admin>; // by id
  adminsByEmail: Map<string, string>; // email -> id
  adminSessions: Map<string, AdminSession>; // by token
  pricing: Map<string, PricingMarkup>; // asset -> markup
  audit: AdminAuditEntry[];
  frozen: Map<string, FrozenInfo>; // userId -> info
};

const g = globalThis as unknown as { __adminStore__?: AdminStore };

if (!g.__adminStore__) {
  g.__adminStore__ = {
    admins: new Map(),
    adminsByEmail: new Map(),
    adminSessions: new Map(),
    pricing: new Map(),
    audit: [],
    frozen: new Map(),
  };

  // Seed default admin: admin@bitronix.local / admin1234
  const id = randomId("adm_");
  const admin: Admin = {
    id,
    email: "admin@bitronix.local",
    passwordHash: hashPassword("admin1234"),
    name: "Owner Admin",
    role: "owner",
    createdAt: new Date().toISOString(),
  };
  g.__adminStore__.admins.set(id, admin);
  g.__adminStore__.adminsByEmail.set(admin.email, id);

  // Seed default pricing markups (0.5% buy, 0.5% sell)
  const now = new Date().toISOString();
  for (const asset of ["USDT", "USDC"]) {
    g.__adminStore__.pricing.set(asset, {
      buyMarkupPct: 0.005,
      sellMarkupPct: 0.005,
      updatedAt: now,
    });
  }
}

export const adminStore = g.__adminStore__;

// ---- admin auth ----

export function findAdminByEmail(email: string): Admin | undefined {
  const id = adminStore.adminsByEmail.get(email.toLowerCase());
  return id ? adminStore.admins.get(id) : undefined;
}

export function findAdminById(id: string): Admin | undefined {
  return adminStore.admins.get(id);
}

export function createAdmin(opts: {
  email: string;
  password: string;
  name: string;
  role?: AdminRole;
}): Admin {
  const id = randomId("adm_");
  const admin: Admin = {
    id,
    email: opts.email.toLowerCase(),
    passwordHash: hashPassword(opts.password),
    name: opts.name,
    role: opts.role ?? "support",
    createdAt: new Date().toISOString(),
  };
  adminStore.admins.set(id, admin);
  adminStore.adminsByEmail.set(admin.email, id);
  return admin;
}

export function verifyAdminPassword(
  admin: Admin,
  password: string,
): boolean {
  return verifyPassword(password, admin.passwordHash);
}

export function createAdminSession(adminId: string): AdminSession {
  const token = randomBytes(24).toString("hex");
  const s: AdminSession = {
    token,
    adminId,
    createdAt: new Date().toISOString(),
  };
  adminStore.adminSessions.set(token, s);
  return s;
}

export function findAdminSession(
  token: string | undefined,
): AdminSession | undefined {
  if (!token) return undefined;
  return adminStore.adminSessions.get(token);
}

export function destroyAdminSession(token: string | undefined): void {
  if (!token) return;
  adminStore.adminSessions.delete(token);
}

// ---- pricing ----

export function getMarkup(asset: string): PricingMarkup {
  return (
    adminStore.pricing.get(asset) ?? {
      buyMarkupPct: 0,
      sellMarkupPct: 0,
      updatedAt: new Date(0).toISOString(),
    }
  );
}

export function setMarkup(
  asset: string,
  patch: { buyMarkupPct?: number; sellMarkupPct?: number },
  adminId: string,
): PricingMarkup {
  const current = getMarkup(asset);
  const next: PricingMarkup = {
    buyMarkupPct:
      patch.buyMarkupPct !== undefined
        ? patch.buyMarkupPct
        : current.buyMarkupPct,
    sellMarkupPct:
      patch.sellMarkupPct !== undefined
        ? patch.sellMarkupPct
        : current.sellMarkupPct,
    updatedAt: new Date().toISOString(),
    updatedBy: adminId,
  };
  adminStore.pricing.set(asset, next);
  return next;
}

// ---- audit ----

export function audit(
  adminId: string,
  adminEmail: string,
  action: string,
  target?: string,
  meta?: Record<string, unknown>,
): AdminAuditEntry {
  const entry: AdminAuditEntry = {
    id: randomId("aud_"),
    ts: new Date().toISOString(),
    adminId,
    adminEmail,
    action,
    target,
    meta,
  };
  adminStore.audit.unshift(entry);
  // keep last 500
  if (adminStore.audit.length > 500) adminStore.audit.length = 500;
  return entry;
}

// ---- freeze ----

export function freezeUser(
  userId: string,
  reason: string,
  adminId: string,
): FrozenInfo {
  const info: FrozenInfo = {
    userId,
    reason,
    by: adminId,
    ts: new Date().toISOString(),
  };
  adminStore.frozen.set(userId, info);
  return info;
}

export function unfreezeUser(userId: string): boolean {
  return adminStore.frozen.delete(userId);
}

export function isUserFrozen(userId: string): FrozenInfo | undefined {
  return adminStore.frozen.get(userId);
}

// ---- stats helpers ----

export function adminStats() {
  const users = Array.from(store.users.values());
  return {
    totalUsers: users.length,
    verifiedEmail: users.filter((u) => u.emailVerified).length,
    kyc: {
      not_started: users.filter((u) => u.kycStatus === "not_started").length,
      pending: users.filter((u) => u.kycStatus === "pending").length,
      review: users.filter((u) => u.kycStatus === "review").length,
      approved: users.filter((u) => u.kycStatus === "approved").length,
      rejected: users.filter((u) => u.kycStatus === "rejected").length,
    },
    orders: {
      total: store.orders.length,
      last24h: store.orders.filter(
        (o) => Date.now() - new Date(o.createdAt).getTime() < 86_400_000,
      ).length,
      volume24hTHB: store.orders
        .filter(
          (o) => Date.now() - new Date(o.createdAt).getTime() < 86_400_000,
        )
        .reduce((sum, o) => sum + o.total, 0),
    },
    frozenCount: adminStore.frozen.size,
  };
}
