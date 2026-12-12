import type { MergedPlayer } from "@game/player/merged/types";
import type { PlayerLike } from "@game/player/types";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import { createInfiniteModeUpgradeVariantIndex } from "@game/infiniteMode/upgrades/utils/create";
import { hasInfiniteModeUpgrade } from "@game/infiniteMode/upgrades/utils/has";
import resetLayersConfig from "@game/resetLayers/config";
import { calculateInfiniteModeResetLayerGoal } from "./calculate";

export function canPerformInfiniteModeResetLayer(
  mergedPlayer: MergedPlayer,
  index: number,
): boolean {
  const { player } = mergedPlayer;

  const currencyValue = getInfiniteModeMainCurrency(player);
  const goal = calculateInfiniteModeResetLayerGoal(index);

  if (!currencyValue || currencyValue.lessThan(goal)) return false;

  return true;
}

export function shouldInfiniteModeResetLayerProgressBarLock(
  mergedPlayer: MergedPlayer,
  index: number,
): boolean {
  const { player, cachedPlayer } = mergedPlayer;
  if (!player.stableProgressBars) return false;

  const container = cachedPlayer.infiniteMode.layers;

  for (let i = index; i < container.length; i++) {
    const data = container[i];

    const { resetsPerSecond } = data.resetLayer;

    if (resetsPerSecond >= resetLayersConfig.progressBarsStartLockingAt) {
      return true;
    }
  }

  return false;
}

export function shouldInfiniteModeMaintainResetLayerBestRunTime(
  playerLike: PlayerLike,
  layerIndex: number,
): boolean {
  const nextLayer = layerIndex + 1;

  const upgradeVariantIndex = createInfiniteModeUpgradeVariantIndex(nextLayer);

  const upgradeNeeded = [4, 3, 2][upgradeVariantIndex];

  return hasInfiniteModeUpgrade(playerLike, {
    layer: nextLayer,
    upgrade: upgradeNeeded,
  });
}

export function shouldInfiniteModeDisableResetLayerAuto(
  playerLike: PlayerLike,
  layerIndex: number,
) {
  return shouldInfiniteModeMaintainResetLayerBestRunTime(
    playerLike,
    layerIndex,
  );
}
