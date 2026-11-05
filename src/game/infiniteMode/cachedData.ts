import { getDefaultCachedCurrency } from "@game/currencies/cachedData";

export function getDefaultCachedInfiniteModeLayer() {
  return {
    currency: getDefaultCachedCurrency(),
  };
}

export type CachedInfiniteModeLayer = ReturnType<
  typeof getDefaultCachedInfiniteModeLayer
>;
