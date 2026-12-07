import type { Quote } from "@/lib/types";
import { googleNewsProvider } from "./googleNews";
import { googleFinanceQuoteProvider, yahooQuoteProvider } from "./quotes";
import type { NewsProvider, QuoteProvider, QuoteRequest } from "./types";

const newsProviders: Record<string, NewsProvider> = {
  [googleNewsProvider.id]: googleNewsProvider,
};

const quoteProviders: Record<string, QuoteProvider> = {
  [googleFinanceQuoteProvider.id]: googleFinanceQuoteProvider,
  [yahooQuoteProvider.id]: yahooQuoteProvider,
};

/** Selected with NEWS_PROVIDER (default: google-news). */
export function getNewsProvider(): NewsProvider {
  return newsProviders[process.env.NEWS_PROVIDER ?? ""] ?? googleNewsProvider;
}

/** QUOTE_PROVIDERS is a comma-separated priority list; each is tried in turn. */
export async function getQuote(req: QuoteRequest): Promise<Quote | null> {
  const order = (process.env.QUOTE_PROVIDERS ?? "google-finance,yahoo-finance").split(",");
  for (const id of order) {
    try {
      const quote = await quoteProviders[id.trim()]?.quote(req);
      if (quote) return quote;
    } catch {
      // try the next provider
    }
  }
  return null;
}
