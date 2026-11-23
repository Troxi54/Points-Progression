import type { MergedPlayer } from "@game/player/merged/types";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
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
