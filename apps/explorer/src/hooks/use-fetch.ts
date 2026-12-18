"use client";

import { useEffect, useEffectEvent, useState } from "react";

interface UseFetchState<TData> {
  data: TData | null;
  error: Error | null;
  status: "loading" | "ready" | "error";
}

const LOADING = { data: null, error: null, status: "loading" } as const;

/**
 * `requestKey` identifies the remote resource. Change it whenever the request inputs change.
 */
export function useFetch<TData>(
  requestKey: string,
  load: () => Promise<TData>,
): UseFetchState<TData> {
  // The settled result remembers which request it belongs to, so a new
  // `requestKey` reads as loading at once instead of showing stale data.
  const [settled, setSettled] = useState<
    (UseFetchState<TData> & { requestKey: string }) | null
  >(null);
  // Always calls the latest `load` without making it an effect dependency.
  const runLoad = useEffectEvent(() => load());

  useEffect(() => {
    let cancelled = false;

    void runLoad()
      .then((data) => {
        if (cancelled) {
          return;
        }

        setSettled({ requestKey, data, error: null, status: "ready" });
      })
      .catch((error: unknown) => {
        if (cancelled) {
          return;
        }

        setSettled({
          requestKey,
          data: null,
          error: error instanceof Error ? error : new Error("Request failed"),
          status: "error",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [requestKey]);

  if (settled?.requestKey !== requestKey) {
    return LOADING;
  }
  return { data: settled.data, error: settled.error, status: settled.status };
}
