import type { PlayerLike } from "@game/player/types";
import { arrayLastIndex } from "@core/utils/array";
import { parsePlayerLike } from "@game/player/utils";
import { createInfiniteModeUpgradeVariantIndex } from "./create";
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

export function shouldInfiniteModeUpgradeBeKept(
  playerLike: PlayerLike,
  layerIndex: number,
  upgradeNumber: number,
): boolean {
  const player = parsePlayerLike(playerLike);

  const nextLayer = layerIndex + 1;

  if (layerIndex === 0) {
    switch (upgradeNumber) {
      case 1:
        return hasInfiniteModeUpgrade(player, nextLayer, 2);
      case 2:
        return hasInfiniteModeUpgrade(player, nextLayer, 3);
    }
  }

  const variantIndex = createInfiniteModeUpgradeVariantIndex(nextLayer);
  if (variantIndex === 0) {
    return hasInfiniteModeUpgrade(player, nextLayer, upgradeNumber);
  }

  if (upgradeNumber === 1 || upgradeNumber === 2) {
    switch (variantIndex) {
      case 1:
        return hasInfiniteModeUpgrade(player, nextLayer, 2);
      case 2:
        return hasInfiniteModeUpgrade(player, nextLayer, 1);
    }
  }

  if (upgradeNumber === 3 || upgradeNumber === 4) {
    return hasInfiniteModeUpgrade(player, nextLayer, 3);
  }

  if (upgradeNumber === 5 || upgradeNumber === 6) {
    return hasInfiniteModeUpgrade(player, nextLayer, 4);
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

  const upgradeNumberNeeded = [2, 1, 3][upgradeVariantIndex];

  return hasInfiniteModeUpgrade(
    playerLike,
    sourceLayerIndex,
    upgradeNumberNeeded,
  );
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
