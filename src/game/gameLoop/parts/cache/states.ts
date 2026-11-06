import type { GameLoopPartState } from "@game/gameLoop/types";
import { syncCachedInfiniteModeLayers } from "@game/infiniteMode/utils/create";
import { isInfiniteModeUnlocked } from "@game/infiniteMode/utils/is";

export function gameLoopUpdateStates(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { cachedPlayer } = mergedPlayer;

  const syncedLayers = syncCachedInfiniteModeLayers(mergedPlayer);

  cachedPlayer.infiniteMode = {
    ...cachedPlayer.infiniteMode,
    unlocked: isInfiniteModeUnlocked(mergedPlayer),
    ...(syncedLayers ? { layers: syncedLayers } : {}),
  };
}
