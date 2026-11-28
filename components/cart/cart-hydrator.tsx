"use client";

import { useEffect } from "react";
import { useCartStore } from "@/stores/cart-store";

// Читає кошик з localStorage після першого рендеру
// і синхронізує його між вкладками браузера.
export function CartHydrator() {
  useEffect(() => {
    useCartStore.persist.rehydrate();

    const onStorage = (e: StorageEvent) => {
      if (e.key === useCartStore.persist.getOptions().name) {
        useCartStore.persist.rehydrate();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}