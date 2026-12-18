import { Order, OrderItems, Product, StockProblem } from "@/types";
import { categories, pickupPoints, products as seedProducts, sellers } from "./data";
import { DataSource } from "./types";

// Функция для имитации задержки сети (сервер же не отвечает мгновенно)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Тип для временной базы данных в памяти
type MockDb = { products: Product[]; orders: Map<string, Order> };

// Используем globalThis, чтобы при перезагрузке страниц в режиме разработки (Hot Reload) 
// созданные заказы и измененные остатки товаров не стирались
const g = globalThis as unknown as { __mockDb?: MockDb };
const db = (g.__mockDb ??= {
  products: structuredClone(seedProducts),
  orders: new Map<string, Order>(),
});
const { products, orders } = db;

const groups = {
  subcultures: (p: Product) => (p.subcultureIds ? [p.subcultureIds] : []),
  types: (p: Product) => (p.categoryId ? [p.categoryId] : []),
  sizes: (p: Product) => p.sizes,
  colors: (p: Product) => p.colors,
  materials: (p: Product) => (p.materialIds ? [p.materialIds] : []),
  sellers: (p: Product) => [p.sellerId],
} as const;
type Group = keyof typeof groups;

// "Кʼюткор" і "К'юткор" — одне слово: прибираємо різницю в апострофах і регістрі
function normalize(text: string) {
  return text.toLowerCase().replace(/[’ʼ`]/g, "'").trim();
}





export const mockDataSource: DataSource = {
  // Получить все категории
  async getCategories() {
    await delay(200);
    return categories;
  },

  // Получить категорию по её слагу (URL)
  async getCategoryBySlug(slug: string) {
    await delay(200);
    return categories.find(category => category.slug === slug) || null;
  },

  // Получить список товаров с фильтрацией по категории и пагинацией (страницами)
  async getProducts(query = {}) {
    await delay(200);
    const { categorySlug, page = 1, limit = 10 } = query;
    let list = products;
    
    if (categorySlug) {
      const category = categories.find(cat => cat.slug === categorySlug);
      list = category ? list.filter(product => product.categoryId === category.id) : [];
    }
    
    const start = (page - 1) * limit;
    return {
      items: list.slice(start, start + limit),
      total: list.length,
      page,
      limit
    };
  },

  // Найти один товар по слагу
  async getProductBySlug(slug: string) {
    await delay(200);
    return products.find(product => product.slug === slug) || null;
  },

  // Найти продавца по ID
  async getSellerById(id: string) {
    await delay(200);
    return sellers.find(seller => seller.id === id) || null;
  },

  // Получить несколько товаров по массиву ID (нужно для отображения корзины)
  async getProductsByIds(ids: string[]) {
    await delay(200);
    return products.filter(product => ids.includes(product.id));
  },

  // Получить список доступных пунктов выдачи
  async getPickupPoints() {
    await delay(200);
    return pickupPoints;
  },

  // Создать заказ (проверяет наличие товаров на складе, списывает их и сохраняет заказ в памяти)
  async createOrder(input) {
    await delay(700);

    const items: OrderItems[] = [];
    const problems: StockProblem[] = [];

    // 1. Проверяем, хватает ли товаров на складе
    for (const line of input.lines) {
      const product = products.find((p) => p.id === line.productId);
      if (!product || product.stock < line.qty) {
        problems.push({
          productId: line.productId,
          title: product?.title ?? null,
          requested: line.qty,
          available: product?.stock ?? 0,
        });
        continue;
      }
      items.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        qty: line.qty,
      });
    }

    // Если какого-то товара нет в нужном количестве — возвращаем ошибку
    if (problems.length > 0) {
      return { ok: false, reason: "out_of_stock", problems };
    }

    // 2. Списываем купленные товары со склада
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId)!;
      product.stock -= item.qty;
    }

    const point = pickupPoints.find((p) => p.id === input.pickupPointId);
    if (!point) {
      throw new Error(`Пункт видачі з id=${input.pickupPointId} не знайдено`);
    }
    // 3. Создаем объект заказа и сохраняем его в памяти
    const order: Order = {
      id: crypto.randomUUID(),
      number: 1000 + orders.size + 1,
      createdAt: new Date().toISOString(),
      status: "awaiting_payment",
      customer: input.customer,
      pickup: {
        pointId: point.id,
        address: point.address,
      },
      paymentMethod: input.paymentMethod,
      items,
      totalPrice: items.reduce((sum, i) => sum + i.price * i.qty, 0),
    };
    orders.set(order.id, order);

    return { ok: true, order };
  },

  // Найти созданный заказ по его уникальному ID
  async getOrderById(id: string) {
    await delay(200);
    return orders.get(id) || null;
  },
};

//Это полноценный имитатор бэкенда для разработки. 
// Он умеет выдавать списки товаров, фильтровать их, 
// проверять остатки на складе при оформлении заказа и сохранять созданные заказы в оперативной памяти.