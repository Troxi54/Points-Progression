import type { MergedPlayer } from "@game/player/merged/types";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { objectAssign } from "@core/utils/object";
import { calculateResetsPerSecond } from "@core/utils/resets";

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
