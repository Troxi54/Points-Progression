import type { MergedPlayer } from "@game/player/merged/types";
import { arrayLastIndex } from "@core/utils/array";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import resetLayersConfig from "@game/resetLayers/config";
import { calculateInfiniteModeResetLayerGoal } from "./calculate";

export function getInfiniteModeHighestResetDuration(
  mergedPlayer: MergedPlayer,
): number {
  const { player, cachedPlayer } = mergedPlayer;

  let result: number | null = null;

  const container = cachedPlayer.infiniteMode.layers;

  for (let i = arrayLastIndex(container); i >= 0; i--) {
    const layer = container[i];
    const duration = layer.resetLayer.duration;

    if (duration != null) {
      result = duration;
      break;
    }
  }

  result ??= getCurrentGameTime() - (player.infiniteMode.firstEnteredDate ?? 0);

  return result;
}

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
