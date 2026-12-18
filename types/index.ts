// Категорія товарів (наприклад, "Худі", "Кросівки")
export type Category = {
    id: string;
    name: string;
    slug: string;
    image: string;
}

// Продавець / крамниця, яка продає товар
export type Seller = {
    id: string;
    name: string;
    slug: string;
}

// Повна структура товару (ціна, залишок на складі, фото тощо)
export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  stock: number;          // Залишок на складі
  categoryId: string;     // Одяг / Взуття / Аксесуари
  productTypeId: string;  // id з productTypes
  sellerId: string;       // продавець = бренд
  sizes: string[];        // id з sizes
  colors: string[];       // id з colors
  subcultureIds: string[];
  materialIds: string[];
  createdAt: string;
};

export type CatalogSort = "popular" | "price_asc" | "price_desc" | "new" | "name_asc" | "name_desc"

export type FacetOption = {
  value: string;
  label: string;
  count: number;
  hex?: string; // лише для кольорів
};

export type CatalogFacets = {
  subcultures: FacetOption[];
  types: FacetOption[];
  sizes: FacetOption[];
  colors: FacetOption[];
  materials: FacetOption[];
  sellers: FacetOption[];
  price: { minPrice: number; maxPrice: number }; // межі для повзунка
};

export type CatalogResult = Paginated<Product> & { facets: CatalogFacets };

// Параметри для пошуку та фільтрації товарів
export type ProductQuery = {
    categorySlug?: string;
    page?: number;
    limit?: number;
}

// Структура для списків з пагинацією (сторінками)
export type Paginated<T> = {
    items: T[];
    total: number;
    page: number;
    limit: number;
}

// Один рядок у кошику (ID товару та його кількість)
export type CartLine = {
    productId: string;
    qty: number;
}

// Статуси замовлення
export type OrderStatus = 'awaiting_payment' | 'paid' | 'shipped' | 'completed' | 'cancelled';


export type CatalogFilters = {
  priceMinKop?: number;
  priceMaxKop?: number;
  subcultures: string[];
  types: string[];
  sizes: string[];
  colors: string[];
  materials: string[];
  sellers: string[];
};

export type CatalogQuery = CatalogFilters & {Search:string; CategoryId: string; SortBy: CatalogSort; Page: number; PageSize: number}
// Дані покупця
export type Customer = {
    name: string;
    email: string;
    phone: string;
}

// Способи оплати
export type PaymentMethod = 'card' | 'apple_pay' | 'google_pay';

// Товар усередині оформленого замовлення
export type OrderItems = {
    productId: string;
    title: string;
    price: number;
    qty: number;
}

// Спосіб доставки (самовивіз або Нова Пошта)

// Повна структура готового замовлення
export type Order = {
    id: string;
    number: number;
    createdAt: string;
    status: OrderStatus;
    customer: Customer;
    items: OrderItems[];
    totalPrice: number;
    pickup: Pickup;
    paymentMethod: PaymentMethod;
}

// Дані, які користувач відправляє при оформленні замовлення
export type CreateOrderInput = {
    customer: Customer;
    pickupPointId: string;
    paymentMethod: PaymentMethod;
    lines: CartLine[];
}

// Проблема із залишком товару на складі
export type StockProblem = {
    productId: string;
    title: string | null;
    requested: number;
    available: number;
}

// Результат оформлення замовлення (успіх або помилка, якщо товар розкупили)
export type CreateOrderResult = |{
    ok: true;
    order: Order;
} | {
    ok: false;
    problems: StockProblem[];
    reason: 'out_of_stock';
}

// Пункт самовивозу
export type PickupPoint = {
    id: string;
    city: string;
    address: string;
    schedule: string;
    imageUrl: string;
    mapUrl: string;
}
export type Pickup = {
    pointId: string;
    address: string;
}

