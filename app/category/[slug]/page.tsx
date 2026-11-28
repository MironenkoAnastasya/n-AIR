import ProductGrid from '@/components/product-grid';
import { api } from '@/lib/api';
import { notFound } from 'next/navigation';
import React from 'react';

type Props = {
    params: Promise<{ slug: string }>;
}
const CategoryPage = async ({params} : Props) => {
    const { slug } = await params;
    const [category, products] = await Promise.all([
        api.getCategoryBySlug(slug),
        api.getProducts({ categorySlug: slug })
    ]);
    console.log(products);
    if (!category) {
        notFound();
    }
    return (
        <div>
           <h1>{category.name}</h1>
           <ProductGrid products={products.items} />
        </div>
    );
}

export default CategoryPage;
