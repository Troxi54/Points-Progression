import type { MergedPlayer } from "@game/player/merged/types";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { isInfiniteModeCurrencyUnlocked } from "./is";

export function generateInfiniteModeCurrencies(
  mergedPlayer: MergedPlayer,
  deltaTime: number,
) {
  const { player, cachedPlayer } = mergedPlayer;
  const {
    infiniteMode: { layers },
  } = player;
  const { layers: cachedLayers } = cachedPlayer.infiniteMode;

  if (!isInInfiniteMode(player)) return;

  for (let i = layers.length - 1; i >= 0; i--) {
    if (!isInfiniteModeCurrencyUnlocked(mergedPlayer, i)) continue;

    const layer = layers[i];
    if (!layer) continue;

    const cachedLayer = cachedLayers[i];
    const { passiveGain } = cachedLayer.currency;

    if (passiveGain.equals(0)) continue;

    const previousValue = layer.currency;
    const newValue = previousValue.plus(passiveGain.multiply(deltaTime));

    layer.currency = newValue;
  }
}
