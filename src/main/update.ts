import { updateCurrentTime } from "@core/utils/time";
import gameLoopUpdateCache from "@game/gameLoop/parts/cacheUpdates";
import { createGameLoopPartState } from "@game/gameLoop/utils/create";
import { triggerOfflineProgress } from "@game/offline/utils/trigger";
import { updateCurrentTimeSlot } from "@game/offline/utils/update";
import { getPlayerState } from "@game/player/store";

export function updateGameState() {
  updateCurrentTime();
  updateCurrentTimeSlot();
  triggerOfflineProgress();
}

export function refreshGame() {
  updateGameState();

  const { setMergedPlayer } = getPlayerState();

  setMergedPlayer((mergedPlayer) => {
    const gameLoopPartState = createGameLoopPartState(mergedPlayer);

    gameLoopUpdateCache(gameLoopPartState);
  });
}
