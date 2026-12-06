import type { GameLoopPartState } from "@game/gameLoop/types";
import { tickInfiniteModeUpgradeAutobuy } from "@game/infiniteMode/upgrades/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";

export function gameLoopUpgrades(state: GameLoopPartState) {
  const { mergedPlayer } = state;

  if (isInInfiniteMode(mergedPlayer)) {
    tickInfiniteModeUpgradeAutobuy(mergedPlayer);
  }
}
