import type { MergedPlayer } from "@game/player/merged/types";
import { arrayLastIndex } from "@core/utils/array";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { canPerformInfiniteModeResetLayer } from "./get";
import { infiniteModeResetLayerResetFn } from "./reset";
import { infiniteModeResetLayerRewardFn } from "./reward";

function performInfiniteModeResetLayer(
  mergedPlayer: MergedPlayer,
  index: number,
  rewardCondition: boolean = true,
) {
  const { player, cachedPlayer } = mergedPlayer;

  const currentTime = getCurrentGameTime(mergedPlayer);

  const layers = player.infiniteMode.layers;
  const playerData = layers[index].resetLayer;

  const { startedDate } = playerData;

  //const sourceMergedPlayer = current(mergedPlayer);
  //const defaultMergedPlayer = getDefaultMergedPlayer();

  let resetDuration: number | null;
  if (startedDate != null) {
    resetDuration = currentTime - startedDate;
  } else if (index === 0) {
    const firstEnteredDate = player.infiniteMode.firstEnteredDate;

    resetDuration =
      firstEnteredDate == null ? null : currentTime - firstEnteredDate;
  } else {
    const previousLayerFirstResetData =
      layers[index - 1]?.resetLayer.firstResetDate;

    resetDuration =
      previousLayerFirstResetData == null
        ? null
        : currentTime - previousLayerFirstResetData;
  }

  for (let i = 0; i <= index; i++) {
    infiniteModeResetLayerResetFn(mergedPlayer, i, currentTime);
  }

  if (rewardCondition) {
    infiniteModeResetLayerRewardFn(mergedPlayer, index, resetDuration);
  }

  cachedPlayer.infiniteMode.layers[index].resetLayer.lastResetDuration =
    resetDuration;
}

export function triggerInfiniteModeResetLayer(
  mergedPlayer: MergedPlayer,
  index: number,
  forceReset: boolean = true,
): true | undefined {
  const can = canPerformInfiniteModeResetLayer(mergedPlayer, index);
  if (!can && !forceReset) return;

  performInfiniteModeResetLayer(mergedPlayer, index, can);

  return true;
}

export function triggerAllInfiniteModeResetLayers(mergedPlayer: MergedPlayer) {
  const { player } = mergedPlayer;
  const { layers } = player.infiniteMode;

  for (let i = arrayLastIndex(layers); i >= 0; i--) {
    const layer = layers[i].resetLayer;
    const { autoEnabled } = layer;

    if (!autoEnabled) continue;

    const triggered = triggerInfiniteModeResetLayer(mergedPlayer, i, false);
    if (triggered) break;
  }
}
