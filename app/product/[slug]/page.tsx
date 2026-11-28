import AddToButton from '@/components/cart/add-to-button';
import { api } from '@/lib/api';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import React from 'react';


type Props = {
    params: Promise<{ slug: string }>;
}

const ProductPage = async ({params} : Props) => {
    const { slug } = await params;
    const product = await api.getProductBySlug(slug);
    if (!product) {
        notFound();
    }
    const seller = await api.getSellerById(product.sellerId);
    return (
        <div className='flex gap-4'>
            <Image src={product.images[0]} alt={product.title} width={400} height={400} />
            <div >
                <h1>{product.title}</h1>
                <p>{product.price} грн</p>
                <AddToButton productId={product.id} inStock={product.stock>0} />
                <p>{product.stock===0 ? 'Немає в наявності' : "В наявності"}</p>
                <p>{seller?.name}</p>
                <p>{product.description}</p>
            </div>
            <div>
            </div>
        </div>
    );
}

export default ProductPage;
