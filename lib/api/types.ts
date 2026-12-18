import { Category, Paginated, Product, ProductQuery, Seller, PickupPoint, CreateOrderResult, CreateOrderInput, Order } from "@/types";

export interface DataSource {
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  getProducts(query?: ProductQuery): Promise<Paginated<Product>>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getSellerById(id: string): Promise<Seller | null>;
  getProductsByIds(ids: string[]): Promise<Product[]>;

  getPickupPoints(): Promise<PickupPoint[]>;
  createOrder(input: CreateOrderInput): Promise<CreateOrderResult>;
  getOrderById(id: string): Promise<Order | null>;
}





//Это гарантия порядка. Если ты решишь написать новый источник данных 
// (например, подключить другую базу данных или Firebase вместо текущего бэкенда), 
// TypeScript заставит тебя реализовать все методы из этого списка. 
// Если ты забудешь добавить какой-то метод, код просто не скомпилируется.