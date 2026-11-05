import type { PartialCachedPlayer } from "@game/player/cached/types";
import type { MergedPlayer } from "@game/player/merged/types";
import { copyArray } from "@core/utils/array";
import createDecimal from "@core/utils/decimal";
import {
  calculateInfiniteModeCurrencyEffect,
  calculateInfiniteModeCurrencyGain,
} from "./calculate";
import { isInfiniteModeCurrencyUnlocked } from "./is";

export function updateInfiniteModeCurrencyEffects(
  mergedPlayer: MergedPlayer,
): PartialCachedPlayer {
  const { player, cachedPlayer } = mergedPlayer;
  const { layers } = player.infiniteMode;

  const { infiniteMode } = cachedPlayer;
  const { layers: cachedLayers } = infiniteMode;

  const result = {
    infiniteMode: {
      ...infiniteMode,
      layers: copyArray(cachedLayers),
    },
  } satisfies PartialCachedPlayer;

  for (let i = layers.length - 1; i >= 0; i--) {
    const layer = layers[i];
    if (!layer) continue;

    const value = layer.currency || createDecimal(0);
    const newEffect = isInfiniteModeCurrencyUnlocked(mergedPlayer, i)
      ? calculateInfiniteModeCurrencyEffect(i, value)
      : createDecimal(1);

    result.infiniteMode.layers[i].currency = {
      ...result.infiniteMode.layers[i].currency,
      effect: newEffect,
    };
  }

  return result;
}

export function updateInfiniteModeCurrencyGains(
  mergedPlayer: MergedPlayer,
): PartialCachedPlayer {
  const { player, cachedPlayer } = mergedPlayer;
  const { infiniteMode } = cachedPlayer;
  const { layers } = infiniteMode;

  const result = {
    infiniteMode: {
      ...infiniteMode,
      layers: copyArray(layers),
    },
  } satisfies PartialCachedPlayer;

  for (let i = player.infiniteMode.layers.length - 1; i >= 0; i--) {
    const newGain = isInfiniteModeCurrencyUnlocked(mergedPlayer, i)
      ? calculateInfiniteModeCurrencyGain()
      : createDecimal(1);

    result.infiniteMode.layers[i].currency = {
      ...result.infiniteMode.layers[i]?.currency,
      gain: newGain,
      passiveGain: newGain,
    };
  }

  return result;
}
