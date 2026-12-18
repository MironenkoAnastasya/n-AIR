import { NextResponse, type NextRequest } from "next/server";
import { api } from "@/lib/api";

const MAX_IDS = 50;

// GET /api/cart/products?ids=p1,p2
// Кошик живе в браузері, а шар даних — тільки на сервері.
// Цей маршрут — місток: клієнт надсилає id, сервер повертає актуальні товари.
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("ids") ?? "";
  const ids = [...new Set(raw.split(",").map((s) => s.trim()).filter(Boolean))];

  if (ids.length > MAX_IDS) {
    return NextResponse.json({ error: "Забагато товарів" }, { status: 400 });
  }

  // Сортуємо, щоб однаковий набір id потрапляв в один запис кешу
  const products = await api.getProductsByIds(ids.sort());
  return NextResponse.json(products);
}

//API-маршрут (мостик): получает ID товаров из корзины и 
// возвращает с сервера их актуальные данные (цены, названия, фото и остатки)