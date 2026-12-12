import createDecimal from "@core/utils/decimal";
import { getDefaultCachedRepeatableUpgrade } from "@game/repeatableUpgrades/cachedData";
import { getDefaultCachedResetLayer } from "@game/resetLayers/cachedData";
import { getDefaultInfiniteModeCachedCurrency } from "./currencies/cachedData";

export function getDefaultCachedInfiniteModeLayer() {
  return {
    currency: getDefaultInfiniteModeCachedCurrency(),
    repeatableUpgrade: getDefaultCachedRepeatableUpgrade(),
    resetLayer: getDefaultCachedResetLayer(),
    bestRunEffect: createDecimal(1),
    bestRunShardEffect: createDecimal(0),
  };
}

export type CachedInfiniteModeLayer = ReturnType<
  typeof getDefaultCachedInfiniteModeLayer
>;
