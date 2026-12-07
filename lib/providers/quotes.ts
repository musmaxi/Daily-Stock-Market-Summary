import type { Quote } from "@/lib/types";
import type { QuoteProvider, QuoteRequest } from "./types";

const UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export const yahooQuoteProvider: QuoteProvider = {
  id: "yahoo-finance",
  async quote(req: QuoteRequest): Promise<Quote | null> {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(req.yahoo)}?range=1d&interval=1d`,
      { headers: { "User-Agent": UA }, next: { revalidate: 300 } },
    );
    if (!res.ok) return null;
    const meta = (await res.json())?.chart?.result?.[0]?.meta;
    const price = meta?.regularMarketPrice;
    const prev = meta?.chartPreviousClose ?? meta?.previousClose;
    // US symbols carry no suffix, so Yahoo returns the same listing whichever US exchange was asked for.
    if (req.yahooExchange && !String(meta?.fullExchangeName ?? "").toLowerCase().startsWith(req.yahooExchange.toLowerCase())) {
      return null;
    }
    if (typeof price !== "number" || typeof prev !== "number" || !prev) return null;
    return {
      key: req.key,
      name: req.name ?? meta.shortName ?? req.yahoo,
      price,
      change: price - prev,
      changePercent: ((price - prev) / prev) * 100,
      currency: meta.currency,
    };
  },
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Reads the quote embedded in the public Google Finance quote page. */
export const googleFinanceQuoteProvider: QuoteProvider = {
  id: "google-finance",
  async quote(req: QuoteRequest): Promise<Quote | null> {
    const [symbol, exchange] = req.google.split(":");
    const res = await fetch(`https://www.google.com/finance/quote/${encodeURIComponent(req.google)}?hl=en`, {
      headers: { "User-Agent": UA },
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const m = new RegExp(
      `\\["${esc(symbol)}","${esc(exchange)}"\\],"([^"]*)",\\d+,(null|"[A-Za-z]+"),\\[(-?[\\d.]+),(-?[\\d.]+),(-?[\\d.]+)`,
    ).exec(html);
    if (!m) return null;
    return {
      key: req.key,
      name: req.name ?? m[1],
      price: Number(m[3]),
      change: Number(m[4]),
      changePercent: Number(m[5]),
      currency: m[2] === "null" ? undefined : m[2].replace(/"/g, ""),
    };
  },
};
