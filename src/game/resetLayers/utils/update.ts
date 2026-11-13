import type { MergedPlayer } from "@game/player/merged/types";
import type { ResetLayerId } from "../ids";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { objectAssign } from "@core/utils/object";
import { calculateResetLayerResetsPerSecond } from "./calculate";
import { getResetLayerConfig, getResetLayerPlayerData } from "./get";
import { setResetLayerPlayerData } from "./set";

export function updateOfflineResetLayer(
  mergedPlayer: MergedPlayer,
  resetLayerId: ResetLayerId,
) {
  if (!getResetLayerConfig(resetLayerId).usesResetsCurrency) return;

  const { cachedPlayer } = mergedPlayer;

  const actualResetsPerSecond = calculateResetLayerResetsPerSecond(
    mergedPlayer,
    resetLayerId,
  );

  const offlineResetsPerSecond = actualResetsPerSecond * cachedPlayer.timeSpeed;

  setResetLayerPlayerData(mergedPlayer, resetLayerId, {
    offlineResetsPerSecond,
  });
}

export function updateCachedResetLayer(
  mergedPlayer: MergedPlayer,
  resetLayerId: ResetLayerId,
) {
  const { cachedPlayer } = mergedPlayer;

  const currentData = getResetLayerPlayerData(mergedPlayer, resetLayerId);

  const { startedDate } = currentData;

  const currentTime = getCurrentGameTime(mergedPlayer);
  const currentDuration =
    startedDate === null ? null : currentTime - startedDate;

  const resetsPerSecond = calculateResetLayerResetsPerSecond(
    mergedPlayer,
    resetLayerId,
  );

  objectAssign(cachedPlayer.resetLayers[resetLayerId], {
    duration: currentDuration,
    resetsPerSecond,
  });
}
