"use client";

import { useIsClient } from "@cosmos-explorer/ui/hooks/use-is-client";

function formatLocal(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

export function Timestamp({ value }: { value: string | null | undefined }) {
  // Local time is only known in the browser; keep the raw value's space
  // (invisible) until hydration finishes so server and client HTML match.
  const isClient = useIsClient();

  if (value == null || value.length === 0) return <>N/A</>;
  if (!isClient) return <span className="invisible">{value}</span>;
  return <>{formatLocal(value)}</>;
}
