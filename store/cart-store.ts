import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, FoodItem } from "@/types";

// ─── Store Interface ────────────────────────────────────────────

interface CartState {
  items: CartItem[];
  restaurantId: string | null;

  // Actions
  addItem: (food: FoodItem, quantity?: number, note?: string) => void;
  removeItem: (foodId: string) => void;
  increaseQuantity: (foodId: string) => void;
  decreaseQuantity: (foodId: string) => void;
  updateNote: (foodId: string, note: string) => void;
  setRestaurantId: (restaurantId: string) => void;
  clearCart: () => void;

  // Computed (as getters via selectors)
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// ─── Store Implementation ───────────────────────────────────────

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,

      addItem: (food: FoodItem, quantity = 1, note = "") => {
        const { items } = get();
        const existingIndex = items.findIndex(
          (item) => item.food.id === food.id
        );

        if (existingIndex > -1) {
          // Item already in cart — increase quantity
          const updatedItems = [...items];
          updatedItems[existingIndex] = {
            ...updatedItems[existingIndex],
            quantity: updatedItems[existingIndex].quantity + quantity,
          };
          set({ items: updatedItems });
        } else {
          // New item
          set({ items: [...items, { food, quantity, note }] });
        }
      },

      removeItem: (foodId: string) => {
        set({ items: get().items.filter((item) => item.food.id !== foodId) });
      },

      increaseQuantity: (foodId: string) => {
        const { items } = get();
        set({
          items: items.map((item) =>
            item.food.id === foodId
              ? { ...item, quantity: Math.min(item.quantity + 1, 20) }
              : item
          ),
        });
      },

      decreaseQuantity: (foodId: string) => {
        const { items } = get();
        const item = items.find((i) => i.food.id === foodId);

        if (item && item.quantity <= 1) {
          // Remove item if quantity reaches 0
          set({ items: items.filter((i) => i.food.id !== foodId) });
        } else {
          set({
            items: items.map((i) =>
              i.food.id === foodId ? { ...i, quantity: i.quantity - 1 } : i
            ),
          });
        }
      },

      updateNote: (foodId: string, note: string) => {
        set({
          items: get().items.map((item) =>
            item.food.id === foodId ? { ...item, note } : item
          ),
        });
      },

      setRestaurantId: (restaurantId: string) => {
        const currentRestaurantId = get().restaurantId;
        if (currentRestaurantId && currentRestaurantId !== restaurantId) {
          // Different restaurant — clear old cart
          set({ items: [], restaurantId });
        } else {
          set({ restaurantId });
        }
      },

      clearCart: () => {
        set({ items: [], restaurantId: null });
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (sum, item) => sum + item.food.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "menuo-cart",
    }
  )
);
