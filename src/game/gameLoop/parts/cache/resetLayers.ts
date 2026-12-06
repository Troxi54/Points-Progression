import type { GameLoopPartState } from "@game/gameLoop/types";
import { getInfiniteModeHighestResetLayerIndex } from "@game/infiniteMode/resetLayers/utils/get";
import { tickInfiniteModeResetLayerCache } from "@game/infiniteMode/resetLayers/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { tickResetLayerCache } from "@game/resetLayers/utils/tick";

export function gameLoopResetLayerCache(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { player, cachedPlayer } = mergedPlayer;

  if (isInInfiniteMode(mergedPlayer)) {
    tickInfiniteModeResetLayerCache(mergedPlayer);
  } else {
    tickResetLayerCache(mergedPlayer);
  }

  cachedPlayer.infiniteMode.highestResetLayerIndex =
    getInfiniteModeHighestResetLayerIndex(player);
}
