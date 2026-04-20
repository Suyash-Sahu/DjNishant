import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LicenseType = 'basic' | 'premium' | 'exclusive';

export interface CartItem {
  id: string;
  trackId: string;
  title: string;
  artist: string;
  coverArt: string;
  licenseType: LicenseType;
  price: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  
  // Actions
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  
  // Computed
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item: CartItem) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (i) => i.trackId === item.trackId && i.licenseType === item.licenseType
          );

          if (existingItemIndex !== -1) {
            // Item already in cart
            return state;
          }

          return { items: [...state.items, item] };
        });
      },

      removeItem: (itemId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId),
        }));
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        // For this MVP, quantity is always 1 per license type
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      openCart: () => {
        set({ isOpen: true });
      },

      closeCart: () => {
        set({ isOpen: false });
      },

      total: () => {
        return get().items.reduce((sum, item) => sum + item.price, 0);
      },

      itemCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
