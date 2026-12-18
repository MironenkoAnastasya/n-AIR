import ProductGrid from '@/components/product-grid';
import { api } from '@/lib/api';
import { notFound } from 'next/navigation';
import React from 'react';


// Описываем тип для пропсов (параметров), которые Next.js передает в динамический роут
// slug - это уникальный идентификатор категории из URL (например, /catalog/hoodies -> slug = "hoodies")
type Props = {
    params: Promise<{ slug: string }>;
}
const CategoryPage = async ({params} : Props) => {
    // 1. Достаем slug из параметров (в Next.js динамические параметры приходят как Promise, поэтому нужен await)
    const { slug } = await params;
    // 2. Параллельно запрашиваем из базы данных саму категорию и список товаров этой категории
    // Это ускоряет загрузку, так как запросы выполняются одновременно, а не друг за другом
    const [category, products] = await Promise.all([
        api.getCategoryBySlug(slug),
        api.getProducts({ categorySlug: slug })
    ]);
    // Отладочный вывод в терминал (помогает увидеть, какие товары прилетели с бэкенда)
    console.log(products);
    // 3. Если категория с таким slug не найдена в базе, возвращаем стандартную ошибку 404 (страница не найдена)
    if (!category) {
        notFound();
    }
    // 4. Рендерим интерфейс страницы, передавая название категории и массив товаров в компонент сетки
    return (
        <div>
           <h1>{category.name}</h1>
           <ProductGrid products={products.items} />
        </div>
    );
}

export default CategoryPage;



//Динамическая страница категории: получает её слаг из URL, 
// загружает данные категории со списком товаров и отрисовывает 
// сетку карточек (или страницу 404, если категория не найдена)