import { MergedPlayer } from "@game/player/merged/types";

export function isInfiniteModeCurrencyUnlocked(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  const { player } = mergedPlayer;
  const { layers } = player.infiniteMode;

  return index < layers.length;
}
