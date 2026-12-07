export interface IndexRef {
  name: string;
  google: string; // Google Finance symbol, e.g. "UKX:INDEXFTSE"
  yahoo: string; // Yahoo Finance symbol, e.g. "^FTSE"
}

export interface Exchange {
  id: string;
  short: string;
  name: string;
  country: string;
  googleCode: string; // exchange code used in Google Finance stock symbols
  yahooSuffix: string; // suffix used in Yahoo Finance stock symbols
  yahooExchange?: string; // prefix of Yahoo's exchange name, for exchanges that share a suffix
  indices: IndexRef[];
  marketTerms: string[]; // phrases that identify this market in news
  locale: { hl: string; gl: string; ceid: string };
}

export interface Category {
  id: string;
  label: string;
  terms: string[];
}

export interface Stock {
  symbol: string;
  name: string;
  exchange: string; // Exchange.id
  category?: string; // Category.id
  custom?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string | null; // ISO date
  exchange?: string; // Exchange.id the item was fetched for
}

export interface Quote {
  key: string; // the Google Finance style symbol used to request it
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency?: string;
}
