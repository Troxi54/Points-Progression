import type { PlayerLike } from "@game/player/types";
import { hasInfiniteModeUpgrade } from "@game/infiniteMode/upgrades/utils/has";
import { parsePlayerLike } from "@game/player/utils";

export function shouldInfiniteModeRepeatableUpgradeSpendCurrency(
  playerLike: PlayerLike,
  layerIndex: number,
): boolean {
  const player = parsePlayerLike(playerLike);

  if (layerIndex === 0) {
    return !hasInfiniteModeUpgrade(player, { layer: layerIndex, upgrade: 1 });
  }

  return !hasInfiniteModeUpgrade(player, { layer: layerIndex, upgrade: 5 });
}

export function shouldAutoBuyInfiniteModeRepeatableUpgrade(
  playerLike: PlayerLike,
  layerIndex: number,
): boolean {
  const player = parsePlayerLike(playerLike);

  if (layerIndex === 0) {
    return hasInfiniteModeUpgrade(player, { layer: layerIndex, upgrade: 2 });
  }

  return hasInfiniteModeUpgrade(player, { layer: layerIndex, upgrade: 6 });
}
