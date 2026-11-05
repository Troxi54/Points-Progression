import { getDefaultInfiniteModeCachedCurrency } from "./currencies/cachedData";

export function getDefaultCachedInfiniteModeLayer() {
  return {
    currency: getDefaultInfiniteModeCachedCurrency(),
  };
}

export type CachedInfiniteModeLayer = ReturnType<
  typeof getDefaultCachedInfiniteModeLayer
>;
