import type { MergedPlayer } from "@game/player/merged/types";
import type { ResetLayerId } from "../ids";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { calculateResetsPerSecond } from "@core/utils/resets";
import { getResetLayerCachedPlayerData, getResetLayerPlayerData } from "./get";

export function calculateResetLayerResetsPerSecond(
  mergedPlayer: MergedPlayer,
  resetLayerId: ResetLayerId,
) {
  const currentData = getResetLayerPlayerData(mergedPlayer, resetLayerId);
  const currentCachedData = getResetLayerCachedPlayerData(
    mergedPlayer,
    resetLayerId,
  );

  const { startedDate } = currentData;
  const { lastResetDuration } = currentCachedData;

  const currentTime = getCurrentGameTime(mergedPlayer);

  return calculateResetsPerSecond(currentTime, startedDate, lastResetDuration);
}
