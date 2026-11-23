import type { PlayerLike } from "@game/player/types";
import { hasNexusLevel } from "@game/features/nexus/utils/has";
import { parsePlayerLike } from "@game/player/utils";
import { infiniteModeEverPerformed } from "../resetLayers/utils/get";

export function isInInfiniteMode(playerLike: PlayerLike): boolean {
  const player = parsePlayerLike(playerLike);

  return player.infiniteMode?.entered ?? false;
}

export function isInfiniteModeUnlocked(playerLike: PlayerLike): boolean {
  const player = parsePlayerLike(playerLike);

  return hasNexusLevel(player, 1);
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

  return false;
}
