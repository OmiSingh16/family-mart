'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CartItem, CartTotals } from '@/types/cart';
import type { Product } from '@/types/database';
import { CART_STORAGE_KEY, DEFAULT_DELIVERY_RULES } from './constants';

interface CartState {
  items: CartItem[];
  isOpen: boolean;

  addItem: (product: Product, quantity?: number) => void;
  addBundle: (products: Product[], bundleName: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  getItemQuantity: (productId: string) => number;
  getTotals: (rules?: Partial<typeof DEFAULT_DELIVERY_RULES>) => CartTotals;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.product_id === product.id
          );

          if (existing) {
            const newQty = Math.min(
              existing.quantity + quantity,
              product.stock_quantity
            );
            return {
              items: state.items.map((item) =>
                item.product_id === product.id
                  ? { ...item, quantity: newQty }
                  : item
              ),
            };
          }

          const newItem: CartItem = {
            product_id: product.id,
            name: product.name,
            slug: product.slug,
            unit: product.unit,
            image_url: product.image_url,
            selling_price: product.selling_price,
            mrp: product.mrp,
            quantity: Math.min(quantity, product.stock_quantity),
            stock_quantity: product.stock_quantity,
          };

          return { items: [...state.items, newItem] };
        });
      },

      // ⭐ NEW: Add bundle
      addBundle: (products, bundleName) => {
        set((state) => {
          const newItems = [...state.items];

          products.forEach((product) => {
            const existingIndex = newItems.findIndex(
              (item) => item.product_id === product.id
            );

            if (existingIndex >= 0) {
              newItems[existingIndex] = {
                ...newItems[existingIndex],
                quantity: Math.min(
                  newItems[existingIndex].quantity + 1,
                  product.stock_quantity
                ),
              };
            } else {
              newItems.push({
                product_id: product.id,
                name: product.name,
                slug: product.slug,
                unit: product.unit,
                image_url: product.image_url,
                selling_price: product.selling_price,
                mrp: product.mrp,
                quantity: 1,
                stock_quantity: product.stock_quantity,
              });
            }
          });

          return { items: newItems };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product_id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.product_id === productId
              ? {
                  ...item,
                  quantity: Math.min(quantity, item.stock_quantity),
                }
              : item
          ),
        }));
      },

      incrementQuantity: (productId) => {
        const item = get().items.find((i) => i.product_id === productId);
        if (item && item.quantity < item.stock_quantity) {
          get().updateQuantity(productId, item.quantity + 1);
        }
      },

      decrementQuantity: (productId) => {
        const item = get().items.find((i) => i.product_id === productId);
        if (item) {
          get().updateQuantity(productId, item.quantity - 1);
        }
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      getItemQuantity: (productId) => {
        const item = get().items.find((i) => i.product_id === productId);
        return item?.quantity ?? 0;
      },

      getTotals: (rules = {}) => {
        const items = get().items;
        const mergedRules = { ...DEFAULT_DELIVERY_RULES, ...rules };

        const subtotal = items.reduce(
          (sum, item) => sum + item.selling_price * item.quantity,
          0
        );
        const items_count = items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );

        const is_free_delivery =
          subtotal >= mergedRules.free_delivery_threshold;
        const delivery_charge =
          items.length === 0 || is_free_delivery
            ? 0
            : mergedRules.delivery_charge;

        return {
          subtotal,
          delivery_charge,
          total: subtotal + delivery_charge,
          items_count,
          is_free_delivery,
          amount_for_free_delivery: Math.max(
            0,
            mergedRules.free_delivery_threshold - subtotal
          ),
        };
      },
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() =>
        typeof window !== 'undefined'
          ? window.localStorage
          : {
              getItem: () => null,
              setItem: () => {},
              removeItem: () => {},
            }
      ),
      partialize: (state) => ({ items: state.items }),
    }
  )
);