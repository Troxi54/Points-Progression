import type { GameLoopPartState } from "@game/gameLoop/types";
import { updateCurrencyGains } from "@game/currencies/utils/update";
import { parseNullionInput } from "@game/features/nullifice/utils";
import formulas from "@game/formulas/data";
import { updateInfiniteModeCurrencyGains } from "@game/infiniteMode/currencies/utils/update";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { hasUpgradeById } from "@game/upgrades/utils/has";

export default function gameLoopUpdateGains(state: GameLoopPartState) {
  const { mergedPlayer } = state;

  const currencyGains = isInInfiniteMode(mergedPlayer)
    ? updateInfiniteModeCurrencyGains(mergedPlayer)
    : updateCurrencyGains(mergedPlayer);

  state.assignCachedPlayerForMergedPlayer(currencyGains);

  updateRelated(state);
}

function updateRelated(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { player, cachedPlayer } = mergedPlayer;

  if (hasUpgradeById(player, "vermyros_8"))
    player.bestVermytes = formulas.bestVermytes(mergedPlayer);

  cachedPlayer.nullionInputConverted = parseNullionInput(player);

  cachedPlayer.level = formulas.level(mergedPlayer);

  cachedPlayer.maxXagyrosStates = formulas.maxXagyrosStates();

  if (hasUpgradeById(player, "xagyros_4"))
    player.score = formulas.score(mergedPlayer);

  cachedPlayer.gameProgress = formulas.gameProgress(mergedPlayer);
}
