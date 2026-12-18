"use client";

import { useSyncExternalStore } from "react";
import { useCartStore } from "@/stores/cart-store";

// Этот хук возвращает true или false:
// true — кошик уже прочитано з localStorage.
// На сервері й під час першого рендеру завжди false.
export function useCartHydrated() {
  return useSyncExternalStore(
    // 1. Функция следит за моментом, когда корзина закончит загрузку
    (onChange) => useCartStore.persist.onFinishHydration(onChange),
    // 2. Функция проверяет текущий статус: загрузилась ли корзина в браузере?
    () => useCartStore.persist.hasHydrated(),
    // 3. Защита для сервера: пока страница генерируется на сервере, всегда возвращаем false (корзина типа «еще не загружена»)
    () => false,
  );
}



//Этот хук — индикатор готовности корзины. Он говорит остальным компонентам 
// -Погоди рисовать товары, дай я сначала спокойно достану их из памяти браузера, чтобы ничего не моргало