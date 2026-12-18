import { Category, CreateOrderResult, Order, Paginated, PickupPoint, Product, Seller } from "@/types";
import { DataSource } from "./types";


//Модуль для связи с реальным сервером: отправляет запросы на бэкенд и получает оттуда товары, категории, продавцов и оформляет заказы

// Читаємо адресу сервера з конфігураційного файлу (.env.local)
const API_URL = process.env.API_URL;

// Спеціальний клас для обробки помилок мережі (щоб бачити статус відповіді, наприклад 404 чи 500)
class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// Універсальна функція для GET-запитів. 
// revalidate — скільки секунд Next.js зберігає кеш відповіді, щоб не навантажувати сервер
async function apiGet<T>(path: string, revalidate = 60): Promise<T> {
  if (!API_URL) throw new Error("API_URL не задано в .env.local");

  const res = await fetch(`${API_URL}${path}`, { next: { revalidate } });
  if (!res.ok) throw new ApiError(res.status, `GET ${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

// Те саме, що apiGet, але якщо сервер повертає 404 (не знайдено), то замість помилки повертає null
async function apiGetOrNull<T>(path: string, revalidate?: number): Promise<T | null> {
  try {
    return await apiGet<T>(path, revalidate);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

// Готовий об'єкт з усіма методами для отримання та відправки даних на сервер
export const httpSource: DataSource = {
  // Отримати всі категорії (кешується на 1 годину — 3600 секунд)
  getCategories: () => apiGet<Category[]>("/categories", 3600),

  // Отримати конкретну категорію за її слюгом (URL)
  getCategoryBySlug: (slug) =>
    apiGetOrNull<Category>(`/categories/${encodeURIComponent(slug)}`, 3600),

  // Отримати список товарів з фільтрами (сторінки, ліміти, категорія)
  getProducts: (query = {}) => {
    const params = new URLSearchParams();
    if (query.categorySlug) params.set("category", query.categorySlug);
    params.set("page", String(query.page ?? 1));
    params.set("limit", String(query.limit ?? 12));
    return apiGet<Paginated<Product>>(`/products?${params}`);
  },

  // Отримати один товар за його слагом
  getProductBySlug: (slug) =>
    apiGetOrNull<Product>(`/products/${encodeURIComponent(slug)}`),

  // Отримати інформацію про продавця/крамницю за ID
  getSellerById: (id) =>
    apiGetOrNull<Seller>(`/sellers/${encodeURIComponent(id)}`),

  // Отримати список кількох товарів за їхніми ID (наприклад, для кошика)
  getProductsByIds: (ids) => {
    const params = new URLSearchParams();
    params.set("ids", ids.join(","));
    return apiGet<Product[]>(`/products?${params}`);
  },

  // Створити замовлення (метод POST, відправляємо дані на сервер)
  createOrder: async (input) => {
    if (!API_URL) throw new Error("API_URL не задано в .env.local");

    const res = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    // Якщо конфлікт (наприклад, товар розкупили), повертаємо результат конфлікту
    if (res.status === 409) return (await res.json()) as CreateOrderResult;
    if (!res.ok) throw new ApiError(res.status, `POST /orders → ${res.status}`);
    return { ok: true, order: (await res.json()) as Order };
  },

  // Отримати інформацію про створене замовлення за його ID
  getOrderById: (id) => apiGetOrNull<Order>(`/orders/${encodeURIComponent(id)}`),

  // Отримати список пунктів видачі/доставки
  getPickupPoints: () => apiGet<PickupPoint[]>(`/pickup-points`),
};


// Этот файл работает как мост между сайтом и сервером. Вместо того чтобы писать сложный код fetch в каждом компоненте, 
// разработчики просто вызывают готовые методы: api.getProducts(), api.getProductBySlug(), api.createOrder(), 
// а этот файл красиво упаковывает запросы, следит за ошибками и кешированием.
