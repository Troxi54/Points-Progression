import type { GameLoopPartState } from "@game/gameLoop/types";
import { tickInfiniteModeUpgradeAutobuy } from "@game/infiniteMode/upgrades/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { tickUpgradeAutobuy } from "@game/upgrades/utils/tick";

export function gameLoopUpgrades(state: GameLoopPartState) {
  const { mergedPlayer } = state;

  if (isInInfiniteMode(mergedPlayer)) {
    tickInfiniteModeUpgradeAutobuy(mergedPlayer);
  } else {
    tickUpgradeAutobuy(mergedPlayer);
  }
}
