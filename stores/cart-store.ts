import { CartLine } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_QTY = 99;

type CartState = {
    lines: CartLine[];
    add: (productId: string, qty?: number) => void;
    setQty: (productId: string, qty: number) => void;
    remove: (productId: string) => void;
    clear: () => void;
}
export const useCartStore = create<CartState>() (
    persist(
        (set) => ({
            lines: [],
            add: (productId, qty = 1) => {
                set((state) => ({
                    lines: state.lines.map(line => line.productId === productId ? {...line, qty: Math.min(line.qty + qty, MAX_QTY)} : line)
                }))
            },
            setQty: (productId, qty) => {
                set((state) => ({
                    lines: state.lines.map(line => line.productId === productId ? {...line, qty: Math.min(qty, MAX_QTY)} : line)
                }))
            },
            remove: (productId) => {
                set((state) => ({
                    lines: state.lines.filter(line => line.productId !== productId)
                }))
            },
            clear: () => {
                set({lines: []})
            }
        }),
        {
            name: "cart-storage",
            partialize: (state) => ({lines: state.lines}),
            skipHydration: true
        }
    )
)
export const selectCartCount = (state: CartState) => state.lines.reduce((sum, line) => sum + line.qty, 0);
