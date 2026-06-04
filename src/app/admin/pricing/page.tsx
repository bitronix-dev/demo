"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { useLang } from "@/contexts/LangContext";

type Markup = {
  asset: string;
  buyMarkupPct: number;
  sellMarkupPct: number;
  updatedAt: string;
  updatedBy?: string;
};

type Preview = {
  basePrice: number;
  buyPrice: number;
  sellPrice: number;
};

export default function AdminPricingPage() {
  const { t } = useLang();
  const [items, setItems] = useState<Markup[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [previews, setPreviews] = useState<Record<string, Preview>>({});

  async function load() {
    const r = await fetch("/api/admin/pricing");
    const data = await r.json();
    setItems(data.items ?? []);
    for (const it of (data.items ?? []) as Markup[]) {
      try {
        const pr = await fetch(`/api/trade/price?asset=${it.asset}`).then(
          (r) => r.json(),
        );
        setPreviews((prev) => ({
          ...prev,
          [it.asset]: {
            basePrice: pr.basePrice ?? pr.price,
            buyPrice: pr.buyPrice ?? pr.price,
            sellPrice: pr.sellPrice ?? pr.price,
          },
        }));
      } catch {
        /* ignore — asset not supported by price endpoint */
      }
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(asset: string, buyPct: number, sellPct: number) {
    setBusy(asset);
    try {
      await fetch("/api/admin/pricing", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          asset,
          buyMarkupPct: buyPct,
          sellMarkupPct: sellPct,
        }),
      });
      await load();
    } finally {
      setBusy(null);
    }
  }

  return (
    <AdminShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("adminPricingTitle")}</h1>
      </div>

      <div className="card mb-4 bg-amber-50 text-sm text-amber-900">
        <div className="font-medium">{t("adminPriceFormulaTitle")}</div>
        <div className="mt-1 text-xs">
          <code className="rounded bg-white px-1 py-0.5">
            buy_price = base_price × (1 + buy_markup)
          </code>{" "}
          ·{" "}
          <code className="rounded bg-white px-1 py-0.5">
            sell_price = base_price × (1 − sell_markup)
          </code>
          <br />
          {t("adminPriceFormulaRange")}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((it) => (
          <MarkupCard
            key={it.asset}
            item={it}
            preview={previews[it.asset]}
            busy={busy === it.asset}
            onSave={(b, s) => save(it.asset, b, s)}
          />
        ))}
      </div>
    </AdminShell>
  );
}

function MarkupCard({
  item,
  preview,
  busy,
  onSave,
}: {
  item: Markup;
  preview?: Preview;
  busy: boolean;
  onSave: (buy: number, sell: number) => void;
}) {
  const { t } = useLang();
  const [buy, setBuy] = useState((item.buyMarkupPct * 100).toFixed(3));
  const [sell, setSell] = useState((item.sellMarkupPct * 100).toFixed(3));

  const buyNum = Number(buy);
  const sellNum = Number(sell);
  const dirty =
    Number.isFinite(buyNum) &&
    Number.isFinite(sellNum) &&
    (buyNum / 100 !== item.buyMarkupPct ||
      sellNum / 100 !== item.sellMarkupPct);

  function previewBuy() {
    if (!preview) return null;
    return Math.round(preview.basePrice * (1 + buyNum / 100) * 100) / 100;
  }
  function previewSell() {
    if (!preview) return null;
    return Math.round(preview.basePrice * (1 - sellNum / 100) * 100) / 100;
  }

  return (
    <div className="card">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold">{item.asset}</h2>
        <span className="text-xs text-slate-500">
          {t("adminUpdated")} {new Date(item.updatedAt).toLocaleString()}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label flex items-center gap-1">
            {t("adminBuyMarkup")}{" "}
            <span className="text-xs text-emerald-700">
              {t("adminCustomerPaysMore")}
            </span>
          </label>
          <div className="relative">
            <input
              className="input pr-8"
              value={buy}
              onChange={(e) => setBuy(e.target.value)}
              inputMode="decimal"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
              %
            </span>
          </div>
        </div>
        <div>
          <label className="label flex items-center gap-1">
            {t("adminSellMarkup")}{" "}
            <span className="text-xs text-rose-700">
              {t("adminCustomerGetsLess")}
            </span>
          </label>
          <div className="relative">
            <input
              className="input pr-8"
              value={sell}
              onChange={(e) => setSell(e.target.value)}
              inputMode="decimal"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
              %
            </span>
          </div>
        </div>
      </div>

      {preview ? (
        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs">
          <div className="font-medium text-slate-700">{t("adminLivePreview")}</div>
          <div className="mt-1 grid grid-cols-3 gap-2">
            <Cell
              label={t("adminBase")}
              value={`฿${preview.basePrice.toLocaleString()}`}
            />
            <Cell
              label={t("adminBuy")}
              value={`฿${previewBuy()?.toLocaleString() ?? "—"}`}
              tone="emerald"
            />
            <Cell
              label={t("adminSell")}
              value={`฿${previewSell()?.toLocaleString() ?? "—"}`}
              tone="rose"
            />
          </div>
        </div>
      ) : (
        <p className="mt-3 text-xs text-slate-500">
          {t("adminNoLivePriceFeed")}
        </p>
      )}

      <div className="mt-4 flex justify-end gap-2">
        <button
          disabled={!dirty || busy}
          onClick={() => {
            setBuy((item.buyMarkupPct * 100).toFixed(3));
            setSell((item.sellMarkupPct * 100).toFixed(3));
          }}
          className="btn-secondary text-xs"
        >
          {t("adminResetBtn")}
        </button>
        <button
          disabled={!dirty || busy}
          onClick={() => onSave(buyNum / 100, sellNum / 100)}
          className="btn-primary text-xs"
        >
          {busy ? t("adminSavingBtn") : t("adminSaveBtn")}
        </button>
      </div>
    </div>
  );
}

function Cell({
  label,
  value,
  tone = "slate",
}: {
  label: string;
  value: string;
  tone?: "slate" | "emerald" | "rose";
}) {
  const colors: Record<string, string> = {
    slate: "text-slate-900",
    emerald: "text-emerald-700",
    rose: "text-rose-700",
  };
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-slate-500">
        {label}
      </div>
      <div className={`mt-0.5 text-sm font-semibold ${colors[tone]}`}>
        {value}
      </div>
    </div>
  );
}
