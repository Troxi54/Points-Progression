import type { GameLoopPartState } from "@game/gameLoop/types";
import { tickInfiniteModeRepeatableUpgradeCache } from "@game/infiniteMode/repeatableUpgrades/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { tickRepeatableUpgradeCache } from "@game/repeatableUpgrades/utils/tick";

export default function gameLoopUpdateRepeatableUpgradeCache(
  state: GameLoopPartState,
) {
  const { mergedPlayer } = state;

  if (isInInfiniteMode(mergedPlayer)) {
    tickInfiniteModeRepeatableUpgradeCache(mergedPlayer);
  } else {
    tickRepeatableUpgradeCache(mergedPlayer);
  }
}
