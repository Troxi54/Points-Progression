import { getDefaultCachedRepeatableUpgrade } from "@game/repeatableUpgrades/cachedData";
import { getDefaultInfiniteModeCachedCurrency } from "./currencies/cachedData";

export function getDefaultCachedInfiniteModeLayer() {
  return {
    currency: getDefaultInfiniteModeCachedCurrency(),
    repeatableUpgrade: getDefaultCachedRepeatableUpgrade(),
  };
}

export type CachedInfiniteModeLayer = ReturnType<
  typeof getDefaultCachedInfiniteModeLayer
>;
