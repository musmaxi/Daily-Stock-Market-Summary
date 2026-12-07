"use client";

import { exchangeById } from "@/lib/markets";
import type { NewsItem } from "@/lib/types";
import { useFetch } from "@/lib/useFetch";

function timeAgo(iso: string | null) {
  if (!iso) return "";
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 60) return `${mins}m ago`;
  if (mins < 60 * 24) return `${Math.round(mins / 60)}h ago`;
  return `${Math.round(mins / 1440)}d ago`;
}

export function NewsPanel({
  title,
  subtitle,
  url,
  refreshKey,
  showExchange,
  onRemove,
}: {
  title: string;
  subtitle?: React.ReactNode;
  url: string;
  refreshKey: number;
  showExchange?: boolean;
  onRemove?: () => void;
}) {
  const { data, error, loading } = useFetch<{ items: NewsItem[] }>(url, refreshKey);

  return (
    <section className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60">
      <header className="flex items-start justify-between gap-3 border-b border-slate-800 px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-100">{title}</h3>
          {subtitle && <div className="mt-0.5 text-xs text-slate-400">{subtitle}</div>}
        </div>
        {onRemove && (
          <button
            onClick={onRemove}
            aria-label={`Remove ${title}`}
            className="rounded px-1.5 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
          >
            ×
          </button>
        )}
      </header>
      <div className="max-h-[26rem] overflow-y-auto">
        {loading && (
          <ul className="animate-pulse space-y-3 p-4" aria-label="Loading news">
            {[0, 1, 2, 3].map((i) => (
              <li key={i} className="h-10 rounded bg-slate-800/70" />
            ))}
          </ul>
        )}
        {error && <p className="p-4 text-sm text-rose-400">Could not load news: {error}</p>}
        {data && data.items.length === 0 && (
          <p className="p-4 text-sm text-slate-400">No recent news found.</p>
        )}
        {data && data.items.length > 0 && (
          <ul className="divide-y divide-slate-800/70">
            {data.items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-3 hover:bg-slate-800/50"
                >
                  <p className="text-sm leading-snug text-slate-100">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {[
                      item.source,
                      timeAgo(item.publishedAt),
                      showExchange && item.exchange ? exchangeById(item.exchange)?.short : "",
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
