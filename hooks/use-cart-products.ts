"use client"

import { CartLine, Product } from '@/types';
import React, { useEffect, useState } from 'react';
import { useCartHydrated } from './use-cart-hydrated';
import { useCartStore } from '@/stores/cart-store';


export type CartRow = { line: CartLine; product: Product | undefined };

export type CartProducts =
  | { status: "loading" }
  | { status: "empty" }
  | { status: "error" }
  | { status: "ready"; rows: CartRow[]; totalKop: number; hasProblems: boolean };

// Результат завантаження товарів для конкретного набору id
type Loaded = { key: string; products: Product[] } | { key: string; error: true };
 
const UseCartProducts = () => {
    const hydrated = useCartHydrated();
      const lines = useCartStore((s) => s.lines);
      const [loaded, setLoaded] = useState<Loaded | null>(null);
      const idsKey = lines.map((l) => l.productId).sort().join(",");
      
        const loadedIds = new Set(loaded ? loaded.key.split(",") : []);
        const covered =
          loaded !== null &&
          !("error" in loaded) &&
          lines.every((l) => loadedIds.has(l.productId));
      useEffect(() => {
    if (!hydrated || idsKey === "" || covered) return;
    const controller = new AbortController();

    fetch(`/api/cart/products?ids=${encodeURIComponent(idsKey)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Product[]>;
      })
      .then((products) => setLoaded({ key: idsKey, products }))
      .catch((e) => {
        if (controller.signal.aborted) return;
        console.error(e);
        setLoaded({ key: idsKey, error: true });
      });

    return () => controller.abort();
  }, [hydrated, idsKey, covered]);



    if (!hydrated) return { status: "loading" };

  if (lines.length === 0) {
    return { status: "empty" };
  }

  if (loaded && "error" in loaded && loaded.key === idsKey) {
    return { status: "error" };
  }

  if (!covered) return { status: "loading" };

  const byId = new Map(loaded.products.map((p) => [p.id, p]));
  const rows = lines.map((line) => ({ line, product: byId.get(line.productId) }));
  const hasProblems = rows.some((row) => !row.product || row.line.qty > row.product.stock || row.product.stock === 0);
  const totalPrice = rows.reduce((sum, row) => sum + (row.product ? row.product.price * row.line.qty : 0), 0);
  const totalCount = rows.reduce((sum, row) => sum + row.line.qty, 0) || 0;

    return {
        status: "ready",
        rows,
        totalPrice: totalPrice,
        hasProblems,
        totalCount,
    }
}

export default UseCartProducts;
