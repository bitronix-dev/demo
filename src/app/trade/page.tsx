"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { WebShell } from "@/components/WebShell";
import { useLang } from "@/contexts/LangContext";
import type { KycStatus, Order } from "@/lib/types";

type Step = "form" | "review" | "otp" | "done";

export default function TradePage() {
  const { t, lang } = useLang();
  const [kyc, setKyc] = useState<KycStatus | null>(null);
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [asset, setAsset] = useState<"USDT" | "USDC">("USDT");
  const [amount, setAmount] = useState("100");
  const [price, setPrice] = useState(0);
  const [step, setStep] = useState<Step>("form");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setKyc(d?.kycStatus ?? null));
  }, []);

  // Poll price every 3s
  useEffect(() => {
    let mounted = true;
    async function tick() {
      const r = await fetch(`/api/trade/price?asset=${asset}`);
      const data = await r.json();
      if (mounted) setPrice(data.price);
    }
    tick();
    const id = setInterval(tick, 3000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [asset]);

  const amountNum = Number(amount) || 0;
  const total = useMemo(() => Math.round(amountNum * price), [amountNum, price]);

  if (kyc !== null && kyc !== "approved") {
    return (
      <WebShell requireAuth>
        <div className="mx-auto max-w-md py-8">
          <div className="card border-amber-200 bg-amber-50">
            <div className="font-medium text-amber-900">
              {t("kycLockedTrade")}
            </div>
            <Link href="/kyc" className="btn-primary mt-3 inline-flex text-sm">
              {kyc === "not_started" ? t("kycStart") : t("navKyc")}
            </Link>
          </div>
        </div>
      </WebShell>
    );
  }

  async function proceedToOtp() {
    setError(null);
    if (amountNum <= 0) {
      setError(lang === "th" ? "กรอกจำนวนให้ถูกต้อง" : "Invalid amount");
      return;
    }
    setBusy(true);
    try {
      await fetch("/api/otp/send", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ purpose: "trade" }),
      });
      setStep("otp");
    } finally {
      setBusy(false);
    }
  }

  async function submitOrder() {
    setError(null);
    setBusy(true);
    try {
      const r = await fetch("/api/trade/order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          side,
          asset,
          amount: amountNum,
          price,
          otp,
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        setError(data.error);
        return;
      }
      setOrder(data.order);
      setStep("done");
    } finally {
      setBusy(false);
    }
  }

  return (
    <WebShell requireAuth>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold">{t("tradeTitle")}</h1>
          <div className="card mt-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500">{asset} / THB</div>
                <div className="text-2xl font-bold">
                  ฿{price.toLocaleString()}
                </div>
              </div>
              <select
                className="input w-auto"
                value={asset}
                onChange={(e) => setAsset(e.target.value as "USDT" | "USDC")}
              >
                <option value="USDT">USDT</option>
                <option value="USDC">USDC</option>
              </select>
            </div>

            {step === "form" || step === "review" ? (
              <>
                <div className="mb-4 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setSide("buy")}
                    className={`rounded-md py-2 text-sm font-medium transition ${
                      side === "buy"
                        ? "bg-white text-emerald-700 shadow-sm"
                        : "text-slate-600"
                    }`}
                  >
                    {t("buy")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSide("sell")}
                    className={`rounded-md py-2 text-sm font-medium transition ${
                      side === "sell"
                        ? "bg-white text-rose-700 shadow-sm"
                        : "text-slate-600"
                    }`}
                  >
                    {t("sell")}
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="label">
                      {t("amount")} ({asset})
                    </label>
                    <input
                      className="input"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      inputMode="decimal"
                    />
                  </div>

                  <div className="rounded-lg bg-slate-50 px-3 py-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t("price")}</span>
                      <span>฿{price.toLocaleString()}</span>
                    </div>
                    <div className="mt-1 flex justify-between font-semibold">
                      <span>{t("total")}</span>
                      <span>฿{total.toLocaleString()}</span>
                    </div>
                  </div>

                  {error ? (
                    <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                      {error}
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={proceedToOtp}
                    disabled={busy}
                    className={`w-full ${
                      side === "buy" ? "btn-primary" : "btn-danger"
                    }`}
                  >
                    {busy ? t("loading") : t("reviewOrder")}
                  </button>
                </div>
              </>
            ) : null}

            {step === "otp" ? (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">{t("otpTitle")}</h2>
                <p className="text-sm text-slate-500">{t("otpSub")}</p>
                <div className="rounded-lg bg-slate-50 px-3 py-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">
                      {side === "buy" ? t("buy") : t("sell")}
                    </span>
                    <span>
                      {amount} {asset}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t("total")}</span>
                    <span className="font-semibold">
                      ฿{total.toLocaleString()}
                    </span>
                  </div>
                </div>
                <input
                  inputMode="numeric"
                  maxLength={6}
                  className="input tracking-[0.5em] text-center text-lg"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                />
                {error ? (
                  <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                    {error}
                  </div>
                ) : null}
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn-secondary flex-1"
                    onClick={() => setStep("form")}
                  >
                    {t("back")}
                  </button>
                  <button
                    type="button"
                    className="btn-primary flex-1"
                    disabled={busy || otp.length < 6}
                    onClick={submitOrder}
                  >
                    {busy ? t("loading") : t("placeOrder")}
                  </button>
                </div>
              </div>
            ) : null}

            {step === "done" && order ? (
              <div className="space-y-4">
                <div className="rounded-lg bg-emerald-50 px-4 py-3">
                  <div className="font-medium text-emerald-900">
                    ✅ {t("orderPlaced")}
                  </div>
                </div>
                <div className="space-y-1 text-sm">
                  <Row label={t("orderId")} value={order.id} mono />
                  <Row
                    label={side === "buy" ? t("buy") : t("sell")}
                    value={`${order.amount} ${order.asset}`}
                  />
                  <Row label={t("price")} value={`฿${order.price.toLocaleString()}`} />
                  <Row label={t("total")} value={`฿${order.total.toLocaleString()}`} bold />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn-secondary flex-1"
                    onClick={() => {
                      setOrder(null);
                      setOtp("");
                      setStep("form");
                    }}
                  >
                    {lang === "th" ? "ทำรายการใหม่" : "Trade again"}
                  </button>
                  <Link href="/dashboard" className="btn-primary flex-1 text-center">
                    {t("navDashboard")}
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <aside className="md:col-span-1">
          <div className="card">
            <h3 className="text-sm font-semibold">
              {lang === "th" ? "เคล็ดลับ" : "Tips"}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
              <li>
                ·{" "}
                {lang === "th"
                  ? "ราคาอัปเดตทุก 3 วินาที"
                  : "Price refreshes every 3s"}
              </li>
              <li>
                ·{" "}
                {lang === "th"
                  ? "รหัส OTP จำลอง: 123456"
                  : "Mock OTP: 123456"}
              </li>
              <li>
                ·{" "}
                {lang === "th"
                  ? "ต้องผ่าน KYC ก่อนซื้อขายได้"
                  : "KYC required before trading"}
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </WebShell>
  );
}

function Row({
  label,
  value,
  bold,
  mono,
}: {
  label: string;
  value: string;
  bold?: boolean;
  mono?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span
        className={`${bold ? "font-semibold" : ""} ${mono ? "font-mono text-xs" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
