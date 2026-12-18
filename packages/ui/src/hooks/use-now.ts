import { useSyncExternalStore } from "react";

// One shared 1-second clock for every subscriber; it stops when the last one
// unsubscribes.
const listeners = new Set<() => void>();
let now: number | null = null;
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (timer === null) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      for (const notify of listeners) notify();
    }, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  };
}

function getSnapshot(): number {
  now ??= Date.now();
  return now;
}

const getServerSnapshot = (): null => null;

/**
 * The current time in milliseconds, updated every second. `null` on the
 * server and while hydrating, so time-dependent text never mismatches the
 * server HTML.
 */
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
