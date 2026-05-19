import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types';
import * as cartService from '@/services/cart.service';

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  setItems: (items: CartItem[]) => void;
  addItem: (item: CartItem) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  calculateTotals: () => void;
  syncWithServer: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,

      setItems: (items) => {
        set({ items });
        get().calculateTotals();
      },

      addItem: async (item) => {
        try {
          await cartService.addToCart(item.productId, item.quantity);
          const { items } = get();
          const existingIndex = items.findIndex(
            (i) => i.productId === item.productId
          );
          if (existingIndex >= 0) {
            const updated = [...items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + item.quantity,
            };
            set({ items: updated });
          } else {
            set({ items: [...items, item] });
          }
          get().calculateTotals();
        } catch {
          const { items } = get();
          const existingIndex = items.findIndex(
            (i) => i.productId === item.productId
          );
          if (existingIndex >= 0) {
            const updated = [...items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + item.quantity,
            };
            set({ items: updated });
          } else {
            set({ items: [...items, item] });
          }
          get().calculateTotals();
        }
      },

      removeItem: async (productId) => {
        try {
          await cartService.removeFromCart(productId);
        } catch {
          // proceed with local removal
        }
        const items = get().items.filter(
          (item) => item.productId !== productId
        );
        set({ items });
        get().calculateTotals();
      },

      updateQuantity: async (productId, quantity) => {
        try {
          await cartService.updateCartItem(productId, quantity);
        } catch {
          // proceed with local update
        }
        const items = get().items.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        );
        set({ items });
        get().calculateTotals();
      },

      clearCart: async () => {
        try {
          await cartService.clearCart();
        } catch {
          // proceed with local clear
        }
        set({ items: [], totalItems: 0, totalPrice: 0 });
      },

      calculateTotals: () => {
        const { items } = get();
        const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
        const totalPrice = items.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        );
        set({ totalItems, totalPrice });
      },

      syncWithServer: async () => {
        try {
          const cart = await cartService.getCart();
          if (cart?.items) {
            set({ items: cart.items });
            get().calculateTotals();
          }
        } catch {
          // use local state
        }
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({
        items: state.items,
      }),
    }
  )
);
