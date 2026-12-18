import { CartLine } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_QTY = 99; // Максимальная кількість одного товару

type CartState = {
    lines: CartLine[]; // Список товарів у кошику (ID товару + кількість)
    add: (productId: string, qty?: number) => void; // Додати товар
    setQty: (productId: string, qty: number) => void; // Змінити кількість
    remove: (productId: string) => void; // Видалити товар
    clear: () => void; // Повністю очистити кошик
}

const checkqty = (qty: number) => Math.max(1, Math.min(qty, MAX_QTY)); // Перевірка кількості товару

// Створюємо саме сховище з автоматичним збереженням (persist)
export const useCartStore = create<CartState>() (
    persist(
        (set) => ({
            lines: [],
            
            // Додавання товару (якщо вже є — збільшує кількість, але не більше MAX_QTY)
            add: (productId, qty = 1) => {
            set((state) => {
                const add = checkqty(qty);
                if (add <= 0) return state; // Не додаємо нуль або від'ємну кількість
                const exists = state.lines.some((line) => line.productId === productId);
            

                return {
                lines: exists
                    ? state.lines.map((line) =>
                        line.productId === productId
                        ? { ...line, qty: checkqty(line.qty + add) }
                        : line,
                    )
                    : [...state.lines, { productId, qty: add }],
                };
            });
            },

            // Оновлення кількості конкретного товару
            setQty: (productId, qty) => {
                const checkedQty = checkqty(qty);
                set((state) => ({
                    lines: state.lines.map(line => line.productId === productId ? {...line, qty: checkedQty} : line)
                }))
            },

            // Видалення товару за ID
            remove: (productId) => {
                set((state) => ({
                    lines: state.lines.filter(line => line.productId !== productId)
                }))
            },

            // Очищення кошика
            clear: () => {
                set({lines: []})
            }
        }),
        {
            name: "cart-storage", // Назва ключа в localStorage браузера
            partialize: (state) => ({lines: state.lines}), // Зберігаємо тільки товари
            skipHydration: true // Пропускаємо авто-завантаження (для цього використовується окремий хук CartHydrator)
        }
    )
)

// Допоміжна функція для швидкого підрахунку загальної кількості товарів у кошику
export const selectCartCount = (state: CartState) => state.lines.reduce((sum, line) => sum + line.qty, 0);


//Это «мозг» корзины. Он хранит список добавленных товаров и предоставляет функции, 
// чтобы этот список менять, а также автоматически сохраняет всё в память браузера