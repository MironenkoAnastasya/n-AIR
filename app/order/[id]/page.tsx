import { api } from '@/lib/api';
import { notFound } from 'next/navigation';
import React from 'react';
import Link from 'next/link';
import { Check, ClipboardList, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const OrderPage = async ({ params }: PageProps<"/order/[id]">) => {
  const { id } = await params;
  const order = await api.getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen bg-white text-[#132650] pb-24">
      {/* ВЕРХНІЙ БАНЕР З ГРАДІЄНТОМ, КОНФЕТТІ ТА ГАЛОЧКОЮ */}
      <section className="relative w-full min-h-[560px] flex flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-12">
        {/*Градієнтний фон  */}
        <img
          src="/images/fon-color.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none z-0"
        />

        {/* Конфетті  */}
        <img
          src="/images/fon-confeti.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-10"
        />

        {/* 3. Шар: Контент поверх фону */}
        <div className="relative z-20 flex flex-col items-center text-center w-full max-w-[1706px]">
          {/* Скляний зелений бейдж з галочкою */}
          <div className="mb-4">
            <img
              src="/images/success-badge.svg"
              alt="Замовлення підтверджено"
              className="w-[220px] h-[218px] sm:w-[262px] sm:h-[259px] object-contain mx-auto"
            />
          </div>

          {/* Плашка з номером замовлення */}
          <div className="inline-flex items-center justify-center gap-[13.33px] w-full max-w-[489px] h-[61px] px-[26.67px] rounded-full bg-[#D4E5FF] text-[#132650] mb-6">
            <ShoppingBag className="text-[#132650] shrink-0" size={20} strokeWidth={1.75} />
            <span className="text-[18px] font-medium text-[#132650]">
              Номер замовлення:
            </span>
            <span className="text-[30px] font-bold tracking-wide text-[#132650]">
              {order.number}
            </span>
          </div>

          {/* Заголовок */}
          <h1 className="text-[36px] sm:text-[48px] font-semibold leading-[58px] tracking-[0px] text-[#132650] mb-2">
            Дякуємо за замовлення!
          </h1>

          {/* Опис */}
          <p className="text-[16px] font-normal leading-[140%] text-[#63738F]">
            Деталі замовлення та його статус — нижче.
          </p>
        </div>
      </section>

      {/* ПРОГРЕС-БАР (3 КРОКИ) */}
      <div className="w-full max-w-[1626px] mx-auto px-4 mt-4 mb-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 rounded-full bg-[#2380E5] text-white flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <span className="text-[16px] font-medium text-[#132650]">Кошик</span>
          </div>

          <div className="flex-1 h-[1.33px] bg-[#2380E5]" />

          <div className="flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 rounded-full bg-[#2380E5] text-white flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <span className="text-[16px] font-medium text-[#132650]">Оплата</span>
          </div>

          <div className="flex-1 h-[1.33px] bg-[#2380E5]" />

          <div className="flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 rounded-full bg-[#2380E5] text-white flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <span className="text-[16px] font-medium text-[#132650]">Підтвердження</span>
          </div>
        </div>
      </div>

      {/* КНОПКИ ДІЙ */}
      <div className="w-full max-w-[900px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-5">
        <Button
          asChild
          className="w-full sm:w-[429px] h-[64px] px-5 rounded-full bg-[#2380E5] hover:bg-[#0F53D6] text-white text-[16px] font-semibold shadow-none transition-colors"
        >
          <Link href="/">Повернутись до каталогу</Link>
        </Button>

        <Button
          asChild
          variant="outline"
          className="w-full sm:w-[429px] h-[64px] px-5 rounded-full border border-[#2380E5]/40 hover:bg-[#F3F7FF] text-[#436BB4] text-[16px] font-semibold shadow-none transition-colors"
        >
          <Link href={`/order/${id}`}>Відстежити замовлення</Link>
        </Button>
      </div>
    </div>
  );
};

export default OrderPage;