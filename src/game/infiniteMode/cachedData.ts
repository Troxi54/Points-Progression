import { getDefaultCachedRepeatableUpgrade } from "@game/repeatableUpgrades/cachedData";
import { getDefaultCachedResetLayer } from "@game/resetLayers/cachedData";
import { getDefaultInfiniteModeCachedCurrency } from "./currencies/cachedData";

export function getDefaultCachedInfiniteModeLayer() {
  return {
    currency: getDefaultInfiniteModeCachedCurrency(),
    repeatableUpgrade: getDefaultCachedRepeatableUpgrade(),
    resetLayer: getDefaultCachedResetLayer(),
  };
}

export type CachedInfiniteModeLayer = ReturnType<
  typeof getDefaultCachedInfiniteModeLayer
>;
