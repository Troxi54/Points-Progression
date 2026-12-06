import type { StoreApi } from "zustand";
import { storeComparer } from "@core/utils/store";
import { useStoreWithEqualityFn } from "zustand/traditional";

export const useStore = <T, U>(store: StoreApi<T>, selector: (store: T) => U) =>
  useStoreWithEqualityFn(store, selector, storeComparer);
