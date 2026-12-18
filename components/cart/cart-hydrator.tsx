"use client";

import { useEffect } from "react";
import { useCartStore } from "@/stores/cart-store";

// Читає кошик з localStorage після першого рендеру
// і синхронізує його між вкладками браузера.
// Компонент-гидратор: загружает кошик из localStorage и синхронизирует его между вкладками
export function CartHydrator() {
  useEffect(() => {
    // 1. Принудительно считываем сохраненный кошик из localStorage при самом первом открытии сайта
    useCartStore.persist.rehydrate();

    // 2. Слушаем изменения в localStorage: если пользователь открыл сайт во второй вкладке и добавил товар,
    // первая вкладка автоматически узнает об этом и обновит свой кошик
    const onStorage = (e: StorageEvent) => {
      if (e.key === useCartStore.persist.getOptions().name) {
        useCartStore.persist.rehydrate();
      }
    };
    window.addEventListener("storage", onStorage);
    // Удаляем слушатель при размонтировании компонента (очистка памяти)
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Компонент ничего не рисует на экране (возвращает null), он работает «под капотом»
  return null;
}




// Отвечает за память корзины: загружает сохранённые товары из localStorage при обновлении страницы, 
// чтобы корзина не сбрасывалась, и синхронизирует её между открытыми вкладками браузера