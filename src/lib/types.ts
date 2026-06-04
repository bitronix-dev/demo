export type KycStatus =
  | "not_started"
  | "pending"
  | "review"
  | "approved"
  | "rejected";

export type User = {
  id: string;
  email: string;
  passwordHash: string;
  emailVerified: boolean;
  kycStatus: KycStatus;
  kycApplicantId?: string;
  walletBalancUSDCB: number;
  walletBalanceUSDT: number;
  walletBalanceUSDC: number;
  createdAt: string;
  lineUserId?: string;
};

export type Session = {
  token: string;
  userId: string;
  createdAt: string;
};

export type EmailCode = {
  email: string;
  code: string;
  expiresAt: number;
};

export type Order = {
  id: string;
  userId: string;
  side: "buy" | "sell";
  asset: "USDT" | "USDC";
  amount: number;
  price: number;
  total: number;
  status: "pending" | "filled" | "cancelled";
  createdAt: string;
};

export type OtpEntry = {
  userId: string;
  purpose: string;
  code: string;
  expiresAt: number;
};
