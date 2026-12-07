import type { Category, Exchange, Stock } from "./types";

const US = { hl: "en-US", gl: "US", ceid: "US:en" };

export const EXCHANGES: Exchange[] = [
  {
    id: "nyse", short: "NYSE", name: "New York Stock Exchange", country: "United States",
    googleCode: "NYSE", yahooSuffix: "", yahooExchange: "NYSE",
    indices: [
      { name: "S&P 500", google: ".INX:INDEXSP", yahoo: "^GSPC" },
      { name: "Dow Jones", google: ".DJI:INDEXDJX", yahoo: "^DJI" },
    ],
    marketTerms: ["NYSE", "Wall Street", "S&P 500", "Dow Jones"], locale: US,
  },
  {
    id: "nasdaq", short: "NASDAQ", name: "Nasdaq Stock Market", country: "United States",
    googleCode: "NASDAQ", yahooSuffix: "", yahooExchange: "Nasdaq",
    indices: [
      { name: "Nasdaq Composite", google: ".IXIC:INDEXNASDAQ", yahoo: "^IXIC" },
      { name: "Nasdaq 100", google: "NDX:INDEXNASDAQ", yahoo: "^NDX" },
    ],
    marketTerms: ["Nasdaq", "Nasdaq Composite", "Nasdaq 100"], locale: US,
  },
  {
    id: "lse", short: "LSE", name: "London Stock Exchange", country: "United Kingdom",
    googleCode: "LON", yahooSuffix: ".L",
    indices: [{ name: "FTSE 100", google: "UKX:INDEXFTSE", yahoo: "^FTSE" }],
    marketTerms: ["FTSE 100", "London Stock Exchange", "FTSE 250", "UK stocks"],
    locale: { hl: "en-GB", gl: "GB", ceid: "GB:en" },
  },
  {
    id: "tse", short: "TSE", name: "Tokyo Stock Exchange", country: "Japan",
    googleCode: "TYO", yahooSuffix: ".T",
    indices: [{ name: "Nikkei 225", google: "NI225:INDEXNIKKEI", yahoo: "^N225" }],
    marketTerms: ["Nikkei", "Tokyo Stock Exchange", "Topix", "Japan stocks"], locale: US,
  },
  {
    id: "hkex", short: "HKEX", name: "Hong Kong Stock Exchange", country: "Hong Kong",
    googleCode: "HKG", yahooSuffix: ".HK",
    indices: [{ name: "Hang Seng", google: "HSI:INDEXHANGSENG", yahoo: "^HSI" }],
    marketTerms: ["Hang Seng", "Hong Kong stocks", "HKEX"], locale: US,
  },
  {
    id: "euronext", short: "Euronext", name: "Euronext Paris", country: "France",
    googleCode: "EPA", yahooSuffix: ".PA",
    indices: [{ name: "CAC 40", google: "PX1:INDEXEURO", yahoo: "^FCHI" }],
    marketTerms: ["CAC 40", "Euronext", "Paris bourse", "French stocks"], locale: US,
  },
  {
    id: "fwb", short: "FWB", name: "Frankfurt Stock Exchange", country: "Germany",
    googleCode: "ETR", yahooSuffix: ".DE",
    indices: [{ name: "DAX", google: "DAX:INDEXDB", yahoo: "^GDAXI" }],
    marketTerms: ["DAX", "Frankfurt Stock Exchange", "German stocks"], locale: US,
  },
  {
    id: "tsx", short: "TSX", name: "Toronto Stock Exchange", country: "Canada",
    googleCode: "TSE", yahooSuffix: ".TO",
    indices: [{ name: "S&P/TSX Composite", google: "OSPTX:INDEXTSI", yahoo: "^GSPTSE" }],
    marketTerms: ["TSX", "Toronto Stock Exchange", "Canadian stocks"],
    locale: { hl: "en-CA", gl: "CA", ceid: "CA:en" },
  },
  {
    id: "nse", short: "NSE", name: "National Stock Exchange of India", country: "India",
    googleCode: "NSE", yahooSuffix: ".NS",
    indices: [{ name: "Nifty 50", google: "NIFTY_50:INDEXNSE", yahoo: "^NSEI" }],
    marketTerms: ["Nifty", "Sensex", "NSE", "Dalal Street"],
    locale: { hl: "en-IN", gl: "IN", ceid: "IN:en" },
  },
  {
    id: "asx", short: "ASX", name: "Australian Securities Exchange", country: "Australia",
    googleCode: "ASX", yahooSuffix: ".AX",
    indices: [{ name: "S&P/ASX 200", google: "XJO:INDEXASX", yahoo: "^AXJO" }],
    marketTerms: ["ASX", "ASX 200", "Australian shares"],
    locale: { hl: "en-AU", gl: "AU", ceid: "AU:en" },
  },
];

export const CATEGORIES: Category[] = [
  { id: "tech", label: "Technology", terms: ["tech", "technology", "semiconductor", "software", "AI"] },
  { id: "healthcare", label: "Healthcare", terms: ["healthcare", "pharma", "pharmaceutical", "biotech", "drugmaker"] },
  { id: "energy", label: "Energy", terms: ["energy", "oil", "gas", "crude", "renewables"] },
  { id: "financials", label: "Financials", terms: ["banks", "bank", "financials", "insurer", "lender"] },
  { id: "consumer", label: "Consumer", terms: ["retail", "retailer", "consumer", "luxury", "automaker"] },
  { id: "industrials", label: "Industrials", terms: ["industrials", "manufacturing", "aerospace", "defence", "defense", "airline"] },
  { id: "materials", label: "Materials & Mining", terms: ["mining", "miner", "metals", "chemicals", "commodities"] },
  { id: "telecom", label: "Telecom & Media", terms: ["telecom", "media", "streaming", "broadband"] },
  { id: "utilities", label: "Utilities", terms: ["utilities", "utility", "power grid", "electricity"] },
  { id: "realestate", label: "Real Estate", terms: ["real estate", "property", "REIT", "housebuilder"] },
];

type Row = [symbol: string, name: string, category: string];

const LISTINGS: Record<string, Row[]> = {
  nyse: [
    ["JPM", "JPMorgan Chase", "financials"], ["BAC", "Bank of America", "financials"], ["GS", "Goldman Sachs", "financials"],
    ["V", "Visa", "financials"], ["BRK.B", "Berkshire Hathaway", "financials"], ["XOM", "Exxon Mobil", "energy"],
    ["CVX", "Chevron", "energy"], ["JNJ", "Johnson & Johnson", "healthcare"], ["LLY", "Eli Lilly", "healthcare"],
    ["PFE", "Pfizer", "healthcare"], ["UNH", "UnitedHealth", "healthcare"], ["WMT", "Walmart", "consumer"],
    ["KO", "Coca-Cola", "consumer"], ["NKE", "Nike", "consumer"], ["MCD", "McDonald's", "consumer"],
    ["HD", "Home Depot", "consumer"], ["DIS", "Walt Disney", "telecom"], ["VZ", "Verizon", "telecom"],
    ["BA", "Boeing", "industrials"], ["CAT", "Caterpillar", "industrials"], ["GE", "GE Aerospace", "industrials"],
    ["ORCL", "Oracle", "tech"], ["CRM", "Salesforce", "tech"], ["IBM", "IBM", "tech"], ["TSM", "TSMC", "tech"],
    ["NEE", "NextEra Energy", "utilities"], ["FCX", "Freeport-McMoRan", "materials"], ["AMT", "American Tower", "realestate"],
  ],
  nasdaq: [
    ["NVDA", "Nvidia", "tech"], ["AAPL", "Apple", "tech"], ["MSFT", "Microsoft", "tech"], ["GOOGL", "Alphabet", "tech"],
    ["META", "Meta Platforms", "tech"], ["AVGO", "Broadcom", "tech"], ["AMD", "AMD", "tech"], ["INTC", "Intel", "tech"],
    ["ADBE", "Adobe", "tech"], ["CSCO", "Cisco", "tech"], ["QCOM", "Qualcomm", "tech"], ["PLTR", "Palantir", "tech"],
    ["AMZN", "Amazon", "consumer"], ["TSLA", "Tesla", "consumer"], ["COST", "Costco", "consumer"],
    ["SBUX", "Starbucks", "consumer"], ["PEP", "PepsiCo", "consumer"], ["NFLX", "Netflix", "telecom"],
    ["CMCSA", "Comcast", "telecom"], ["TMUS", "T-Mobile US", "telecom"], ["AMGN", "Amgen", "healthcare"],
    ["GILD", "Gilead Sciences", "healthcare"], ["MRNA", "Moderna", "healthcare"], ["PYPL", "PayPal", "financials"],
    ["COIN", "Coinbase", "financials"], ["HON", "Honeywell", "industrials"], ["FSLR", "First Solar", "energy"],
  ],
  lse: [
    ["SHEL", "Shell", "energy"], ["BP", "BP", "energy"], ["AZN", "AstraZeneca", "healthcare"], ["GSK", "GSK", "healthcare"],
    ["HSBA", "HSBC", "financials"], ["BARC", "Barclays", "financials"], ["LLOY", "Lloyds Banking Group", "financials"],
    ["LSEG", "London Stock Exchange Group", "financials"], ["ULVR", "Unilever", "consumer"], ["DGE", "Diageo", "consumer"],
    ["TSCO", "Tesco", "consumer"], ["RR", "Rolls-Royce", "industrials"], ["BA", "BAE Systems", "industrials"],
    ["RIO", "Rio Tinto", "materials"], ["GLEN", "Glencore", "materials"], ["AAL", "Anglo American", "materials"],
    ["VOD", "Vodafone", "telecom"], ["BT.A", "BT Group", "telecom"], ["NG", "National Grid", "utilities"],
    ["SGE", "Sage Group", "tech"], ["REL", "RELX", "tech"], ["LAND", "Land Securities", "realestate"],
  ],
  tse: [
    ["7203", "Toyota", "consumer"], ["6758", "Sony", "tech"], ["9984", "SoftBank Group", "tech"], ["6861", "Keyence", "tech"],
    ["8035", "Tokyo Electron", "tech"], ["7974", "Nintendo", "tech"], ["6501", "Hitachi", "industrials"],
    ["7011", "Mitsubishi Heavy Industries", "industrials"], ["8306", "Mitsubishi UFJ", "financials"],
    ["8316", "Sumitomo Mitsui Financial", "financials"], ["9983", "Fast Retailing", "consumer"], ["7267", "Honda", "consumer"],
    ["4502", "Takeda Pharmaceutical", "healthcare"], ["9432", "NTT", "telecom"], ["5401", "Nippon Steel", "materials"],
    ["1605", "Inpex", "energy"], ["8801", "Mitsui Fudosan", "realestate"],
  ],
  hkex: [
    ["0700", "Tencent", "tech"], ["9988", "Alibaba", "tech"], ["1810", "Xiaomi", "tech"], ["3690", "Meituan", "consumer"],
    ["1211", "BYD", "consumer"], ["0005", "HSBC", "financials"], ["1299", "AIA Group", "financials"],
    ["0388", "Hong Kong Exchanges and Clearing", "financials"], ["0939", "China Construction Bank", "financials"],
    ["0883", "CNOOC", "energy"], ["0857", "PetroChina", "energy"], ["0941", "China Mobile", "telecom"],
    ["0016", "Sun Hung Kai Properties", "realestate"], ["0002", "CLP Holdings", "utilities"], ["2269", "WuXi Biologics", "healthcare"],
  ],
  euronext: [
    ["MC", "LVMH", "consumer"], ["OR", "L'Oreal", "consumer"], ["RMS", "Hermes", "consumer"], ["TTE", "TotalEnergies", "energy"],
    ["SAN", "Sanofi", "healthcare"], ["AIR", "Airbus", "industrials"], ["SU", "Schneider Electric", "industrials"],
    ["SAF", "Safran", "industrials"], ["BNP", "BNP Paribas", "financials"], ["CS", "AXA", "financials"],
    ["AI", "Air Liquide", "materials"], ["ORA", "Orange", "telecom"], ["CAP", "Capgemini", "tech"],
    ["STMPA", "STMicroelectronics", "tech"], ["ENGI", "Engie", "utilities"],
  ],
  fwb: [
    ["SAP", "SAP", "tech"], ["IFX", "Infineon", "tech"], ["SIE", "Siemens", "industrials"], ["RHM", "Rheinmetall", "industrials"],
    ["ALV", "Allianz", "financials"], ["DBK", "Deutsche Bank", "financials"], ["VOW3", "Volkswagen", "consumer"],
    ["BMW", "BMW", "consumer"], ["MBG", "Mercedes-Benz", "consumer"], ["ADS", "Adidas", "consumer"],
    ["BAYN", "Bayer", "healthcare"], ["BAS", "BASF", "materials"], ["DTE", "Deutsche Telekom", "telecom"],
    ["EOAN", "E.ON", "utilities"], ["RWE", "RWE", "utilities"], ["VNA", "Vonovia", "realestate"],
  ],
  tsx: [
    ["SHOP", "Shopify", "tech"], ["CSU", "Constellation Software", "tech"], ["RY", "Royal Bank of Canada", "financials"],
    ["TD", "Toronto-Dominion Bank", "financials"], ["BMO", "Bank of Montreal", "financials"], ["ENB", "Enbridge", "energy"],
    ["CNQ", "Canadian Natural Resources", "energy"], ["SU", "Suncor Energy", "energy"],
    ["CNR", "Canadian National Railway", "industrials"], ["CP", "Canadian Pacific Kansas City", "industrials"],
    ["ABX", "Barrick", "materials"], ["NTR", "Nutrien", "materials"], ["BCE", "BCE", "telecom"],
    ["ATD", "Alimentation Couche-Tard", "consumer"], ["FTS", "Fortis", "utilities"],
  ],
  nse: [
    ["RELIANCE", "Reliance Industries", "energy"], ["ONGC", "ONGC", "energy"], ["TCS", "Tata Consultancy Services", "tech"],
    ["INFY", "Infosys", "tech"], ["WIPRO", "Wipro", "tech"], ["HDFCBANK", "HDFC Bank", "financials"],
    ["ICICIBANK", "ICICI Bank", "financials"], ["SBIN", "State Bank of India", "financials"],
    ["BHARTIARTL", "Bharti Airtel", "telecom"], ["HINDUNILVR", "Hindustan Unilever", "consumer"], ["ITC", "ITC", "consumer"],
    ["MARUTI", "Maruti Suzuki", "consumer"], ["LT", "Larsen & Toubro", "industrials"],
    ["SUNPHARMA", "Sun Pharma", "healthcare"], ["TATASTEEL", "Tata Steel", "materials"], ["NTPC", "NTPC", "utilities"],
  ],
  asx: [
    ["BHP", "BHP", "materials"], ["RIO", "Rio Tinto", "materials"], ["FMG", "Fortescue", "materials"],
    ["CBA", "Commonwealth Bank", "financials"], ["NAB", "National Australia Bank", "financials"], ["WBC", "Westpac", "financials"],
    ["MQG", "Macquarie Group", "financials"], ["CSL", "CSL", "healthcare"], ["WES", "Wesfarmers", "consumer"],
    ["WOW", "Woolworths", "consumer"], ["WDS", "Woodside Energy", "energy"], ["TLS", "Telstra", "telecom"],
    ["WTC", "WiseTech Global", "tech"], ["XRO", "Xero", "tech"], ["GMG", "Goodman Group", "realestate"],
  ],
};

export const STOCKS: Stock[] = Object.entries(LISTINGS).flatMap(([exchange, rows]) =>
  rows.map(([symbol, name, category]) => ({ symbol, name, exchange, category })),
);

export const exchangeById = (id: string) => EXCHANGES.find((e) => e.id === id);
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id);
export const findStock = (exchange: string, symbol: string) =>
  STOCKS.find((s) => s.exchange === exchange && s.symbol === symbol);
export const stockKey = (s: Pick<Stock, "exchange" | "symbol">) => `${s.exchange}:${s.symbol}`;

export function stockQuoteSymbols(stock: Stock, exchange: Exchange) {
  return {
    google: `${stock.symbol}:${exchange.googleCode}`,
    yahoo: stock.symbol.replace(/\./g, "-") + exchange.yahooSuffix,
    yahooExchange: exchange.yahooExchange,
  };
}
