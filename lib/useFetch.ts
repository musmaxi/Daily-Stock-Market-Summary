"use client";

import { useEffect, useState } from "react";

const cache = new Map<string, unknown>();

interface State<T> {
  url: string | null;
  data: T | null;
  error: string | null;
}

/** Fetches JSON from `url`; pass null to skip. Bump `refreshKey` to refetch. */
export function useFetch<T>(url: string | null, refreshKey = 0) {
  const [state, setState] = useState<State<T>>({ url: null, data: null, error: null });

  useEffect(() => {
    if (!url) return;
    const cacheKey = `${refreshKey}|${url}`;
    if (cache.has(cacheKey)) {
      setState({ url, data: cache.get(cacheKey) as T, error: null });
      return;
    }
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        const body = await res.json().catch(() => null);
        if (!res.ok) throw new Error(body?.error ?? `Request failed (${res.status})`);
        cache.set(cacheKey, body);
        setState({ url, data: body as T, error: null });
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setState({ url, data: null, error: err instanceof Error ? err.message : "Request failed" });
      });
    return () => controller.abort();
  }, [url, refreshKey]);

  const current = state.url === url;
  return {
    data: current ? state.data : null,
    error: current ? state.error : null,
    loading: !!url && (!current || (!state.data && !state.error)),
  };
}
