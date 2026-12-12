import type { MergedPlayer } from "@game/player/merged/types";
import { objectEntries } from "@core/utils/object";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { parseValueGetter } from "@game/player/utils";
import currencyConfig from "../data";
import { getCachedCurrencyProp } from "./get";

export function generateCurrencies(
  mergedPlayer: MergedPlayer,
  deltaTime: number,
) {
  const { player, cachedPlayer } = mergedPlayer;

  const inInfiniteMode = isInInfiniteMode(player);

  for (const [currencyId, data] of objectEntries(currencyConfig)) {
    if (data.infiniteMode !== inInfiniteMode) continue;

    const passiveGain = getCachedCurrencyProp(
      cachedPlayer,
      currencyId,
      "passiveGain",
    );

    if (passiveGain.equals(0)) continue;

    const passiveGainWorks = parseValueGetter(
      data.passiveGainWorks,
      mergedPlayer,
    );

    if (!passiveGainWorks) continue;

    const oldValue = mergedPlayer.player[currencyId];
    const newValue = oldValue.plus(passiveGain.multiply(deltaTime));

    player[currencyId] = newValue;
  }
}
