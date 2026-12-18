import { Product } from '@/types';
import Link from 'next/link';
import React from 'react';
import { Card, CardContent } from './ui/card';
import Image from 'next/image';
import AddToButton from './cart/add-to-button';
import { Heart, ShoppingBag } from 'lucide-react';

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Card className="group w-full rounded-[20px] p-3 bg-gradient-to-b bg-[#F3F6FB]  border-1 border-[#D8E5FF] shadow-none hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        {/* Блок с фото и плашками поверх */}
        <div className="relative overflow-hidden rounded-xl aspect-square bg-white">
          <Link href={`/product/${product.slug}`}>
            <Image
              src={product.images[0]}
              alt={product.title}
              width={600}
              height={600}
              className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* «НОВИНКА» */}
          <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#F3F6FB] to-[#D8E5FF] text-[#132650] text-[11px] font-semibold tracking-wide uppercase shadow-xs">
            НОВИНКА
          </span>

          {/* Избранное */}
          <button
            type="button"
            aria-label="Додати в обране"
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#132650] hover:text-red-500 transition-colors shadow-xs"
          >
            <Heart size={20} strokeWidth={1.75} />
          </button>
        </div>

        {/* Текстовая информация */}
        <CardContent className="p-0 pt-3 flex flex-col">
          {/* Название товара */}
          <Link href={`/product/${product.slug}`}>
            <p className="text-[15px] font-semibold leading-[1.4] text-[#132650] line-clamp-1 hover:opacity-80">
              {product.title}
            </p>
          </Link>

          {/* Магазин */}
          <p className="text-sm font-normal leading-[1.4] text-[#132650] mt-0.5">
            {(product as any).shop || 'VOID Store'}
          </p>

          {/* Категория / стиль  */}
          <p className="text-xs font-normal leading-[1.4] text-[#132650]">
            {(product as any).categoryName || 'Вуличний стиль'}
          </p>

          {/* Цена */}
          <p className="text-lg font-medium leading-[1.4] text-[#132650] mt-2.5">
            {product.price.toLocaleString('uk-UA')} ₴
          </p>
        </CardContent>
      </div>

      {/* Кнопка «До кошика» */}
      <div className="mt-3">
        <div className="w-full h-[40px] rounded-full bg-[#1464FF] hover:bg-[#0F53D6] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors overflow-hidden [&_button]:w-full [&_button]:h-full [&_button]:bg-transparent [&_button]:text-white [&_button]:font-semibold [&_button]:text-[15px] [&_button]:flex [&_button]:items-center [&_button]:justify-center [&_button]:gap-2">
          <AddToButton productId={product.id} inStock={product.stock > 0} />
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;