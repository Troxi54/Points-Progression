import type { MergedPlayer } from "@game/player/merged/types";
import resetLayersConfig from "@game/resetLayers/config";
import { triggerAllInfiniteModeResetLayers } from "./trigger";
import { updateInfiniteModeCachedResetLayer } from "./update";

export function tickInfiniteModeResetLayerTriggers(
  mergedPlayer: MergedPlayer,
  deltaTime: number,
) {
  const {
    cachedPlayer: { infiniteMode },
  } = mergedPlayer;

  let accumulator = infiniteMode.resetsAccumulator;
  accumulator += deltaTime;

  const { maxResetsPerSecond } = resetLayersConfig;
  const minResetInterval = 1000 / maxResetsPerSecond;

  let resetsToApply = Math.floor(accumulator / minResetInterval);
  resetsToApply = Math.min(resetsToApply, maxResetsPerSecond);

  for (let i = 0; i < resetsToApply; i++) {
    triggerAllInfiniteModeResetLayers(mergedPlayer);
  }

  if (resetsToApply >= maxResetsPerSecond) {
    accumulator = 0;
  } else {
    accumulator -= resetsToApply * minResetInterval;
  }

  infiniteMode.resetsAccumulator = accumulator;
}

export function tickInfiniteModeResetLayerCache(mergedPlayer: MergedPlayer) {
  mergedPlayer.player.infiniteMode.layers.forEach((_, index) => {
    updateInfiniteModeCachedResetLayer(mergedPlayer, index);
  });
}
