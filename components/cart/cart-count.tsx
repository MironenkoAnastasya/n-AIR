"use client";

import { useCartHydrated } from '@/hooks/use-cart-hydrated';
import { selectCartCount, useCartStore } from '@/stores/cart-store';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import React from 'react';



const CartCount = () => {
    const hydrated = useCartHydrated();
    const count = useCartStore(selectCartCount);
    return (
        <Link href="/cart" className="hover:underline">
        <ShoppingCart />
            {hydrated && count>0 && <span className="bg-red-500 text-white rounded-full px-2 py-1 text-xs">{count}</span>}
        </Link>
    );
}

export default CartCount;
