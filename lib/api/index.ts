import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { httpSource } from "./http";
import type { DataSource } from "./types";
import type { CreateOrderInput, ProductQuery } from "@/types";
import { mockDataSource } from "./mock";

// Вибір джерела даних: DATA_SOURCE=api у .env.local → реальний сервер
const source: DataSource =
  process.env.DATA_SOURCE === "api" ? httpSource : mockDataSource;

// Кожна функція кешується ("use cache"). Каталог однаковий для всіх
// покупців, тому сторінки можна збирати заздалегідь і віддавати миттєво.

async function getCategories() {
  "use cache";
  cacheLife("hours");
  return source.getCategories();
}

async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  return source.getCategoryBySlug(slug);
}

async function getProducts(query: ProductQuery = {}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products"); // мітка: після замовлення скинемо кеш товарів
  return source.getProducts(query);
}

async function getProductBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products"); // мітка: після замовлення скинемо кеш товарів
  return source.getProductBySlug(slug);
}

async function getProductsByIds(ids: string[]) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products"); // мітка: після замовлення скинемо кеш товарів
  return source.getProductsByIds(ids);
}

async function getSellerById(id: string) {
  "use cache";
  cacheLife("hours");
  return source.getSellerById(id);
}

// Пункти видачі змінюються рідко
async function getPickupPoints() {
  "use cache";
  cacheLife("hours");
  return source.getPickupPoints();
}

// Замовлення — приватні дані, які постійно змінюються. НЕ кешуємо.
async function createOrder(input: CreateOrderInput) {
  return source.createOrder(input);
}

async function getOrderById(id: string) {
  return source.getOrderById(id);
}

// У всьому проєкті імпортуємо тільки: import { api } from "@/lib/api"
export const api: DataSource = {
  getCategories,
  getCategoryBySlug,
  getProducts,
  getProductBySlug,
  getProductsByIds,
  getSellerById,
  getPickupPoints,
  createOrder,
  getOrderById,
};