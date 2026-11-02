import type { GameLoopPartState } from "@game/gameLoop/types";
import { syncCachedInfiniteModeLayers } from "@game/infiniteMode/utils/create";
import { isInfiniteModeUnlocked } from "@game/infiniteMode/utils/is";

export function gameLoopUpdateStates(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { cachedPlayer } = mergedPlayer;

  cachedPlayer.infiniteMode.unlocked = isInfiniteModeUnlocked(mergedPlayer);

  state.assignCachedPlayerForMergedPlayer(
    syncCachedInfiniteModeLayers(mergedPlayer),
  );
}
