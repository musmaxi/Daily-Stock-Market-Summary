"use client";

import { useMemo, useState } from "react";
import { EXCHANGES, STOCKS, categoryById, exchangeById, stockKey } from "@/lib/markets";
import type { Stock } from "@/lib/types";

export function StockPicker({
  exchangeIds,
  selectedKeys,
  onAdd,
}: {
  exchangeIds: string[];
  selectedKeys: string[];
  onAdd: (stock: Stock) => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const q = query.trim().toLowerCase();

  const matches = useMemo(
    () =>
      STOCKS.filter(
        (s) =>
          exchangeIds.includes(s.exchange) &&
          !selectedKeys.includes(stockKey(s)) &&
          (!q || s.symbol.toLowerCase().startsWith(q) || s.name.toLowerCase().includes(q)),
      )
        .sort((a, b) => Number(b.symbol.toLowerCase() === q) - Number(a.symbol.toLowerCase() === q))
        .slice(0, 40),
    [exchangeIds, selectedKeys, q],
  );

  const symbol = query.trim().toUpperCase();
  const customExchanges = /^[A-Z0-9.\-&]{1,15}$/.test(symbol)
    ? EXCHANGES.filter(
        (e) =>
          exchangeIds.includes(e.id) &&
          !selectedKeys.includes(`${e.id}:${symbol}`) &&
          // A ticker already listed on an exchange in the same country cannot be a different company here.
          !STOCKS.some((s) => s.symbol === symbol && exchangeById(s.exchange)?.country === e.country),
      )
    : [];

  const add = (stock: Stock) => {
    onAdd(stock);
    setQuery("");
    setOpen(false);
  };

  return (
    <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        disabled={exchangeIds.length === 0}
        placeholder={exchangeIds.length ? "Search a company or ticker, e.g. NVDA" : "Choose an exchange first"}
        aria-label="Search stocks"
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none disabled:opacity-50"
      />
      {open && exchangeIds.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-72 w-full overflow-y-auto rounded-lg border border-slate-700 bg-slate-900 py-1 shadow-xl">
          {matches.map((s) => (
            <li key={stockKey(s)}>
              <button
                onClick={() => add(s)}
                className="flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left text-sm hover:bg-slate-800"
              >
                <span className="truncate">
                  <span className="font-semibold text-slate-100">{s.symbol}</span>{" "}
                  <span className="text-slate-300">{s.name}</span>
                </span>
                <span className="shrink-0 text-xs text-slate-500">
                  {exchangeById(s.exchange)?.short}
                  {s.category ? ` · ${categoryById(s.category)?.label}` : ""}
                </span>
              </button>
            </li>
          ))}
          {customExchanges.map((e) => (
            <li key={e.id}>
              <button
                onClick={() => add({ symbol, name: symbol, exchange: e.id, custom: true })}
                className="w-full px-3 py-1.5 text-left text-sm text-sky-300 hover:bg-slate-800"
              >
                Add ticker “{symbol}” on {e.short}
              </button>
            </li>
          ))}
          {matches.length === 0 && customExchanges.length === 0 && (
            <li className="px-3 py-2 text-sm text-slate-500">No matching stocks</li>
          )}
        </ul>
      )}
    </div>
  );
}
