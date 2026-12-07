import { NextRequest, NextResponse } from "next/server";
import { categoryById, exchangeById, findStock, stockQuoteSymbols } from "@/lib/markets";
import { getNewsProvider, getQuote } from "@/lib/providers";
import type { Exchange, NewsItem, Stock } from "@/lib/types";

const MAX_ITEMS = 12;

function merge(lists: NewsItem[][]): NewsItem[] {
  const seen = new Set<string>();
  const out: NewsItem[] = [];
  // Interleave so every exchange is represented before trimming.
  for (let i = 0; out.length < MAX_ITEMS && lists.some((l) => i < l.length); i++) {
    for (const list of lists) {
      const item = list[i];
      const key = item?.title.toLowerCase();
      if (!item || seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
  }
  return out
    .slice(0, MAX_ITEMS)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

/** Looks up the company name of a ticker outside the built-in list so news can be searched by name. */
async function resolveCustomStock(symbol: string, exchange: Exchange): Promise<Stock> {
  const stock: Stock = { symbol, name: symbol, exchange: exchange.id, custom: true };
  const quote = await getQuote({ key: symbol, ...stockQuoteSymbols(stock, exchange) });
  const name = quote?.name
    .replace(/[,.]?\s+(Inc|Corp|Corporation|Co|Company|PLC|Ltd|Limited|Holdings|Group|SA|SE|AG|NV|Class [A-C])\.?(?=\s|$)/gi, "")
    .trim();
  return name && name !== symbol ? { ...stock, name, custom: false } : stock;
}

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const kind = p.get("kind");
  const exchanges = (p.get("exchanges") ?? "")
    .split(",")
    .map((id) => exchangeById(id))
    .filter((e): e is Exchange => !!e);
  if (exchanges.length === 0) {
    return NextResponse.json({ error: "Unknown or missing exchange" }, { status: 400 });
  }
  const provider = getNewsProvider();

  try {
    let items: NewsItem[];
    if (kind === "market") {
      items = merge(await Promise.all(exchanges.map((e) => provider.marketNews(e))));
    } else if (kind === "category") {
      const category = categoryById(p.get("category") ?? "");
      if (!category) return NextResponse.json({ error: "Unknown category" }, { status: 400 });
      items = merge(await Promise.all(exchanges.map((e) => provider.categoryNews(e, category))));
    } else if (kind === "stock") {
      const symbol = (p.get("symbol") ?? "").trim().toUpperCase();
      if (!/^[A-Z0-9.\-&]{1,15}$/.test(symbol)) {
        return NextResponse.json({ error: "Invalid symbol" }, { status: 400 });
      }
      const exchange = exchanges[0];
      const stock = findStock(exchange.id, symbol) ?? (await resolveCustomStock(symbol, exchange));
      items = await provider.stockNews(stock, exchange);
    } else {
      return NextResponse.json({ error: "Unknown kind" }, { status: 400 });
    }
    return NextResponse.json({ provider: provider.id, items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "News source unavailable" },
      { status: 502 },
    );
  }
}
