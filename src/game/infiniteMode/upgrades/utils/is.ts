import type { PlayerLike } from "@game/player/types";
import { arrayLastIndex } from "@core/utils/array";
import { parsePlayerLike } from "@game/player/utils";
import { hasInfiniteModeUpgrade } from "./has";

export function shouldInfiniteModeUpgradeSpendCurrency(
  playerLike: PlayerLike,
  layerIndex: number,
) {
  const player = parsePlayerLike(playerLike);

  const infiniteMode = player.infiniteMode;
  if (!infiniteMode) return true;

  const { layers } = infiniteMode;

  for (let i = arrayLastIndex(layers); i > layerIndex; i--) {
    if (hasInfiniteModeUpgrade(player, i, 1)) {
      return false;
    }
  }

  return true;
}
