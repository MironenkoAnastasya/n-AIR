import { api } from '@/lib/api';
import { notFound } from 'next/navigation';
import React from 'react';

const OrderPage  = async ({params}: PageProps<"/order/[id]">) => {
    const {id} = await params
    const order = await api.getOrderById(id);
    if (!order) {
        notFound();
    }
    return (
        <div>
            <div>Номер замовлення {order.number}</div>
        </div>
    );
}

export default OrderPage;
