import type { GameLoopPartState } from "@game/gameLoop/types";
import formulas from "@game/formulas/data";
import { unlockInfiniteModeLayers } from "@game/infiniteMode/utils/create";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { getHighestResetDuration } from "@game/resetLayers/utils/get";

export default function gameLoopPostResetLayers(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { player, cachedPlayer } = mergedPlayer;

  cachedPlayer.highestResetDuration = getHighestResetDuration(mergedPlayer);

  player.bestRun = formulas.firstResetLayerRun(mergedPlayer, player.bestRun);

  if (isInInfiniteMode(mergedPlayer)) {
    state.assignPlayerForMergedPlayer(unlockInfiniteModeLayers(player));
  }
}
