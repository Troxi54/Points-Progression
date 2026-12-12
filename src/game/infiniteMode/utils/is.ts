import type { PlayerLike } from "@game/player/types";
import { parsePlayerLike } from "@game/player/utils";
import { hasUpgradeById } from "@game/upgrades/utils/has";
import { infiniteModeEverPerformed } from "../resetLayers/utils/get";
import { hasInfiniteModeUpgrade } from "../upgrades/utils/has";

export function isInInfiniteMode(playerLike: PlayerLike): boolean {
  const player = parsePlayerLike(playerLike);

  return player.infiniteMode?.entered ?? false;
}

export function isInfiniteModeUnlocked(playerLike: PlayerLike): boolean {
  const player = parsePlayerLike(playerLike);

  return hasUpgradeById(player, "nullith_8");
}

export function everEnteredInfiniteMode(playerLike: PlayerLike): boolean {
  const player = parsePlayerLike(playerLike);

  return player.infiniteMode?.firstEnteredDate != null;
}

export function canUnlockInfiniteModeLayer(
  playerLike: PlayerLike,
  layer: number,
): boolean {
  const player = parsePlayerLike(playerLike);

  if (layer === 0) return true;
  if (layer === 1) {
    return infiniteModeEverPerformed(player, 0);
  }

  return hasInfiniteModeUpgrade(player, { layer: layer - 1, upgrade: 4 });
}
