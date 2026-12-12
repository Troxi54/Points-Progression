import type { MergedPlayer } from "@game/player/merged/types";
import { hasInfiniteModeUpgrade } from "@game/infiniteMode/upgrades/utils/has";

export function isInfiniteModeCurrencyUnlocked(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  const { player } = mergedPlayer;
  const { layers } = player.infiniteMode;

  if (index > layers.length) return false;

  if (index === 0) return true;

  return hasInfiniteModeUpgrade(player, { layer: index, upgrade: 4 });
}
