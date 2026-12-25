import type { MenuStore } from "./types";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export const useMenuStore = create<MenuStore>()(
  immer((set, get) => ({
    stack: [],

    isOpen: (menu) => get().stack.includes(menu),
    isTop: (menu) => get().stack.at(-1) === menu,

    open: (menu) => {
      if (get().isOpen(menu)) return;

      set((state) => {
        state.stack.push(menu);
      });
    },

    close: (menu) => {
      if (!get().isOpen(menu)) return;

      set((state) => {
        state.stack = state.stack.filter((value) => value !== menu);
      });
    },

    closeAll: () =>
      set((state) => {
        state.stack = [];
      }),

    closeAllExcept: (menu) =>
      set((state) => {
        state.stack = state.stack.includes(menu) ? [menu] : [];
      }),

    openExclusive: (menu) =>
      set((state) => {
        state.stack = [menu];
      }),

    infoMenuPage: "main",
    setInfoMenuPage: (page) =>
      set((state) => {
        state.infoMenuPage = page;
      }),

    pinnedCurrencyVisibility: {},

    setPinnedCurrencyVisibility: (id, visibility) =>
      set((state) => {
        if (visibility === undefined) {
          delete state.pinnedCurrencyVisibility[id];
        } else {
          state.pinnedCurrencyVisibility[id] = visibility;
        }
      }),
  })),
);

export const getMenu = () => useMenuStore.getState();
