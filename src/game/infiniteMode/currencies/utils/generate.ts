import { MergedPlayer } from "@game/player/merged/types";
import { isInfiniteModeCurrencyUnlocked } from "./is";
import { PartialPlayer } from "@game/player/types";
import { copyArray } from "@core/utils/array";

export function generateInfiniteModeCurrencies(
  mergedPlayer: MergedPlayer,
  deltaTime: number,
): PartialPlayer {
  const { player, cachedPlayer } = mergedPlayer;
  const { infiniteMode } = player;
  const { layers } = infiniteMode;
  const { layers: cachedLayers } = cachedPlayer.infiniteMode;

  console.log("y");

  const result = {
    infiniteMode: {
      ...infiniteMode,
      layers: copyArray(layers),
    },
  } satisfies PartialPlayer;

  for (let i = layers.length - 1; i >= 0; i--) {
    if (!isInfiniteModeCurrencyUnlocked(mergedPlayer, i)) continue;

    const layer = layers[i];
    if (!layer) continue;

    const cachedLayer = cachedLayers[i];
    const { passiveGain } = cachedLayer.currency;

    if (passiveGain.equals(0)) continue;

    const previousValue = layer.currency;
    console.log(previousValue, layer);
    const newValue = previousValue.plus(passiveGain.multiply(deltaTime));

    result.infiniteMode.layers[i] = {
      ...result.infiniteMode.layers[i],
      currency: newValue,
    };
  }

  return result;
}
