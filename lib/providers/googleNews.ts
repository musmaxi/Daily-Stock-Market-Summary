import { XMLParser } from "fast-xml-parser";
import type { Category, Exchange, NewsItem, Stock } from "@/lib/types";
import type { NewsProvider } from "./types";

const parser = new XMLParser({ ignoreAttributes: false, processEntities: true });
const MIN_ITEMS = 5;
const MAX_ITEMS = 12;

const anyOf = (terms: string[]) =>
  "(" + terms.map((t) => (/\s|&/.test(t) ? `"${t}"` : t)).join(" OR ") + ")";

interface RssItem {
  title?: string;
  link?: string;
  pubDate?: string;
  guid?: string | { "#text"?: string };
  source?: string | { "#text"?: string };
}

async function search(query: string, exchange: Exchange, window: string): Promise<NewsItem[]> {
  const { hl, gl, ceid } = exchange.locale;
  const url =
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent(`${query} when:${window}`) +
    `&hl=${hl}&gl=${gl}&ceid=${ceid}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; DailyStockSummary/1.0)" },
    next: { revalidate: 600 },
  });
  if (!res.ok) throw new Error(`Google News responded ${res.status}`);
  const xml = parser.parse(await res.text());
  const raw = xml?.rss?.channel?.item;
  const items: RssItem[] = Array.isArray(raw) ? raw : raw ? [raw] : [];

  const seen = new Set<string>();
  const out: NewsItem[] = [];
  for (const it of items) {
    const source = String(typeof it.source === "object" ? it.source?.["#text"] ?? "" : it.source ?? "");
    let title = String(it.title ?? "").trim();
    if (source && title.endsWith(` - ${source}`)) title = title.slice(0, -source.length - 3);
    const dedupeKey = title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (!title || !it.link || seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    const date = it.pubDate ? new Date(it.pubDate) : null;
    out.push({
      id: String(typeof it.guid === "object" ? it.guid?.["#text"] ?? it.link : it.guid ?? it.link),
      title,
      url: it.link,
      source,
      publishedAt: date && !isNaN(date.getTime()) ? date.toISOString() : null,
      exchange: exchange.id,
    });
  }
  out.sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  return out;
}

/** Prefer today's news; widen the window only when the day is quiet. */
async function daily(query: string, exchange: Exchange): Promise<NewsItem[]> {
  let items = await search(query, exchange, "1d");
  if (items.length < MIN_ITEMS) items = await search(query, exchange, "7d");
  return items.slice(0, MAX_ITEMS);
}

export const googleNewsProvider: NewsProvider = {
  id: "google-news",
  marketNews: (exchange) => daily(`${anyOf(exchange.marketTerms)} (stocks OR shares OR market)`, exchange),
  categoryNews: (exchange: Exchange, category: Category) =>
    daily(`${anyOf(exchange.marketTerms)} ${anyOf(category.terms)} (stocks OR shares)`, exchange),
  stockNews: (stock: Stock, exchange: Exchange) =>
    daily(
      stock.custom
        ? `"${stock.symbol}" ${exchange.short} (stock OR shares)`
        : `"${stock.name}" (${stock.symbol} OR stock OR shares)`,
      exchange,
    ),
};
