import { api } from '@/lib/api';
import Link from 'next/link';
import React from 'react';
import CartCount from './cart/cart-count';
import HeaderNav from './header-nav';
import { Search, Heart, User } from 'lucide-react';

const Header = async () => {
  const categories = await api.getCategories();

  return (
    <header className="w-full pt-6 xl:pt-[43px] px-4 md:px-10 lg:px-[5.2%] flex justify-center relative z-50">
      {/* Капсула шапки: 1720px x 79px */}
      <div className="w-full max-w-[1720px] h-[79px] pl-6 lg:pl-[38px] pr-6 lg:pr-[31px] rounded-full bg-gradient-to-r from-[#F4F8FF] to-[#D8E5FF] border border-[#D8E5FF] flex items-center justify-between gap-6">
        
        {/* ЛЕВАЯ ЧАСТЬ: Логотип + Навигация */}
        <div className="flex items-center gap-6 xl:gap-[51px] shrink-0">
          <Link
            href="/"
            className="inline-flex items-center shrink-0 select-none"
            aria-label="n-AIR"
          >
            <img
              src="/images/logo-n-air.svg"
              alt="n-AIR"
              className="h-[34px] w-[134px] object-contain"
            />
          </Link>

          <HeaderNav categories={categories} />
        </div>

        {/* ПРАВАЯ ЧАСТЬ: Поиск (630x47) + Иконки */}
        <div className="flex items-center justify-end gap-5 xl:gap-[34px] flex-1 min-w-0">
          {/* Поиск */}
          <div className="hidden md:flex items-center w-full max-w-[630px] h-[47px] px-5 rounded-full bg-[#F3F6FB] border border-[#D8E5FF] gap-3.5 min-w-0">
            <Search size={20} strokeWidth={1.75} className="text-[#132650] shrink-0" />
            <input
              type="text"
              placeholder="Пошук товарів і крамниць..."
              className="w-full min-w-0 bg-transparent outline-none text-[#132650] placeholder:text-[#132650] text-[14px] font-normal leading-[1.4]"
            />
          </div>

          {/* Иконки (Избранное, Корзина, Профиль) */}
          <div className="flex items-center gap-3 xl:gap-[18px] shrink-0">
            <Link
              href="/favorites"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#10252C] hover:bg-white/40 transition-colors"
              title="Обране"
            >
              <Heart size={24} strokeWidth={1.5} />
            </Link>

            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#10252C] relative hover:bg-white/40 transition-colors"
              title="Кошик"
            >
              <CartCount />
            </div>

            <Link
              href="/profile"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#10252C] hover:bg-white/40 transition-colors"
              title="Особистий кабінет"
            >
              <img
                src="/images/user.svg"
                alt=""
                aria-hidden="true"
                className="w-[24px] h-[24px] object-contain"
              />
            </Link>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;