import { Apple, Mail, Play, Send } from "lucide-react";
import Link from "next/link";

const ABOUT_LINKS = [
  { label: "Крамниці спільноти", href: "/shops" },
  { label: "Каталог субкультур", href: "/subcultures" },
  { label: "Контакти", href: "/contacts" },
];

const BUYER_LINKS = [
  { label: "Як зробити замовлення", href: "/how-to-order" },
  { label: "Доставка й оплата", href: "/delivery" },
  { label: "Повернення та обмін", href: "/returns" },
  { label: "Таблиця розмірів", href: "/size-guide" },
  { label: "Запитання й відповіді", href: "/faq" },
];

const SELLER_LINKS = [
  { label: "Відкрити крамницю", href: "/sell" },
  { label: "Умови співпраці", href: "/terms-sellers" },
  { label: "Центр підтримки", href: "/support" },
  { label: "Правила платформи", href: "/rules" },
  { label: "Особистий кабінет", href: "/seller-dashboard" },
];

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="w-full rounded-t-[64px] lg:rounded-t-[120px] bg-gradient-to-b from-[#436BB4] via-[#4C71BC] to-[#6889CB] text-[#F3F6FB] font-sans overflow-hidden"
    >
      <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-[5.2%] pt-12 lg:pt-[70px] pb-8">
        {/* Основной ряд */}
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-8 2xl:gap-10">
          {/* Левая колонка: Бренд и контакты */}
          <div className="shrink-0 flex flex-col gap-4">
            <Link
              href="/"
              aria-label="n-AIR — на головну"
              className="inline-flex items-center w-fit select-none"
            >
              <img
                src="/images/logo-n-air-white.svg"
                alt="n-AIR"
                className="h-[58px] w-auto object-contain"
              />
            </Link>

            <p className="text-lg font-normal leading-none text-[#F3F6FB] whitespace-nowrap">
              Стиль, яким ти дихаєш.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-[15px] py-[10px] rounded-full bg-white/25 border border-[#436BB4] text-[13px] font-normal leading-none text-white-text hover:bg-white/25 transition-colors whitespace-nowrap"
              >
                <span>Telegram</span>
                <Send size={18} strokeWidth={1.75} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-[15px] py-[10px] rounded-full bg-white/25 border border-[#436BB4] text-[13px] font-normal leading-none text-white-text hover:bg-white/25 transition-colors whitespace-nowrap"
              >
                <span>Instagram</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>

            <div className="pt-1">
              <a
                href="mailto:hello@n-air.ua"
                className="inline-flex items-center gap-2.5 text-xl font-normal leading-none text-white-text hover:opacity-80 transition-opacity whitespace-nowrap"
              >
                <Mail size={28} strokeWidth={1.75} className="shrink-0" />
                <span>hello@n-air</span>
              </a>
            </div>
          </div>

          {/* Вертикальный разделитель */}
          <div
            aria-hidden="true"
            className="hidden xl:block w-[0.5px] h-[212px] bg-[#FFFFFF] shrink-0"
          />

          {/* 3 колонки навигации */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 xl:gap-6 2xl:gap-14 min-w-0">
            <nav aria-label="Про n-AIR">
              <h2 className="text-lg font-bold leading-none text-[#F3F6FB] mb-5 whitespace-nowrap">
                Про n-AIR
              </h2>
              <ul className="space-y-3.5">
                {ABOUT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[15px] font-normal leading-none text-white-text hover:opacity-75 transition-opacity whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Покупцям">
              <h2 className="text-lg font-bold leading-none text-[#F3F6FB] mb-5 whitespace-nowrap">
                Покупцям
              </h2>
              <ul className="space-y-3.5">
                {BUYER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[15px] font-normal leading-none text-white-text hover:opacity-75 transition-opacity whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Продавцям">
              <h2 className="text-lg font-bold leading-none text-[#F3F6FB] mb-5 whitespace-nowrap">
                Продавцям
              </h2>
              <ul className="space-y-3.5">
                {SELLER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[15px] font-normal leading-none text-white-text hover:opacity-75 transition-opacity whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Правый блок: Завантаж застосунок + QR-код */}
          <div className="w-full xl:w-auto max-w-[580px] rounded-[25px] border border-[#FFFFFF] p-4 2xl:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 2xl:gap-4 shrink-0">
              <img
                src="/images/phone.svg"
                alt="Застосунок n-AIR на смартфоні"
                className="w-[96px] 2xl:w-[132px] h-auto max-h-[188px] object-contain -rotate-[1.5deg] shrink-0"
              />

              <div className="flex flex-col gap-2 shrink-0">
                <p className="text-lg 2xl:text-xl font-extrabold leading-tight text-white-text">
                  Завантаж
                  <br />
                  застосунок n-AIR
                </p>

                <p className="text-[13px] font-normal leading-[1.28] text-white-text max-w-[205px] 2xl:max-w-[225px]">
                  Купуй, відстежуй замовлення та відкривай свій стиль у телефоні.
                </p>

               <div className="pt-1 flex items-center gap-2">
                  <a
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/15 border border-[#436BB4] text-[13px] font-normal leading-none text-white-text hover:bg-white/25 transition-colors whitespace-nowrap"
                  >
                    <img
                      src="/images/apple.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <span>App Store</span>
                  </a>

                  <a
                    href="https://play.google.com/store"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/15 border border-[#436BB4] text-[13px] font-normal leading-none text-white-text hover:bg-white/25 transition-colors whitespace-nowrap"
                  >
                    <img
                      src="/images/google-play.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <span>Google Play</span>
                  </a>
                </div>
              </div>
            </div>

            <img
              src="/images/qr.svg"
              alt="QR-код для завантаження застосунку n-AIR"
              className="w-[116px] 2xl:w-[140px] h-[116px] 2xl:h-[140px] rounded-[10px] object-cover bg-white shrink-0"
            />
          </div>
        </div>

        {/* Нижняя правовая строка */}
        <div className="mt-10 lg:mt-14 pt-5 border-t border-[#FFFFFF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] font-normal leading-none text-white-text">
          <p>© 2026 n-AIR. Твоя культура. Твоє повітря.</p>

          <Link
            href="/privacy-policy"
            className="hover:opacity-75 transition-opacity"
          >
            Політика конфіденційності
          </Link>

          <Link
            href="/public-offer"
            className="hover:opacity-75 transition-opacity"
          >
            Публічна оферта
          </Link>
        </div>
      </div>
    </footer>
  );
}