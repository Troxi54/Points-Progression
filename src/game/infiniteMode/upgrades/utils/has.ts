import type { PlayerLike } from "@game/player/types";
import { parsePlayerLike } from "@game/player/utils";

export function hasInfiniteModeUpgrade(
  playerLike: PlayerLike,
  layerIndex: number,
  upgradeNumber: number,
): boolean {
  const player = parsePlayerLike(playerLike);

  return (
    player.infiniteMode?.layers[layerIndex]?.upgrades[upgradeNumber - 1] ??
    false
  );
}

export function hasInfiniteModePreviousUpgrade(
  playerLike: PlayerLike,
  layerIndex: number,
  upgradeNumber: number,
): boolean {
  if (upgradeNumber <= 1) return true;

  return hasInfiniteModeUpgrade(playerLike, layerIndex, upgradeNumber - 1);
}
