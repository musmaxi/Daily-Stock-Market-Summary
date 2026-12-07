import { NextRequest, NextResponse } from "next/server";
import { exchangeById, findStock, stockQuoteSymbols } from "@/lib/markets";
import { getQuote } from "@/lib/providers";
import type { QuoteRequest } from "@/lib/providers/types";

/** ?exchanges=nyse,lse returns index quotes; ?stocks=nasdaq:NVDA returns stock quotes. */
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const requests: QuoteRequest[] = [];

  for (const id of (p.get("exchanges") ?? "").split(",")) {
    for (const index of exchangeById(id)?.indices ?? []) {
      requests.push({ key: index.google, google: index.google, yahoo: index.yahoo, name: index.name });
    }
  }
  for (const key of (p.get("stocks") ?? "").split(",").slice(0, 30)) {
    const [exchangeId, symbol] = key.split(":");
    const exchange = exchangeById(exchangeId);
    if (!exchange || !/^[A-Z0-9.\-&]{1,15}$/.test(symbol ?? "")) continue;
    const stock = findStock(exchangeId, symbol) ?? { symbol, name: symbol, exchange: exchangeId, custom: true };
    requests.push({ key, name: stock.custom ? undefined : stock.name, ...stockQuoteSymbols(stock, exchange) });
  }

  const quotes = (await Promise.all(requests.map(getQuote))).filter((q) => q !== null);
  return NextResponse.json({ quotes });
}
