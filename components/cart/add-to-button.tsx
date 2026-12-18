"use client";

import { useCartStore } from '@/stores/cart-store';
import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Check, ShoppingCart } from 'lucide-react';
import { useCartHydrated } from '@/hooks/use-cart-hydrated';

type Props = {
    productId: string;
    inStock: boolean;
};
const AddToButton = ({ productId, inStock }: Props) => {
    // Ждем синхронизации корзины с localStorage, чтобы не было мерцания при загрузке
    const hydrated = useCartHydrated();
    // Ищем товар в корзине и берем его количество (если нет - 0)
    const qty = useCartStore((state) => state.lines.find((line) => line.productId === productId)?.qty || 0);
    // const setQty = useCartStore((state) => state.setQty);
    const add = useCartStore((state) => state.add);
    // 1. Товара нет на складе -> неактивная кнопка
    if (!inStock) {
        return (
            <Button disabled>
                Немає в наявності
            </Button>
        );
    }
    // 2. Корзина еще загружается из памяти браузера -> кнопка временно заблокирована
    if (!hydrated) {
        return (
            <Button disabled>
                <ShoppingCart />
                Додати в кошик
            </Button>
        );
    }
    // 3. Товара еще нет в корзине -> клик добавляет его
    if (qty == 0) {
        return (
        <Button onClick={() => add(productId)}>
            <ShoppingCart />
            Додати в кошик
        </Button>
        )
    }
    // 4. Товар уже в корзине -> показываем статус «Додано»
    return (
        <div>
            <Button>
                <Check /> 
                Додано
            </Button>
        </div>
    );
}

export default AddToButton;
