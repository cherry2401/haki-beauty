import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "@/components/product/ProductCard";

/* ================================
   WISHLIST STORE TYPES
   ================================ */

interface WishlistState {
    items: Product[];

    // Actions
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    toggleItem: (product: Product) => boolean; // Returns new state (true = added, false = removed)
    isInWishlist: (productId: string) => boolean;
    clearWishlist: () => void;

    // Getters
    getTotalItems: () => number;
}

/* ================================
   WISHLIST STORE
   ================================ */

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product: Product) => {
                const { items } = get();
                const exists = items.some((item) => item.id === product.id);

                if (!exists) {
                    set({ items: [...items, product] });
                }
            },

            removeItem: (productId: string) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== productId),
                }));
            },

            toggleItem: (product: Product) => {
                const { items, addItem, removeItem } = get();
                const exists = items.some((item) => item.id === product.id);

                if (exists) {
                    removeItem(product.id);
                    return false;
                } else {
                    addItem(product);
                    return true;
                }
            },

            isInWishlist: (productId: string) => {
                return get().items.some((item) => item.id === productId);
            },

            clearWishlist: () => {
                set({ items: [] });
            },

            getTotalItems: () => {
                return get().items.length;
            },
        }),
        {
            name: "haki-wishlist",
            storage: createJSONStorage(() => localStorage),
        }
    )
);
