import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import type {
  EmailCode,
  Order,
  OtpEntry,
  Session,
  User,
} from "@/lib/types";

type Store = {
  users: Map<string, User>; // by id
  usersByEmail: Map<string, string>; // email -> id
  sessions: Map<string, Session>; // by token
  emailCodes: Map<string, EmailCode>; // by email
  orders: Order[];
  otps: Map<string, OtpEntry>; // by `${userId}:${purpose}`
  kycTokens: Map<string, string>; // applicantId -> userId
};

const g = globalThis as unknown as { __store__?: Store };

if (!g.__store__) {
  g.__store__ = {
    users: new Map(),
    usersByEmail: new Map(),
    sessions: new Map(),
    emailCodes: new Map(),
    orders: [],
    otps: new Map(),
    kycTokens: new Map(),
  };
}

export const store = g.__store__;

// --- helpers ---

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const original = Buffer.from(hash, "hex");
  if (candidate.length !== original.length) return false;
  return timingSafeEqual(candidate, original);
}

export function randomId(prefix = ""): string {
  return prefix + randomBytes(8).toString("hex");
}

export function createUser(email: string, password: string): User {
  const id = randomId("usr_");
  const user: User = {
    id,
    email: email.toLowerCase(),
    passwordHash: hashPassword(password),
    emailVerified: false,
    kycStatus: "not_started",
    walletBalancUSDCB: 100000, // start with 100k THB for demo
    walletBalanceUSDT: 0,
    walletBalanceUSDC: 0,
    createdAt: new Date().toISOString(),
  };
  store.users.set(id, user);
  store.usersByEmail.set(user.email, id);
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  const id = store.usersByEmail.get(email.toLowerCase());
  return id ? store.users.get(id) : undefined;
}

export function findUserById(id: string): User | undefined {
  return store.users.get(id);
}

export function updateUser(id: string, patch: Partial<User>): User | undefined {
  const u = store.users.get(id);
  if (!u) return undefined;
  Object.assign(u, patch);
  return u;
}

export function createSession(userId: string): Session {
  const token = randomBytes(24).toString("hex");
  const s: Session = { token, userId, createdAt: new Date().toISOString() };
  store.sessions.set(token, s);
  return s;
}

export function findSession(token: string | undefined): Session | undefined {
  if (!token) return undefined;
  return store.sessions.get(token);
}

export function destroySession(token: string | undefined): void {
  if (!token) return;
  store.sessions.delete(token);
}

export function issueEmailCode(email: string): string {
  // Mock: always 000000 so demo is easy. Also log to server console.
  const code = "000000";
  store.emailCodes.set(email.toLowerCase(), {
    email: email.toLowerCase(),
    code,
    expiresAt: Date.now() + 10 * 60 * 1000,
  });
  console.log(`[mock-email] verification code for ${email}: ${code}`);
  return code;
}

export function consumeEmailCode(email: string, code: string): boolean {
  const k = email.toLowerCase();
  const e = store.emailCodes.get(k);
  if (!e) return false;
  if (e.expiresAt < Date.now()) return false;
  if (e.code !== code) return false;
  store.emailCodes.delete(k);
  return true;
}

export function issueOtp(userId: string, purpose: string): string {
  // Mock: always 123456
  const code = "123456";
  store.otps.set(`${userId}:${purpose}`, {
    userId,
    purpose,
    code,
    expiresAt: Date.now() + 5 * 60 * 1000,
  });
  console.log(`[mock-otp] ${purpose} OTP for ${userId}: ${code}`);
  return code;
}

export function consumeOtp(
  userId: string,
  purpose: string,
  code: string,
): boolean {
  const k = `${userId}:${purpose}`;
  const e = store.otps.get(k);
  if (!e) return false;
  if (e.expiresAt < Date.now()) return false;
  if (e.code !== code) return false;
  store.otps.delete(k);
  return true;
}

export function listOrders(userId: string): Order[] {
  return store.orders
    .filter((o) => o.userId === userId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function createOrder(order: Omit<Order, "id" | "createdAt">): Order {
  const o: Order = {
    ...order,
    id: randomId("ord_"),
    createdAt: new Date().toISOString(),
  };
  store.orders.push(o);
  return o;
}
