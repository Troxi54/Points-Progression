import type { MergedPlayer } from "@game/player/merged/types";
import { buyAllInfiniteModeUpgradesOfLayer } from "./buy";
import { shouldAutoBuyInfiniteModeLayerUpgrades } from "./is";

export function tickInfiniteModeUpgradeAutobuy(mergedPlayer: MergedPlayer) {
  for (const index of mergedPlayer.player.infiniteMode.layers.keys()) {
    const shouldAutobuy = shouldAutoBuyInfiniteModeLayerUpgrades(
      mergedPlayer,
      index,
    );

    if (!shouldAutobuy) {
      continue;
    }

    buyAllInfiniteModeUpgradesOfLayer(mergedPlayer, index);
  }
}
