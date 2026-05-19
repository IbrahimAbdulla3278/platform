import { create } from 'zustand';

interface UIState {
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  isCartOpen: boolean;
  searchQuery: string;
  toggleSearch: () => void;
  toggleMobileMenu: () => void;
  toggleCart: () => void;
  setSearchQuery: (query: string) => void;
  closeAll: () => void;
}

export const useUIStore = create<UIState>()((set) => ({
  isSearchOpen: false,
  isMobileMenuOpen: false,
  isCartOpen: false,
  searchQuery: '',

  toggleSearch: () =>
    set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  setSearchQuery: (query) => set({ searchQuery: query }),
  closeAll: () =>
    set({
      isSearchOpen: false,
      isMobileMenuOpen: false,
      isCartOpen: false,
    }),
}));
