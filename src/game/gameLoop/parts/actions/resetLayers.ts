import type { GameLoopPartState } from "@game/gameLoop/types";
import { fixInfiniteModeResetLayerDates } from "@game/infiniteMode/resetLayers/utils/set";
import { tickInfiniteModeResetLayerTriggers } from "@game/infiniteMode/resetLayers/utils/tick";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { fixResetLayerDates } from "@game/resetLayers/utils/set";
import { tickResetLayerTriggers } from "@game/resetLayers/utils/tick";

export default function gameLoopResetLayers(state: GameLoopPartState) {
  const { mergedPlayer } = state;

  if (isInInfiniteMode(mergedPlayer)) {
    tickInfiniteModeResetLayerTriggers(mergedPlayer, state.deltaTimeSession);

    fixInfiniteModeResetLayerDates(mergedPlayer, state.currentGameTime);
  } else {
    tickResetLayerTriggers(mergedPlayer, state.deltaTimeSession);

    fixResetLayerDates(mergedPlayer, state.currentGameTime);
  }
}
