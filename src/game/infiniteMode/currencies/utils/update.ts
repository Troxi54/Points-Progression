import type { MergedPlayer } from "@game/player/merged/types";
import createDecimal from "@core/utils/decimal";
import { objectAssign } from "@core/utils/object";
import {
  calculateInfiniteModeCurrencyEffect,
  calculateInfiniteModeCurrencyGain,
} from "./calculate";
import { isInfiniteModeCurrencyUnlocked } from "./is";

export function updateInfiniteModeCurrencyEffects(mergedPlayer: MergedPlayer) {
  const { player, cachedPlayer } = mergedPlayer;
  const { layers } = player.infiniteMode;

  const {
    infiniteMode: { layers: cachedLayers },
  } = cachedPlayer;

  for (let i = layers.length - 1; i >= 0; i--) {
    const layer = layers[i];
    if (!layer) continue;

    const value = layer.currency || createDecimal(0);
    const newEffect = isInfiniteModeCurrencyUnlocked(mergedPlayer, i)
      ? calculateInfiniteModeCurrencyEffect(i, value)
      : createDecimal(1);

    cachedLayers[i].currency.effect = newEffect;
  }
}

export function updateInfiniteModeCurrencyGains(mergedPlayer: MergedPlayer) {
  const { player, cachedPlayer } = mergedPlayer;
  const { layers } = player.infiniteMode;

  const {
    infiniteMode: { layers: cachedLayers },
  } = cachedPlayer;

  for (let i = layers.length - 1; i >= 0; i--) {
    const newGain = isInfiniteModeCurrencyUnlocked(mergedPlayer, i)
      ? calculateInfiniteModeCurrencyGain(mergedPlayer, i)
      : createDecimal(0);

    objectAssign(cachedLayers[i].currency, {
      gain: newGain,
      passiveGain: newGain,
    });
  }
}
