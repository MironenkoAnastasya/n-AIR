'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

interface Category {
  id: string | number;
  name: string;
  slug: string;
}

interface HeaderNavProps {
  categories: Category[];
}

export default function HeaderNav({ categories }: HeaderNavProps) {
  const pathname = usePathname();

  const isCatalogActive =
    pathname === '/catalog' || pathname.startsWith('/category');

  const navItems = [
    { href: '/subcultures', label: 'Субкультури' },
    { href: '/constructor', label: 'Конструктор образів' },
    { href: '/shops', label: 'Крамниці' },
  ];

  return (
    <nav className="hidden lg:flex items-center gap-[18px]">
      <div className="relative group py-6">
        <Link
          href="/catalog"
          className={`inline-flex items-center text-[16px] leading-[1.4] text-[#10252C] hover:opacity-75 transition-opacity whitespace-nowrap ${
            isCatalogActive ? 'font-bold' : 'font-medium'
          }`}
        >
          <span>Каталог</span>
        </Link>

        {categories.length > 0 && (
          <div className="absolute left-0 top-full pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div className="min-w-[210px] rounded-2xl bg-white border border-[#D8E5FF] shadow-lg p-2 flex flex-col gap-1">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className={`px-4 py-2.5 rounded-xl text-[15px] text-[#10252C] hover:bg-[#F3F6FB] transition-colors ${
                    pathname === `/category/${category.slug}`
                      ? 'font-bold bg-[#F3F6FB]'
                      : 'font-medium'
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {navItems.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`text-[16px] leading-[1.4] text-[#10252C] hover:opacity-75 transition-opacity whitespace-nowrap ${
              isActive ? 'font-bold' : 'font-medium'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}