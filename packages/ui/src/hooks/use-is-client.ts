import { useSyncExternalStore } from "react";

// Being on the client never changes, so there is nothing to subscribe to.
const subscribe = () => () => {
  // no-op unsubscribe
};

/**
 * `false` on the server and while hydrating, `true` afterwards. Use it for
 * output that differs between server and browser (theme, locale, time) so
 * the first client render matches the server HTML without a mount effect.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
