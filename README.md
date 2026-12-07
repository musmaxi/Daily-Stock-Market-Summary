# Daily-Stock-Market-Summary

An interactive dashboard that compiles the day's stock market news for the exchanges, categories and companies you choose.

- **Exchanges:** NYSE, NASDAQ, LSE, Tokyo, Hong Kong, Euronext Paris, Frankfurt, Toronto, NSE India and ASX. Each selected exchange shows its headline index and the day's market news.
- **Categories:** Technology, Healthcare, Energy, Financials and more. Each selected category shows news for that sector across the selected exchanges.
- **Specific stocks:** search the stocks of the selected exchanges (or add any ticker) to get a price and company-specific news, e.g. NVDA.

Selections are saved in the browser.

## Running

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

No API keys are needed.

## Data sources

| Data | Default provider | File |
| --- | --- | --- |
| News | Google News RSS | `lib/providers/googleNews.ts` |
| Quotes | Google Finance page, then Yahoo Finance | `lib/providers/quotes.ts` |

These are free, unofficial sources: responses are cached for 5 to 10 minutes on the server, and quotes can be delayed.

### Swapping in a keyed API

1. Implement `NewsProvider` or `QuoteProvider` from `lib/providers/types.ts` in a new file, reading the key from an environment variable.
2. Register it in `lib/providers/index.ts`.
3. Select it with `NEWS_PROVIDER=<id>` or `QUOTE_PROVIDERS=<id>,<fallback id>`.

Exchanges, categories and the stock list live in `lib/markets.ts`.
