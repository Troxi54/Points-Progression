import type { GameLoopPartState } from "@game/gameLoop/types";
import { updateCurrencyEffects } from "@game/currencies/utils/update";
import effectFormulas from "@game/formulas/effects";
import { updateInfiniteModeCurrencyEffects } from "@game/infiniteMode/currencies/utils/update";
import { updateInfiniteModeResetLayerBestRunEffects } from "@game/infiniteMode/resetLayers/utils/update";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";

export default function gameLoopUpdateEffects(state: GameLoopPartState) {
  const { mergedPlayer } = state;

  if (isInInfiniteMode(mergedPlayer)) {
    updateInfiniteModeCurrencyEffects(mergedPlayer);

    updateInfiniteModeResetLayerBestRunEffects(mergedPlayer);
  } else {
    updateCurrencyEffects(mergedPlayer);

    updateOtherEffects(state);
  }
}

function updateOtherEffects(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { cachedPlayer } = mergedPlayer;

  cachedPlayer.runEffect = effectFormulas.firstResetLayerRun(mergedPlayer);
  cachedPlayer.runDertointEffect =
    effectFormulas.firstResetLayerRunDertoints(mergedPlayer);
  cachedPlayer.bestPointsOfRunEffect =
    effectFormulas.bestPointsOfRun(mergedPlayer);
  cachedPlayer.bestPointsOfRunVermoraEffect =
    effectFormulas.bestPointsOfRunVermora(mergedPlayer);

  cachedPlayer.tierEffect = effectFormulas.tier(mergedPlayer);
  cachedPlayer.tierVermyteEffect = effectFormulas.tierVermytes(mergedPlayer);

  cachedPlayer.bestVermytesEffect = effectFormulas.bestVermytes(mergedPlayer);
  cachedPlayer.bestVermytesPointsEffect =
    effectFormulas.bestVermytesPoints(mergedPlayer);

  cachedPlayer.amplivaultEffect = effectFormulas.amplivault(mergedPlayer);
  cachedPlayer.amplivaultAmplivoidEffect =
    effectFormulas.amplivaultAmplivoid(mergedPlayer);

  cachedPlayer.firstDertointUpgradeEffect =
    effectFormulas.firstDertointUpgrade(mergedPlayer);

  cachedPlayer.levelDertointEffect = effectFormulas.levelDertoint(mergedPlayer);
}
