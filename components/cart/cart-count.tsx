"use client";

import { useCartHydrated } from "@/hooks/use-cart-hydrated";
import { selectCartCount, useCartStore } from "@/stores/cart-store";
import Link from "next/link";
import React from "react";

const CartCount = () => {
  // Ждем загрузки данных корзины из localStorage (защита от ошибки гидратации в Next.js)
  const hydrated = useCartHydrated();
  // Получаем общее количество всех товаров в корзине через готовый селектор
  const count = useCartStore(selectCartCount);

  return (
    <Link
      href="/cart"
      aria-label={`Кошик${hydrated && count > 0 ? `, товарів: ${count}` : ""}`}
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/40 transition-colors"
    >
      <img
        src="/images/shopping-cart.svg"
        alt=""
        aria-hidden="true"
        className="w-[24px] h-[24px] object-contain"
      />

      {hydrated && count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#4368B4] text-white text-[11px] font-bold leading-none flex items-center justify-center ring-2 ring-[#DCE8FF] pointer-events-none">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
};

export default CartCount;