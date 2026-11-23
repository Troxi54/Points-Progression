import type { MergedPlayer } from "@game/player/merged/types";
import type { ResetLayerId } from "../ids";
import { shouldDimensionWork } from "@game/dimensions/utils/check";
import { parseValueGetter } from "@game/player/utils";
import resetLayersConfig from "../config";
import resetLayerConfigs from "../data";
import { getResetLayerConfig } from "./get";

export function canPerform(
  mergedPlayer: MergedPlayer,
  resetLayerId: ResetLayerId,
): boolean {
  const data = getResetLayerConfig(resetLayerId);

  const { dimensionId } = data;
  const dimensionWorks = shouldDimensionWork(mergedPlayer, dimensionId);

  if (!dimensionWorks) return false;

  const { canPerform } = data;
  const parsedCanPerform = parseValueGetter(canPerform, mergedPlayer);

  if (!parsedCanPerform) return false;

  const { player } = mergedPlayer;
  const { currency, goal } = data;
  const currencyValue = player[currency];

  if (!currencyValue || currencyValue.lessThan(goal)) return false;

  return true;
}

export function shouldResetLayerProgressBarLock(
  mergedPlayer: MergedPlayer,
  resetLayerId: ResetLayerId,
): boolean {
  const { player, cachedPlayer } = mergedPlayer;
  if (!player.stableProgressBars) return false;

  const dimensionId = getResetLayerConfig(resetLayerId).dimensionId;
  const container = resetLayerConfigs[dimensionId];
  const startIndex = container.findIndex((data) => data.id === resetLayerId);

  for (let i = startIndex; i < container.length; i++) {
    const data = container[i];
    const { id } = data;

    const cachedData = cachedPlayer.resetLayers[id];
    if (!cachedData) continue;

    const { resetsPerSecond } = cachedData;

    if (resetsPerSecond >= resetLayersConfig.progressBarsStartLockingAt) {
      return true;
    }
  }

  return false;
}
