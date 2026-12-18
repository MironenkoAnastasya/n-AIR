import AddToButton from "@/components/cart/add-to-button";
import { api } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Store,
  CheckCircle2,
  Star,
  Ruler,
  Zap,
} from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

const SIZES = ["XS", "S", "M", "L", "XL"];
const COLORS = [
  { name: "білий", className: "bg-white border-2 border-[#1464F6]" },
  { name: "блакитний", className: "bg-[#DCE8FF]" },
  { name: "рожевий", className: "bg-[#FCE4EC]" },
  { name: "чорний", className: "bg-[#132650]" },
];

const ProductPage = async ({ params }: Props) => {
  // 1. Достаем уникальный slug товара из адресной строки (например, /product/hoodie-air -> slug = "hoodie-air")
  const { slug } = await params;
  // 2. Запрашиваем данные самого товара по его slug
  const product = await api.getProductBySlug(slug);
  // 3. Если такого товара нет в базе (неправильная ссылка или товар удалили), показываем страницу 404
  if (!product) {
    notFound();
  }
  // 4. Зная ID продавца из данных товара, запрашиваем информацию о магазине/продавце (название, рейтинг и т.д.)
  const seller = await api.getSellerById(product.sellerId);

  // 5. Готовим массив ровно из 5 слотов для миниатюр фото в галерее.
  // Если у товара только 2 фото, первые 2 слота заполнятся картинками, а остальные 3 будут null (пустыми заглушками),
  // чтобы сетка галереи в интерфейсе не поехала
  const thumbnails = Array.from(
    { length: 5 },
    (_, i) => product.images[i] || null,
  );

  return (
    <div className="w-full max-w-[1521px] mx-auto text-[#132650]">
      {/* Хлебные крошки */}
      <nav className="flex items-center gap-2 text-sm text-[#132650]/50 mb-6">
        <Link
          href="/catalog"
          className="hover:text-[#132650] transition-colors"
        >
          Каталог
        </Link>
        <span>/</span>
        <span className="truncate max-w-[240px] text-[#132650]/70">
          {product.title}
        </span>
      </nav>

      {/* Основной верхний блок: Галерея слева + Информация справа */}
      <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start">
        {/* ЛЕВАЯ ЧАСТЬ: Миниатюры + Главное фото */}
        <div className="flex flex-col-reverse sm:flex-row gap-4 w-full lg:w-auto shrink-0">
          {/* Вертикальный ряд миниатюр (W 192 x H 128, radius 18px в Figma -> адаптировано под сетку) */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">
            {thumbnails.map((img, idx) => (
              <div
                key={idx}
                className={`w-20 h-16 sm:w-[136px] sm:h-[96px] xl:w-[160px] xl:h-[112px] rounded-[18px] bg-white border overflow-hidden shrink-0 flex items-center justify-center ${
                  idx === 0
                    ? "border-[#1464F6] ring-2 ring-[#1464F6]/15"
                    : "border-[#D8E5FF]"
                }`}
              >
                {img && (
                  <Image
                    src={img}
                    alt={`${product.title} ${idx + 1}`}
                    width={192}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Главное фото товара (radius 32px как в Figma) */}
          <div className="relative w-full sm:w-[460px] xl:w-[580px] aspect-square rounded-[32px] bg-white border border-[#D8E5FF] overflow-hidden shadow-xs">
            <Image
              src={product.images[0]}
              alt={product.title}
              width={765}
              height={704}
              priority
              className="w-full h-full object-cover"
            />

            {/* Кнопка Избранное сверху справа */}
            <button
              type="button"
              aria-label="Додати в обране"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/95 border border-[#D8E5FF] flex items-center justify-center text-[#132650] hover:text-red-500 transition-colors shadow-xs"
            >
              <Heart size={20} strokeWidth={1.75} />
            </button>

            {/* Стрелка влево */}
            <button
              type="button"
              aria-label="Попереднє фото"
              className="absolute left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-[#D8E5FF] flex items-center justify-center text-[#132650] hover:bg-[#F0F5FF] transition-colors shadow-xs"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Стрелка вправо */}
            <button
              type="button"
              aria-label="Наступне фото"
              className="absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-[#D8E5FF] flex items-center justify-center text-[#132650] hover:bg-[#F0F5FF] transition-colors shadow-xs"
            >
              <ChevronRight size={18} />
            </button>

            {/* Кнопка увеличения снизу справа */}
            <button
              type="button"
              aria-label="Збільшити фото"
              className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-white/95 border border-[#D8E5FF] flex items-center justify-center text-[#132650] hover:bg-[#F0F5FF] transition-colors shadow-xs"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        </div>

        {/* ПРАВАЯ ЧАСТЬ: Детали и покупка */}
        <div className="flex-1 w-full flex flex-col">
          {/* Бейдж стиля / субкультуры */}
          <span className="inline-block w-fit px-3.5 py-1 rounded-full bg-[#DCE8FF] text-[#0052D4] text-base font-semibold mb-2">
            {(product as any).subculture || "Кʼюткор"}
          </span>

          {/* Название товара (40px Bold, line-height 48px, tracking -1px) */}
          <h1 className="text-[32px] sm:text-[40px] leading-[1.2] sm:leading-[48px] font-bold tracking-[-1px] text-[#132650]">
            {product.title}
          </h1>

          {/* Продавец из массива (seller?.name) */}
          <div className="flex items-center gap-2 mt-2.5 text-[#132650]">
            <Store size={17} className="text-[#132650]/70" />
            <span className="text-[19px] font-bold">
              {seller?.name || "Магазин"}
            </span>
            <CheckCircle2
              size={16}
              className="text-[#1464F6] fill-[#1464F6] text-white"
            />
          </div>

          {/* Рейтинг и статус наличия */}
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={15}
                  className="fill-amber-400 text-amber-400"
                />
              ))}
              <span className="ml-1 font-bold text-[#132650]">4.8</span>
              <span className="text-[#847488]">(245 відгуків)</span>
            </div>

            <span className="text-[#D8E5FF]">•</span>

            {/* Статус наличия из твоей логики product.stock */}
            <span
              className={`font-medium ${
                product.stock === 0 ? "text-red-500" : "text-emerald-600"
              }`}
            >
              {product.stock === 0 ? "Немає в наявності" : "В наявності"}
            </span>
          </div>

          {/* Цена */}
          <div className="flex items-center gap-3 mt-6">
            <p className="text-[40px] sm:text-5xl leading-none font-bold tracking-[-1px] text-[#132650]">
              {product.price.toLocaleString("uk-UA")} ₴
            </p>
          </div>

          {/* Цвет */}
          <div className="mt-6">
            <p className="text-sm text-[#132650]/80 mb-2.5">
              Колір: <span className="font-medium text-[#132650]">білий</span>
            </p>
            <div className="flex items-center gap-3">
              {COLORS.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  aria-label={color.name}
                  className={`w-8 h-8 rounded-full ${color.className} transition-transform hover:scale-110`}
                />
              ))}
            </div>
          </div>

          {/* Размер + Таблица размеров */}
          <div className="mt-6 max-w-[460px]">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-sm text-[#132650]/80">Розмір:</span>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1464F6] hover:underline"
              >
                <Ruler size={14} />
                <span>Таблиця розмірів</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`w-11 h-10 rounded-xl text-sm font-medium transition-colors ${
                    size === "M"
                      ? "bg-white border-2 border-[#1464F6] text-[#1464F6]"
                      : "bg-white border border-[#D8E5FF] text-[#132650] hover:border-[#1464F6]/50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Количество */}
          <div className="mt-6">
            <p className="text-sm text-[#132650]/80 mb-2.5">Кількість:</p>
            <div className="inline-flex items-center h-10 px-3 rounded-full bg-white border border-[#D8E5FF] gap-5 text-sm font-medium">
              <button
                type="button"
                className="text-[#132650]/60 hover:text-[#132650]"
              >
                −
              </button>
              <span>1</span>
              <button
                type="button"
                className="text-[#132650]/60 hover:text-[#132650]"
              >
                +
              </button>
            </div>
          </div>

          {/* Кнопки действий: кнопка <AddToButton /> + «Купити зараз» */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mt-7 max-w-[540px]">
            <div className="flex-1 h-[48px] rounded-full bg-[#1464F6] hover:bg-[#0F53D6] text-white font-semibold text-[15px] flex items-center justify-center transition-colors overflow-hidden [&_button]:w-full [&_button]:h-full [&_button]:bg-transparent [&_button]:text-white [&_button]:font-semibold [&_button]:text-[15px] [&_button]:flex [&_button]:items-center [&_button]:justify-center">
              <AddToButton productId={product.id} inStock={product.stock > 0} />
            </div>

            <button
              type="button"
              className="sm:w-[210px] h-[48px] rounded-full bg-white hover:bg-[#F0F5FF] border border-[#D8E5FF] text-[#132650] font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Zap size={16} className="text-[#1464F6] fill-[#1464F6]" />
              <span>Купити зараз</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
