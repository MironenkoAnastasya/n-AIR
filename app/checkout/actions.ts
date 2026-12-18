"use server";

import { updateTag } from "next/cache";
import { api } from "@/lib/api";
import {
  cartLinesSchema,
  checkoutValidationSchema,
  readCheckoutForm,
  toFieldErrors,
  type CheckoutState,
} from "@/lib/validation/checkout";

// Server Action: виконується на сервері Next.js, а викликається з форми в браузері.
// Усе, що прийшло з браузера, перевіряємо заново — браузеру не довіряємо.
export async function placeOrder(
  _prevState: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  // 1. Дані покупця, пункт видачі, спосіб оплати
  const parsed = checkoutValidationSchema.safeParse(readCheckoutForm(formData));
  if (!parsed.success) {
    return { status: "error", fieldErrors: toFieldErrors(parsed.error) };
  }
  const data = parsed.data;

  // 2. Рядки кошика (прийшли JSON-рядком у прихованому полі)
  let rawLines: unknown = null;
  try {
    rawLines = JSON.parse(String(formData.get("cart") ?? ""));
  } catch {
    // залишаємо null — схема нижче поверне помилку
  }
  const lines = cartLinesSchema.safeParse(rawLines);
  if (!lines.success) {
    return { status: "error", message: "Кошик порожній або пошкоджений. Оновіть сторінку." };
  }

  try {
    // 3. Пункт видачі має існувати (значення могли підробити в браузері)
    const points = await api.getPickupPoints();
    if (!points.some((p) => p.id === data.pickupPointId)) {
      return {
        status: "error",
        fieldErrors: { pickupPointId: ["Такого пункту видачі немає. Оберіть інший."] },
      };
    }

    // 4. Створюємо замовлення. Ціни й наявність перевіряє шар даних (зараз моки, потім бекенд).
    const result = await api.createOrder({
      customer: { name: data.name, phone: data.phone, email: data.email },
      pickupPointId: data.pickupPointId,
      paymentMethod: data.paymentMethod,
      lines: lines.data,
    });

    if (!result.ok) {
      return {
        status: "error",
        message: "Деяких товарів уже немає в потрібній кількості.",
        stockProblems: result.problems,
      };
    }

    // Залишки змінились — скидаємо кеш товарів, щоб каталог показував актуальні дані
    updateTag("products");
    return { status: "success", orderId: result.order.id };
  } catch (e) {
    console.error(e);
    return {
      status: "error",
      message: "Не вдалося оформити замовлення. Спробуйте ще раз за хвилину.",
    };
  }
}