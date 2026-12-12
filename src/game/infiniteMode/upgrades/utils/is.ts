import type { PlayerLike } from "@game/player/types";
import type { InfiniteModeUpgradeId } from "../types";
import { arrayLastIndex } from "@core/utils/array";
import { parsePlayerLike } from "@game/player/utils";
import { createInfiniteModeUpgradeVariantIndex } from "./create";
import { hasInfiniteModePermanentUpgrade, hasInfiniteModeUpgrade } from "./has";

export function areInfiniteModeUpgradeIdsEqual(
  a: InfiniteModeUpgradeId | null,
  b: InfiniteModeUpgradeId | null,
): boolean {
  return a?.layer === b?.layer && a?.upgrade === b?.upgrade;
}

export function shouldInfiniteModeUpgradeSpendCurrency(
  playerLike: PlayerLike,
  layerIndex: number,
) {
  const player = parsePlayerLike(playerLike);

  const infiniteMode = player.infiniteMode;
  if (!infiniteMode) return true;

  const { layers } = infiniteMode;

  for (let i = arrayLastIndex(layers); i > layerIndex; i--) {
    if (hasInfiniteModeUpgrade(player, { layer: i, upgrade: 1 })) {
      return false;
    }
  }

  return true;
}

export function shouldInfiniteModeUpgradeBeKept(
  playerLike: PlayerLike,
  upgradeId: InfiniteModeUpgradeId,
): boolean {
  const player = parsePlayerLike(playerLike);
  const { layer, upgrade } = upgradeId;

  if (hasInfiniteModePermanentUpgrade(player, upgradeId)) return true;

  const nextLayer = layer + 1;

  if (layer === 0) {
    switch (upgrade) {
      case 1:
        return hasInfiniteModeUpgrade(player, { layer: nextLayer, upgrade: 2 });
      case 2:
        return hasInfiniteModeUpgrade(player, { layer: nextLayer, upgrade: 3 });
    }
  }

  const variantIndex = createInfiniteModeUpgradeVariantIndex(nextLayer);
  if (variantIndex === 0) {
    return hasInfiniteModeUpgrade(player, { layer: nextLayer, upgrade });
  }

  if (upgrade === 1 || upgrade === 2) {
    switch (variantIndex) {
      case 1:
        return hasInfiniteModeUpgrade(player, { layer: nextLayer, upgrade: 2 });
      case 2:
        return hasInfiniteModeUpgrade(player, { layer: nextLayer, upgrade: 1 });
    }
  }

  if (upgrade === 3 || upgrade === 4) {
    return hasInfiniteModeUpgrade(player, { layer: nextLayer, upgrade: 3 });
  }

  if (upgrade === 5 || upgrade === 6) {
    return hasInfiniteModeUpgrade(player, { layer: nextLayer, upgrade: 4 });
  }

  return false;
}

export function shouldAutomateInfiniteModeLayerUpgrades(
  playerLike: PlayerLike,
  sourceLayerIndex: number,
  targetLayerIndex: number,
): boolean {
  if (targetLayerIndex >= sourceLayerIndex) return false;

  const upgradeVariantIndex =
    createInfiniteModeUpgradeVariantIndex(sourceLayerIndex);

  const upgradeNeeded = [2, 1, 3][upgradeVariantIndex];

  return hasInfiniteModeUpgrade(playerLike, {
    layer: sourceLayerIndex,
    upgrade: upgradeNeeded,
  });
}

export function shouldAutoBuyInfiniteModeLayerUpgrades(
  playerLike: PlayerLike,
  layerIndex: number,
): boolean {
  const player = parsePlayerLike(playerLike);
  const { infiniteMode } = player;

  if (!infiniteMode) return false;

  const { layers } = infiniteMode;

  for (let i = Math.max(layerIndex + 1, 2); i < layers.length; i++) {
    if (shouldAutomateInfiniteModeLayerUpgrades(player, i, layerIndex))
      return true;
  }

  return false;
}
