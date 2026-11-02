import type { CurrencyId } from "@game/currencies/types";
import type { GameLoopPartState } from "@game/gameLoop/types";
import type { ResetLayerId } from "@game/resetLayers/types";
import { generateCurrencies } from "@game/currencies/utils/generate";
import { getCachedCurrencyProp } from "@game/currencies/utils/get";
import formulas from "@game/formulas/data";
import { generateInfiniteModeCurrencies } from "@game/infiniteMode/currencies/utils/generate";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { getResetLayerPlayerData } from "@game/resetLayers/utils/get";
import { hasUpgradeById } from "@game/upgrades/utils/has";

export default function gameLoopGenerateCurrencies(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { player } = mergedPlayer;

  if (isInInfiniteMode(player)) {
    state.assignPlayerForMergedPlayer(
      generateInfiniteModeCurrencies(mergedPlayer, state.deltaTime),
    );
  } else {
    state.assignPlayerForMergedPlayer(
      generateCurrencies(mergedPlayer, state.deltaTime),
    );

    gameLoopGenerateOfflineResets(
      state,
      "tier",
      "madeTierTimes",
      hasUpgradeById(player, "tier_3"),
    );

    gameLoopGenerateOfflineResets(
      state,
      "nullith",
      "madeNullithResets",
      hasUpgradeById(player, "nullith_4"),
    );

    player.bestPoints = formulas.bestPoints(mergedPlayer);
  }
}

export function gameLoopGenerateOfflineResets(
  state: GameLoopPartState,
  resetLayerId: ResetLayerId,
  currencyId: CurrencyId,
  condition: boolean = true,
): void {
  const { mergedPlayer } = state;
  const { player, cachedPlayer } = mergedPlayer;

  if (!cachedPlayer.offlineProgress || !condition) return;

  const { autoEnabled, resetsPerSecond } = getResetLayerPlayerData(
    player,
    resetLayerId,
  );
  if (!autoEnabled) return;
  if (
    !resetsPerSecond ||
    !Number.isFinite(resetsPerSecond) ||
    resetsPerSecond < 0
  )
    return;

  const gain = getCachedCurrencyProp(cachedPlayer, currencyId, "gain");
  const gainPerSecond = gain
    .multiply(state.deltaTime)
    .multiply(resetsPerSecond);

  player[currencyId] = player[currencyId].plus(gainPerSecond);
}
