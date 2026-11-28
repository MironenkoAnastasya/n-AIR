"use client";

import { useSyncExternalStore } from "react";
import { useCartStore } from "@/stores/cart-store";

// true — кошик уже прочитано з localStorage.
// На сервері й під час першого рендеру завжди false.
export function useCartHydrated() {
  return useSyncExternalStore(
    (onChange) => useCartStore.persist.onFinishHydration(onChange),
    () => useCartStore.persist.hasHydrated(),
    () => false,
  );
}