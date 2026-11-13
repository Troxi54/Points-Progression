import type { GameLoopPartState } from "@game/gameLoop/types";
import { tickInfiniteModeResetLayerCache } from "@game/infiniteMode/resetLayers/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { tickResetLayerCache } from "@game/resetLayers/utils/tick";

export function gameLoopResetLayerCache(state: GameLoopPartState) {
  const { mergedPlayer } = state;

  if (isInInfiniteMode(mergedPlayer)) {
    tickInfiniteModeResetLayerCache(mergedPlayer);
  } else {
    tickResetLayerCache(mergedPlayer);
  }
}
