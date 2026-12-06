import type { GameLoopPartState } from "@game/gameLoop/types";
import formulas from "@game/formulas/data";
import { getInfiniteModeHighestResetDuration } from "@game/infiniteMode/resetLayers/utils/get";
import { tickInfiniteModeResetLayerBestRunTimes } from "@game/infiniteMode/resetLayers/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { getHighestResetDuration } from "@game/resetLayers/utils/get";

export default function gameLoopPostResetLayers(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { player, cachedPlayer } = mergedPlayer;

  if (isInInfiniteMode(mergedPlayer)) {
    cachedPlayer.infiniteMode.highestResetDuration =
      getInfiniteModeHighestResetDuration(mergedPlayer);

    tickInfiniteModeResetLayerBestRunTimes(player);
  } else {
    cachedPlayer.highestResetDuration = getHighestResetDuration(mergedPlayer);

    player.bestRun = formulas.firstResetLayerRun(mergedPlayer, player.bestRun);
  }
}
