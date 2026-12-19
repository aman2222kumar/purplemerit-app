import { useSyncExternalStore } from "react";

// Demo states (no backend): ?call=window | live | soon | started
const subscribe = () => () => {};
export function useCall() {
  return useSyncExternalStore(subscribe, () => new URLSearchParams(window.location.search).get("call"), () => null);
}
