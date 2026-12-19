"use client";

import { useNow } from "@cosmos-explorer/ui/hooks/use-now";

function computeRelativeTime(timestamp: string, now: number): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return timestamp;

  const diff = Math.max(0, Math.floor((now - date.getTime()) / 1000));

  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function RelativeTime({ timestamp }: { timestamp: string }) {
  // Empty until hydration finishes, then ticks every second.
  const now = useNow();
  return <>{now == null ? "" : computeRelativeTime(timestamp, now)}</>;
}
