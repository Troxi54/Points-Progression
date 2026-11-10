import type { MergedPlayer } from "@game/player/merged/types";
import { updateInfiniteModeCachedRepeatableUpgrade } from "./update";

export function tickInfiniteModeRepeatableUpgradeCache(
  mergedPlayer: MergedPlayer,
) {
  const { cachedPlayer } = mergedPlayer;

  for (const index of cachedPlayer.infiniteMode.layers.keys()) {
    updateInfiniteModeCachedRepeatableUpgrade(mergedPlayer, index);
  }
}
