import type { MergedPlayer } from "@game/player/merged/types";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { objectAssign } from "@core/utils/object";
import { calculateResetsPerSecond } from "@core/utils/resets";
import {
  calculateInfiniteModeResetLayerBestRunEffect,
  calculateInfiniteModeResetLayerBestRunShardEffect,
} from "./calculate";

export function updateInfiniteModeCachedResetLayer(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  const { player, cachedPlayer } = mergedPlayer;

  const currentData = player.infiniteMode.layers[index].resetLayer;
  const currentCachedData = cachedPlayer.infiniteMode.layers[index].resetLayer;

  const { startedDate } = currentData;

  const currentTime = getCurrentGameTime(mergedPlayer);
  const duration = startedDate === null ? null : currentTime - startedDate;

  const resetsPerSecond = calculateResetsPerSecond(
    currentTime,
    duration,
    currentCachedData.lastResetDuration,
  );

  objectAssign(currentCachedData, {
    duration,
    resetsPerSecond,
  });
}

export function updateInfiniteModeResetLayerBestRunEffects(
  mergedPlayer: MergedPlayer,
) {
  mergedPlayer.player.infiniteMode.layers.forEach((layer, index) => {
    const cachedLayer = mergedPlayer.cachedPlayer.infiniteMode.layers[index];

    cachedLayer.bestRunEffect = calculateInfiniteModeResetLayerBestRunEffect(
      layer.bestRun,
      index,
    );
    cachedLayer.bestRunShardEffect =
      calculateInfiniteModeResetLayerBestRunShardEffect(layer.bestRun, index);
  });
}
