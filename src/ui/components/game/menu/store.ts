import type { MenuStore } from "./types";
import { create } from "zustand";

export const useMenuStore = create<MenuStore>((set, get) => ({
  stack: [],

  isOpen: (menu) => get().stack.includes(menu),
  isTop: (menu) => get().stack.at(-1) === menu,

  open: (menu) => {
    if (get().isOpen(menu)) return;

    set((state) => ({
      stack: [...state.stack, menu],
    }));
  },

  close: (menu) => {
    if (!get().isOpen(menu)) return;

    set((state) => ({
      stack: state.stack.filter((value) => value !== menu),
    }));
  },

  closeAll: () => set({ stack: [] }),

  closeAllExcept: (menu) => {
    set((state) => ({
      stack: state.stack.includes(menu) ? [menu] : [],
    }));
  },

  openExclusive: (menu) => set({ stack: [menu] }),

  infoMenuPage: "main",
  setInfoMenuPage: (page) => set({ infoMenuPage: page }),
}));

export const getMenu = () => useMenuStore.getState();
