import type { Quote } from "@/lib/types";

const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function QuoteChange({ quote }: { quote: Quote }) {
  const up = quote.change >= 0;
  return (
    <span className="tabular-nums">
      <span className="text-slate-100">
        {fmt(quote.price)}
        {quote.currency ? ` ${quote.currency}` : ""}
      </span>{" "}
      <span className={up ? "text-emerald-400" : "text-rose-400"}>
        {up ? "▲" : "▼"} {fmt(Math.abs(quote.change))} ({up ? "+" : "−"}
        {fmt(Math.abs(quote.changePercent))}%)
      </span>
    </span>
  );
}
