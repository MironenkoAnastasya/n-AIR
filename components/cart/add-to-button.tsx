"use client";

import { useCartStore } from '@/stores/cart-store';
import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Check, ShoppingCart } from 'lucide-react';

type Props = {
    productId: string;
    inStock: boolean;
};
const AddToButton = ({ productId, inStock }: Props) => {
    const [added, setadded] = useState(false);
    const add = useCartStore((state) => state.add);
    if (!inStock) {
        return (
            <Button disabled>
                Немає в наявності
            </Button>
        );
    }
    const handleAddToCart = () => {
        add(productId);
        setadded(true);
    };
    return (
        <div>
            <Button onClick={handleAddToCart}>
                {added ? <Check /> :  <ShoppingCart />}
                {added ? "Додано" : "Додати в кошик"}
            </Button>
        </div>
    );
}

export default AddToButton;
