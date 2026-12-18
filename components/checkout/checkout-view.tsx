"use client"
import CheckoutForm from '@/components/checkout/checkout-form';
import { Skeleton } from '@/components/ui/skeleton';
import UseCartProducts from '@/hooks/use-cart-products';
import { api } from '@/lib/api';
import { useCartStore } from '@/stores/cart-store';
import { PickupPoint } from '@/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import React, { useCallback, useState } from 'react';

const CheckoutView = ({pickupPoints}: { pickupPoints: PickupPoint[] }) => {
    const cart = UseCartProducts();
  const lines = useCartStore((s) => s.lines);
  const clear = useCartStore((s) => s.clear);
  const router = useRouter();
  const [doneOrderId, setDoneOrderId] = useState<string | null>(null);

  // Порядок важливий: спершу запам'ятовуємо успіх, потім очищаємо кошик.
  // Інакше на мить з'явиться «Кошик порожній».
  const handleSuccess = useCallback(
    (orderId: string) => {
      setDoneOrderId(orderId);
      clear();
      router.replace(`/order/${orderId}`);
    },
    [clear, router],
  );

  if (doneOrderId) {
    return <p className="py-12 text-center">Замовлення прийнято. Відкриваємо його…</p>;
  }

  if (cart.status === "loading") {
    return <Skeleton className="h-96 w-full rounded-lg" />;
  }

  if (cart.status === "empty") {
    return (
      <div className="space-y-4 py-12 text-center">
        <p className="text-lg">Кошик порожній, оформлювати нічого.</p>
        <Link href="/" className="underline">
          Перейти до каталогу
        </Link>
      </div>
    );
  }

  if (cart.status === "error") {
    return <p className="py-12 text-center">Не вдалося завантажити кошик. Оновіть сторінку.</p>;
  }

  if (cart.hasProblems) {
    return (
      <div className="space-y-4 py-12 text-center">
        <p className="text-lg">Деяких товарів у кошику немає в потрібній кількості.</p>
        <Link href="/cart" className="underline">
          Повернутися до кошика
        </Link>
      </div>
    );
  }
    return (
        <div>
            <h1>Оформлення замовлення</h1>
            <CheckoutForm lines={lines} pickupPoints={pickupPoints} onSuccess={handleSuccess} />
        </div>
    );
}

export default CheckoutView;
