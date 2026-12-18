"use client";

import { useCartHydrated } from '@/hooks/use-cart-hydrated';
import { useCartStore } from '@/stores/cart-store';
import { Product } from '@/types';
import { Minus, Plus, Trash2, Check, ShoppingBag, FileText, Package, PackageCheck, Heart, Percent } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import Image from 'next/image';
import { Skeleton } from '../ui/skeleton';
import Link from 'next/link';
import UseCartProducts from '@/hooks/use-cart-products';
import { Input } from '../ui/input';

type Loaded = { key: string; products: Product[] } | { key: string; error: true };

const CartView = () => {
  const setQty = useCartStore((s) => s.setQty);
  const remove = useCartStore((s) => s.remove);
  const cart = UseCartProducts();


  if (cart.status === "loading") return <CartSkeleton />;

  if (cart.status === "empty") {
    return (
      <div className="w-full max-w-[1521px] mx-auto py-16 text-center text-[#132650] min-h-[70vh]">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-white flex items-center justify-center text-[#1464F6] mb-4 shadow-[0_8px_24px_rgba(26,69,148,0.08)]">
          <ShoppingBag size={32} />
        </div>
        <h2 className="text-[28px] font-bold mb-2">Кошик порожній</h2>
        <p className="text-[#5E6174] mb-6">Додай товари з каталогу, щоб оформити замовлення</p>
        <Link href="/" className="inline-flex items-center justify-center h-[48px] px-8 rounded-full bg-[#1464F6] text-white font-semibold hover:bg-[#0F53D6] transition-colors">
          Перейти до каталогу
        </Link>
      </div>
    );
  }

  if (cart.status === "error") {
    return <p className="py-12 text-center text-red-500 font-medium">Не вдалося завантажити кошик. Оновіть сторінку.</p>;
  }

  if (cart.status !== "ready") return <CartSkeleton />;
  const { rows, totalPrice, hasProblems, totalCount = 0} = cart;

  return (
    <div className="w-full max-w-[1521px] mx-auto text-[#132650] pb-24">
      
      {/* Шапка сторінки */}
      <div className="flex items-center gap-4 mb-2">
        <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] flex items-center justify-center shadow-[0_6px_20px_rgba(26,69,148,0.08)]">
          <ShoppingBag size={28} className="text-[#1464F6]" />
        </div>
        <div className="flex items-baseline gap-3">
          <h1 className="text-[36px] sm:text-[48px] font-bold leading-tight tracking-[-1.2px] text-[#132650]">
            Кошик
          </h1>
          <span className="px-3 py-1 rounded-full bg-[#DCE8FF] text-[#1464F6] text-sm font-semibold">
            {totalCount} {totalCount === 1 ? 'товар' : totalCount < 5 ? 'товари' : 'товарів'}
          </span>
        </div>
      </div>
      <p className="text-sm text-[#5E6174] mb-8 ml-0 sm:ml-20">
        Перевір товари, вибери спосіб доставки та оформи замовлення
      </p>

      {/* Основний грід */}
      <div className="grid gap-8 lg:grid-cols-[1fr_466px] items-start">
        
        {/* ЛІВА КОЛОНКА: Список товарів */}
        <div className="bg-[#FFFFFF] rounded-[32px] p-6 shadow-[0_8px_28px_rgba(26,69,148,0.08)]">
          
          {/* Верхня панель */}
          <div className="flex flex-wrap items-center justify-between pb-5 border-b border-[#E8EFFD] text-sm text-[#132650]">
            <div className="flex items-center gap-2.5 font-semibold text-[16px] text-[#132650]">
            </div>

            <div className="flex items-center gap-6 text-lg font-medium text-[#5E6174]">
              

              <button type="button" className="hover:text-red-500 transition-colors flex items-center gap-1.5">
                <Heart size={25} strokeWidth={1.75} />
                До обраного
              </button>
            </div>
          </div>

         {/* Список товарів */}
<ul className="flex flex-col gap-4 mt-5">
  {rows?.map(({ line, product }) =>
    product ? (
      <li
        key={line.productId}
        className="w-full max-w-[1143px] min-h-[160px] bg-gradient-to-r from-[#F8F9FE] to-[#EFF3FD] rounded-[25px] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_4px_18px_rgba(26,69,148,0.06)]"
      >
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-[126px] h-[126px] rounded-[11.43px] bg-[#F3F7FF] overflow-hidden shrink-0 shadow-[0_2px_8px_rgba(26,69,148,0.05)]">
            <Image
              src={product.images[0]}
              alt={product.title}
              width={126}
              height={126}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Link
              href={`/product/${product.slug}`}
              className="text-[18.28px] font-semibold leading-[1.4] text-[#0E3358] hover:text-[#1464F6] transition-colors line-clamp-1"
            >
              {product.title}
            </Link>
            <p className="text-[15px] leading-[1.4] text-[#475569]">
              VOID Store / {(product as any).subculture || 'Вуличний стиль'}
            </p>
            <p className="text-[15px] leading-[1.4] text-[#475569]">
              {(product as any).description || 'Опис відсутній'}
            </p>
            <p className="text-[19px] font-bold leading-[1.4] text-[#0E335B]">
              Ціна: {product.price.toLocaleString('uk-UA')} ₴
            </p>
            <p className="text-[16px] font-bold text-[#0E3358] mt-1 sm:hidden">
              {product.stock > 0 ? `${(product.price * line.qty).toLocaleString('uk-UA')} ₴` : "—"}
            </p>
          </div>
        </div>

        {/* Кнопки кількості, обраного та видалення */}
        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 sm:gap-5 border-t sm:border-t-0 pt-3 sm:pt-0 border-[#E8EFFD]">
          <p className="hidden sm:block text-[20px] font-bold text-[#0E3358] mr-1">
            {product.stock > 0 ? `${(product.price * line.qty).toLocaleString('uk-UA')} ₴` : "—"}
          </p>

          {product.stock === 0 ? (
            <p className="text-sm font-medium text-red-500">Немає в наявності</p>
          ) : (
            <div className="w-[98.67px] h-[41.33px] px-2.5 rounded-full bg-gradient-to-r from-[#F3F6FB] to-[#EBF0FC] border-[1.14px] border-[#DBE5FF] flex items-center justify-between gap-[13.71px] shadow-[0_2px_8px_rgba(26,69,148,0.05)]">
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-[#5E6174] hover:text-[#0E3358] hover:bg-transparent"
                aria-label="Менше"
                onClick={() => setQty(line.productId, line.qty - 1)}
              >
                <Minus size={13} />
              </Button>
              <span className="text-center tabular-nums font-semibold text-sm text-[#0E3358]">{line.qty}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-[#5E6174] hover:text-[#0E3358] hover:bg-transparent"
                aria-label="Більше"
                disabled={line.qty >= product.stock}
                onClick={() => setQty(line.productId, line.qty + 1)}
              >
                <Plus size={13} />
              </Button>
            </div>
          )}
<button
  type="button"
  className="inline-flex items-center justify-center text-[#132650] hover:text-red-500 transition-colors cursor-pointer"
  aria-label="В обране"
>
  <Heart className="w-6 h-6" strokeWidth={1.6} />
</button>

<button
  type="button"
  className="inline-flex items-center justify-center text-[#132650] hover:text-red-500 transition-colors cursor-pointer"
  aria-label="Видалити"
  onClick={() => remove(line.productId)}
>
  <Trash2 className="w-6 h-6" strokeWidth={1.6} />
</button>
        </div>
        {line.qty > product.stock && product.stock > 0 && (
          <span className="w-full text-xs text-red-500 sm:hidden">
            Доступно лише {product.stock} шт.
          </span>
        )}
      </li>
    ) : (
      <li key={line.productId} className="w-full max-w-[1143px] bg-gradient-to-r from-[#F8F9FE] to-[#EFF3FD] rounded-[25px] p-5 flex items-center justify-between shadow-[0_4px_18px_rgba(26,69,148,0.06)]">
        <p className="text-[#475569] font-medium">Товар більше недоступний у каталозі</p>
        <Button
          variant="ghost"
          size="sm"
          className="text-red-500 hover:bg-red-50 font-semibold"
          onClick={() => remove(line.productId)}
        >
          Прибрати
        </Button>
      </li>
    ),
  )}
</ul>
        </div>

        {/* ПРАВА КОЛОНКА: Підсумок замовлення + Переваги */}
        <aside className="w-full flex flex-col gap-6 sticky top-6">


       <div className="bg-white rounded-[32px] p-7 shadow-[0_8px_28px_rgba(26,69,148,0.08)] flex flex-col gap-4">
      <div className="text-[20px] font-bold text-[#0E3358]">Промокод</div>
      <div className="w-full h-[1px] bg-[#E8EFFD]" />
      <Input
        placeholder="Введіть промокод"
        className="w-full max-w-[435px] h-[56px] px-5 rounded-[16px] border border-[#D9E5F7] bg-white text-xl font-normal leading-[24px] text-[#0E3358] placeholder:text-[#63738F] shadow-none outline-none focus-visible:ring-0 focus-visible:border-[#2380E5]"
      />
      <Button
        type="button"
        className="w-full max-w-[435px] h-[58px] px-[38px] gap-[20px] rounded-full bg-[#2380E5]/[0.18] hover:bg-[#2380E5]/[0.25] text-[#436BB4] font-semibold text-lg border-1 border-[#2380E5] shadow-none"
      >
        Активувати
      </Button>
    </div>
          
          {/* Блок Підсумок замовлення */}
          <div className="bg-white rounded-[32px] p-7 shadow-[0_8px_28px_rgba(26,69,148,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/images/file.svg"
                alt=""
                aria-hidden="true"
                className="w-[34.49px] h-[34.49px] object-contain shrink-0"
              />
              <h2 className="text-[23px] font-bold text-[#132650]">
                Підсумок замовлення
              </h2>
            </div>

            <div className="flex flex-col gap-3.5 text-[16px] text-[#132650]">
              <div className="flex justify-between">
                <span className="text-[#132650] text-lg">Товари ({totalCount})</span>
                <span className="text-[#132650] text-lg">{totalPrice?.toLocaleString('uk-UA')} ₴</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#436BB4] text-lg">Промокод</span>
                <span className="text-[#436BB4] text-lg">0 ₴</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#436BB4] text-lg">Знижка</span>
                <span className="text-[#436BB4] text-lg">0 ₴</span>
              </div>
              <div className="flex justify-between pb-4 border-b-2 border-[#D8E0FB]">
                <span className="text-[#132650] text-lg">Доставка</span>
                <span className="text-[#132650] text-lg">від 70 ₴</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[23px] font-bold">Усього до сплати</span>
                <span className="text-[34px] font-bold text-[#132650]">
                  {totalPrice?.toLocaleString('uk-UA')} ₴
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#5E6174] mt-3">
              Остаточну суму перевірить сервер під час оформлення.
            </p>

            
            

            {hasProblems && (
          <p className="text-sm text-destructive">
            Приберіть недоступні товари або зменште кількість, щоб оформити замовлення.
          </p>
        )}
        {hasProblems ? (
         <Button
              className="w-full h-[52px] rounded-full bg-[#2380E5] hover:bg-[#0F53D6] text-white font-semibold text-[16px] mt-6 transition-colors shadow-[0_6px_18px_rgba(35,128,229,0.25)]"
              size="lg"
              disabled
            >
              <Link href="/checkout"  > До оформлення замовлення</Link>
            </Button>
        ) : (
          <Button
              className="w-full h-[52px] rounded-full bg-[#2380E5] hover:bg-[#0F53D6] text-white font-semibold text-[16px] mt-6 transition-colors shadow-[0_6px_18px_rgba(35,128,229,0.25)]"
              size="lg"
              asChild
            >
              <Link href="/checkout"  > До оформлення замовлення</Link>
            </Button>
        )}
          </div>

          {/* Блок переваг з іконкою коробки та декоративним кутом */}
          <div className="bg-white rounded-[32px] p-7 shadow-[0_8px_28px_rgba(26,69,148,0.08)] relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-[#436BB4]">
                <PackageCheck strokeWidth={1.5}/>
              </div>
              <h3 className="text-xl font-bold text-[#132650]">
                Переваги покупок у N-AIR
              </h3>
            </div>

            <ul className="flex flex-col gap-3 text-base text-[#132650] relative z-10">
              <li className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full text-[#436BB4] flex items-center justify-center shrink-0">
                  <Check size={15} strokeWidth={3} />
                </div>
                <span>Безпечна оплата</span>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full text-[#436BB4] flex items-center justify-center shrink-0">
                  <Check size={15} strokeWidth={3} />
                </div>
                <span>Перевірені крамниці</span>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full text-[#436BB4] flex items-center justify-center shrink-0">
                  <Check size={15} strokeWidth={3} />
                </div>
                <span>Підтримка 24/7</span>
              </li>
            </ul>

            {/* Картинка відсотка */}
            <img
              src="/images/percent.svg"
              alt=""
              aria-hidden="true"
              className="absolute bottom-0 right-0 pointer-events-none select-none"
            />
          </div>

        </aside>

      </div>
    </div>
  );
};

function CartSkeleton() {
  return (
    <div className="w-full max-w-[1521px] mx-auto py-8 space-y-4 min-h-screen">
      <Skeleton className="h-12 w-48 rounded-xl" />
      <div className="grid gap-8 lg:grid-cols-[1fr_466px]">
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full rounded-[18px]" />
          ))}
        </div>
        <Skeleton className="h-[350px] w-full rounded-[28px]" />
      </div>
    </div>
  );
}

export default CartView;