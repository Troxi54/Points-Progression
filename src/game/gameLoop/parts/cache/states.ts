import type { GameLoopPartState } from "@game/gameLoop/types";
import { syncCachedCurrencies } from "@game/currencies/utils/sync";
import {
  everEnteredInfiniteMode,
  isInfiniteModeUnlocked,
} from "@game/infiniteMode/utils/is";
import { syncCachedInfiniteModeLayers } from "@game/infiniteMode/utils/sync";
import { unlockInfiniteModeLayers } from "@game/infiniteMode/utils/unlock";
import { syncCachedRepeatableUpgrades } from "@game/repeatableUpgrades/utils/sync";
import { syncCachedResetLayers } from "@game/resetLayers/utils/sync";

export function gameLoopUpdateStates(state: GameLoopPartState) {
  const { mergedPlayer } = state;
  const { cachedPlayer } = mergedPlayer;

  syncCachedCurrencies(cachedPlayer);
  syncCachedRepeatableUpgrades(cachedPlayer);
  syncCachedResetLayers(cachedPlayer);

  cachedPlayer.infiniteMode.unlocked = isInfiniteModeUnlocked(mergedPlayer);
  cachedPlayer.infiniteMode.everEntered = everEnteredInfiniteMode(mergedPlayer);

  unlockInfiniteModeLayers(mergedPlayer.player);
  syncCachedInfiniteModeLayers(mergedPlayer);
}
