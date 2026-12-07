"use client";

import { useEffect, useMemo, useState } from "react";
import { NewsPanel } from "@/components/NewsPanel";
import { QuoteChange } from "@/components/QuoteChange";
import { StockPicker } from "@/components/StockPicker";
import { CATEGORIES, EXCHANGES, exchangeById, findStock, stockKey } from "@/lib/markets";
import type { Quote, Stock } from "@/lib/types";
import { useFetch } from "@/lib/useFetch";

const STORAGE_KEY = "daily-stock-summary:v1";

interface Selection {
  exchanges: string[];
  categories: string[];
  stocks: Stock[];
}

const DEFAULT_SELECTION: Selection = { exchanges: ["nyse", "nasdaq"], categories: ["tech"], stocks: [] };

function Chip({ active, onClick, children, title }: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      aria-pressed={active}
      className={
        "rounded-full border px-3 py-1 text-sm transition-colors " +
        (active
          ? "border-sky-500 bg-sky-500/15 text-sky-200"
          : "border-slate-700 text-slate-300 hover:border-slate-500")
      }
    >
      {children}
    </button>
  );
}

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export default function Dashboard() {
  const [selection, setSelection] = useState<Selection>(DEFAULT_SELECTION);
  const [ready, setReady] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved && Array.isArray(saved.exchanges) && Array.isArray(saved.categories) && Array.isArray(saved.stocks)) {
        setSelection(saved);
      }
    } catch {
      // ignore corrupt saved state
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  }, [ready, selection]);

  // Keep the canonical display order regardless of click order.
  const exchanges = useMemo(() => EXCHANGES.filter((e) => selection.exchanges.includes(e.id)), [selection.exchanges]);
  const categories = useMemo(() => CATEGORIES.filter((c) => selection.categories.includes(c.id)), [selection.categories]);
  const exchangeIds = exchanges.map((e) => e.id);
  const exchangeParam = exchangeIds.join(",");
  const stockKeys = selection.stocks.map(stockKey);

  const toggleExchange = (id: string) =>
    setSelection((s) => {
      const next = toggle(s.exchanges, id);
      return { ...s, exchanges: next, stocks: s.stocks.filter((st) => next.includes(st.exchange)) };
    });

  const quotesUrl =
    ready && (exchangeIds.length || stockKeys.length)
      ? `/api/quotes?exchanges=${exchangeParam}&stocks=${encodeURIComponent(stockKeys.join(","))}`
      : null;
  const quotes = useFetch<{ quotes: Quote[] }>(quotesUrl, refreshKey);
  const quoteByKey = new Map((quotes.data?.quotes ?? []).map((q) => [q.key, q]));

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Daily Stock Market Summary</h1>
          <p className="text-sm text-slate-400" suppressHydrationWarning>{today}</p>
        </div>
        <button
          onClick={() => setRefreshKey((k) => k + 1)}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:border-slate-500"
        >
          Refresh
        </button>
      </header>

      <section className="mt-5 grid gap-5 rounded-xl border border-slate-800 bg-slate-900/60 p-4 lg:grid-cols-3">
        <div>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Stock exchanges</h2>
          <div className="flex flex-wrap gap-2">
            {EXCHANGES.map((e) => (
              <Chip key={e.id} active={exchangeIds.includes(e.id)} onClick={() => toggleExchange(e.id)} title={`${e.name}, ${e.country}`}>
                {e.short}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Chip
                key={c.id}
                active={selection.categories.includes(c.id)}
                onClick={() => setSelection((s) => ({ ...s, categories: toggle(s.categories, c.id) }))}
              >
                {c.label}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Specific stocks</h2>
          <StockPicker
            exchangeIds={exchangeIds}
            selectedKeys={stockKeys}
            onAdd={(stock) => setSelection((s) => ({ ...s, stocks: [...s.stocks, stock] }))}
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {selection.stocks.map((s) => (
              <span key={stockKey(s)} className="flex items-center gap-1 rounded-full border border-slate-700 py-0.5 pl-3 pr-1 text-sm text-slate-200">
                {s.symbol}
                <span className="text-xs text-slate-500">{exchangeById(s.exchange)?.short}</span>
                <button
                  aria-label={`Remove ${s.symbol}`}
                  onClick={() => setSelection((sel) => ({ ...sel, stocks: sel.stocks.filter((x) => stockKey(x) !== stockKey(s)) }))}
                  className="rounded-full px-1.5 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      </section>

      {!ready ? null : exchanges.length === 0 ? (
        <p className="mt-10 text-center text-slate-400">Choose at least one stock exchange to build your summary.</p>
      ) : (
        <>
          <h2 className="mt-8 text-lg font-semibold text-white">Market overview</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {exchanges.map((e) => (
              <NewsPanel
                key={e.id}
                title={`${e.short} · ${e.name}`}
                subtitle={
                  <div className="space-y-0.5">
                    {e.indices.map((index) => {
                      const quote = quoteByKey.get(index.google);
                      return (
                        <div key={index.google}>
                          {index.name}:{" "}
                          {quote ? <QuoteChange quote={quote} /> : quotes.loading ? "…" : "quote unavailable"}
                        </div>
                      );
                    })}
                  </div>
                }
                url={`/api/news?kind=market&exchanges=${e.id}`}
                refreshKey={refreshKey}
              />
            ))}
          </div>

          {selection.stocks.length > 0 && (
            <>
              <h2 className="mt-8 text-lg font-semibold text-white">Your stocks</h2>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {selection.stocks.map((s) => {
                  const quote = quoteByKey.get(stockKey(s));
                  const name = findStock(s.exchange, s.symbol)?.name ?? quote?.name ?? s.name;
                  return (
                    <NewsPanel
                      key={stockKey(s)}
                      title={name === s.symbol ? s.symbol : `${s.symbol} · ${name}`}
                      subtitle={
                        <>
                          {exchangeById(s.exchange)?.short}
                          {quote && <> · <QuoteChange quote={quote} /></>}
                        </>
                      }
                      url={`/api/news?kind=stock&exchanges=${s.exchange}&symbol=${encodeURIComponent(s.symbol)}`}
                      refreshKey={refreshKey}
                      onRemove={() => setSelection((sel) => ({ ...sel, stocks: sel.stocks.filter((x) => stockKey(x) !== stockKey(s)) }))}
                    />
                  );
                })}
              </div>
            </>
          )}

          {categories.length > 0 && (
            <>
              <h2 className="mt-8 text-lg font-semibold text-white">Category news</h2>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {categories.map((c) => (
                  <NewsPanel
                    key={c.id}
                    title={c.label}
                    subtitle={exchanges.map((e) => e.short).join(", ")}
                    url={`/api/news?kind=category&exchanges=${exchangeParam}&category=${c.id}`}
                    refreshKey={refreshKey}
                    showExchange={exchanges.length > 1}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}

      <footer className="mt-10 text-xs text-slate-500">
        Headlines from Google News; quotes from Google Finance and may be delayed. Not investment advice.
      </footer>
    </div>
  );
}
