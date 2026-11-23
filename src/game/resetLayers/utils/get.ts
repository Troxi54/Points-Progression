import type { DimensionId } from "@game/dimensions/ids";
import type { CachedPlayerLike } from "@game/player/cached/types";
import type { MergedPlayer } from "@game/player/merged/types";
import type { PlayerLike } from "@game/player/types";
import type { CachedResetLayer } from "../cachedData";
import type { ResetLayerId } from "../ids";
import type { ResetLayerPlayerData } from "../playerData";
import { arrayLastIndex } from "@core/utils/array";
import { getCurrentGameTime } from "@core/utils/gameTime";

import { parseCachedPlayerLike, parsePlayerLike } from "@game/player/utils";
import { getDefaultCachedResetLayer } from "../cachedData";
import resetLayerConfigs, { resetLayerConfigsById } from "../data";
import { getDefaultResetLayerPlayerData } from "../playerData";

export function getResetLayerConfig(resetLayerId: ResetLayerId) {
  return resetLayerConfigsById[resetLayerId];
}

export function getResetLayerDimensionContainer(dimensionId: DimensionId) {
  return resetLayerConfigs[dimensionId];
}

export function getResetLayerPlayerData(
  playerLike: PlayerLike,
  resetLayerId: ResetLayerId,
) {
  const player = parsePlayerLike(playerLike);
  return player.resetLayers?.[resetLayerId] ?? getDefaultResetLayerPlayerData();
}

export function getResetLayerCachedPlayerData(
  cachedPlayerLike: CachedPlayerLike,
  resetLayerId: ResetLayerId,
): CachedResetLayer {
  const cachedPlayer = parseCachedPlayerLike(cachedPlayerLike);
  return (
    cachedPlayer.resetLayers?.[resetLayerId] ?? getDefaultCachedResetLayer()
  );
}

export function everPerformed(
  playerLike: PlayerLike,
  resetLayerId: ResetLayerId,
): ResetLayerPlayerData["everPerformed"] {
  return getResetLayerPlayerData(playerLike, resetLayerId).everPerformed;
}

export function isFirstReset(
  playerLike: PlayerLike,
  resetLayerId: ResetLayerId,
): ResetLayerPlayerData["isFirstReset"] {
  return getResetLayerPlayerData(playerLike, resetLayerId).isFirstReset;
}

export function getHighestResetDuration(mergedPlayer: MergedPlayer): number {
  const { dimensionId } = mergedPlayer.player;

  let result: number | null = null;

  const container = getResetLayerDimensionContainer(dimensionId);
  for (let i = arrayLastIndex(container); i >= 0; i--) {
    const data = container[i];
    const { id } = data;

    const cachedData = getResetLayerCachedPlayerData(mergedPlayer, id);
    const { duration } = cachedData;

    if (duration !== null) {
      result = duration;
      break;
    }
  }

  return result ?? getCurrentGameTime(mergedPlayer);
}
