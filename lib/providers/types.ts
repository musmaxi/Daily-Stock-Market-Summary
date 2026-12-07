import type { Category, Exchange, NewsItem, Quote, Stock } from "@/lib/types";

/**
 * To plug in a keyed API (Finnhub, Marketaux, Alpha Vantage, ...), implement
 * these interfaces in a new file and register it in ./index.ts.
 */
export interface NewsProvider {
  id: string;
  marketNews(exchange: Exchange): Promise<NewsItem[]>;
  categoryNews(exchange: Exchange, category: Category): Promise<NewsItem[]>;
  stockNews(stock: Stock, exchange: Exchange): Promise<NewsItem[]>;
}

export interface QuoteRequest {
  key: string;
  google: string;
  yahoo: string;
  yahooExchange?: string; // when set, Yahoo's exchange name must start with this
  name?: string;
}

export interface QuoteProvider {
  id: string;
  quote(req: QuoteRequest): Promise<Quote | null>;
}
