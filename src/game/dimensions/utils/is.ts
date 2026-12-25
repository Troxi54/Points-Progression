import type { MergedPlayer } from "@game/player/merged/types";
import type { PlayerLike } from "@game/player/types";
import type { DimensionId } from "../ids";
import { parsePlayerLike, parseValueGetter } from "@game/player/utils";
import { getDimensionData } from "./get";

export function areDimensionsEqual(
  left: DimensionId,
  right: DimensionId,
): boolean {
  return left === right;
}

export function isInDimension(
  playerLike: PlayerLike,
  dimensionId: DimensionId,
) {
  const player = parsePlayerLike(playerLike);
  const currentDimensionId = player.dimensionId;

  if (currentDimensionId == null) return false;

  return areDimensionsEqual(currentDimensionId, dimensionId);
}

export function shouldDimensionWork(
  mergedPlayer: MergedPlayer,
  dimensionId: DimensionId,
): boolean {
  const currentId = mergedPlayer.player.dimensionId;
  if (areDimensionsEqual(currentId, dimensionId)) return true;

  const currentDimensionData = getDimensionData(currentId);

  const pause = currentDimensionData.pauseOtherDimensions;
  if (typeof pause === "boolean" || typeof pause === "function") {
    return !parseValueGetter(pause, mergedPlayer);
  }

  const value = pause[dimensionId];

  if (value === undefined) return false;

  const should = !parseValueGetter(value, mergedPlayer);
  return should;
}
