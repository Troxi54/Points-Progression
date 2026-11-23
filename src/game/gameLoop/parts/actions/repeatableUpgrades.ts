import type { GameLoopPartState } from "@game/gameLoop/types";
import { tickInfiniteModeRepeatableUpgradeAutobuy } from "@game/infiniteMode/repeatableUpgrades/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { tickRepeatableUpgradeAutobuy } from "@game/repeatableUpgrades/utils/tick";

export default function gameLoopRepeatableUpgrades(state: GameLoopPartState) {
  const { mergedPlayer } = state;

  if (isInInfiniteMode(mergedPlayer)) {
    tickInfiniteModeRepeatableUpgradeAutobuy(mergedPlayer);
  } else {
    tickRepeatableUpgradeAutobuy(mergedPlayer);
  }
}
