import { StockProblem } from "@/types";
import {z} from "zod";
export const PaymentMethod = ['card', 'google_pay', 'apple_pay'] as const;
export type PaymentMethodValue = (typeof PaymentMethod)[number];
export const checkoutValidationSchema = z.object({
    name: z.string().trim().min(2, "Вкажіть ім'я та прізвище").max(100, "Ім'я та прізвище не повинні перевищувати 100 символів"),
    phone: z.string().trim().regex(/^\+380\d{9}$/, "Вкажіть коректний номер телефону у форматі +380XXXXXXXXX"),
    email: z.string().trim().toLowerCase().pipe(z.email("Вкажіть коректний email")),
    pickupPointId: z.string().trim().min(1, "Обріть пункт видачі"),
    paymentMethod: z.enum(PaymentMethod, "Оберіть спосіб оплати")
})

export const cartLinesSchema = z.array(z.object({
    productId: z.string().trim().min(1).max(50),
    qty: z.number().int().min(1).max(99)
})).min(1, "Кошик  порожній").max(50, "Занадто багато товарів у кошику")
.refine((lines) => new Set(lines.map(line => line.productId)).size === lines.length, "Кожен товар у кошику повинен бути унікальним");

export type CheckoutField = keyof z.input<typeof checkoutValidationSchema>;
export type CheckoutValues = Record<CheckoutField, string>;
export type CheckoutFieldErrors = Partial<Record<CheckoutField, string[]>>;

const FIELDS: CheckoutField[] = ["name", "phone", "email", "pickupPointId", "paymentMethod"];

// FormData → звичайний об'єкт із рядками. Відсутні поля стають "".
export function readCheckoutForm(formData: FormData): CheckoutValues {
  const values = {} as CheckoutValues;
  for (const field of FIELDS) {
    const value = formData.get(field);
    values[field] = typeof value === "string" ? value : "";
  }
  return values;
}

// Помилки Zod → { name: ["..."], phone: ["..."] }
export function toFieldErrors(error: z.ZodError): CheckoutFieldErrors {
  return z.flattenError(error).fieldErrors as CheckoutFieldErrors;
}

// Що Server Action повертає у форму
export type CheckoutState =
  | { status: "idle" }
  | {
      status: "error";
      message?: string;
      fieldErrors?: CheckoutFieldErrors;
      stockProblems?: StockProblem[];
    }
  | { status: "success"; orderId: string };