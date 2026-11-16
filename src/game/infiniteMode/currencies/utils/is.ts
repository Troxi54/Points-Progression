import type { MergedPlayer } from "@game/player/merged/types";

export function isInfiniteModeCurrencyUnlocked(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  const { player } = mergedPlayer;
  const { layers } = player.infiniteMode;

  if (index > layers.length) return false;

  if (index === 0) return true;

  return false;
}
