import type { MergedPlayer } from "@game/player/merged/types";
import { buyInfiniteModeRepeatableUpgradeMax } from "./buy";
import { shouldAutoBuyInfiniteModeRepeatableUpgrade } from "./is";
import { updateInfiniteModeCachedRepeatableUpgrade } from "./update";

export function tickInfiniteModeRepeatableUpgradeAutobuy(
  mergedPlayer: MergedPlayer,
) {
  for (const index of mergedPlayer.player.infiniteMode.layers.keys()) {
    const shouldAutobuy = shouldAutoBuyInfiniteModeRepeatableUpgrade(
      mergedPlayer,
      index,
    );

    if (!shouldAutobuy) {
      continue;
    }

    buyInfiniteModeRepeatableUpgradeMax(mergedPlayer, index);
  }
}

export function tickInfiniteModeRepeatableUpgradeCache(
  mergedPlayer: MergedPlayer,
) {
  const { cachedPlayer } = mergedPlayer;

  for (const index of cachedPlayer.infiniteMode.layers.keys()) {
    updateInfiniteModeCachedRepeatableUpgrade(mergedPlayer, index);
  }
}
