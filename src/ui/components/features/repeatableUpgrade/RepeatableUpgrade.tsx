import type { RepeatableUpgradeId } from "@game/repeatableUpgrades/ids";
import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type {
  RepeatableUpgradeDisplayOptions,
} from "./RepeatableUpgradeDisplay";
import { formatWithPlural } from "@core/format/plural";
import { mergeObjects } from "@core/utils/object";
import { formatCurrencyName } from "@game/currencies/utils/format";
import { hasCurrencyName } from "@game/currencies/utils/has";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import { buyRepeatableUpgradeMax } from "@game/repeatableUpgrades/utils/buy";
import { getRepeatableUpgradeConfig } from "@game/repeatableUpgrades/utils/get";
import {
  getCachedRepeatableUpgradePropsSelection,
  getRepeatableUpgradeLevelSelection,
} from "@game/repeatableUpgrades/utils/selector";
import { usePlayer } from "@ui/hooks/usePlayer";
import RepeatableUpgradeDisplay from "./RepeatableUpgradeDisplay";

interface Props<
  T extends RepeatableUpgradeId,
> extends RepeatableUpgradeDisplayOptions {
  repeatableUpgradeId: T;
  playerSelector?: PlayerSelectorFn;
}

function RepeatableUpgrade<T extends RepeatableUpgradeId>({
  repeatableUpgradeId,
  playerSelector,
  ...props
}: Props<T>) {
  const state = usePlayer(
    (state) => {
      const cachedPlayerSelection = getCachedRepeatableUpgradePropsSelection(
        state,
        repeatableUpgradeId,
        ["bulk", "cost", "effect", "maxed"],
      );

      const playerSelection = getRepeatableUpgradeLevelSelection(state, [
        repeatableUpgradeId,
      ]);

      const mainSelection = mergeObjects(
        cachedPlayerSelection,
        playerSelection,
      );

      const finalSelection = mergeObjects(
        mainSelection,
        playerSelector?.(state),
      );

      return finalSelection;
    },
    { useFormat: true },
  );

  function buyMax() {
    const { setMergedPlayer } = getPlayerState();

    setMergedPlayer((mergedPlayer) => {
      buyRepeatableUpgradeMax(mergedPlayer, repeatableUpgradeId);
    });
  }

  const { mergedPlayer } = getPlayerState();

  const level = state[`repeatableUpgrade_${repeatableUpgradeId}`];
  const cost = state[`cachedRepeatableUpgrade_${repeatableUpgradeId}_cost`];
  const isMaxed = state[
    `cachedRepeatableUpgrade_${repeatableUpgradeId}_maxed`
  ] as unknown as boolean;
  const effect = state[`cachedRepeatableUpgrade_${repeatableUpgradeId}_effect`];
  const bulk = state[`cachedRepeatableUpgrade_${repeatableUpgradeId}_bulk`];

  const upgradeConfig = getRepeatableUpgradeConfig(repeatableUpgradeId);

  const { name, currency, affects } = upgradeConfig;
  const computedName = parseValueGetter(name, mergedPlayer);

  const currencyName = formatCurrencyName(currency);

  const affectText = hasCurrencyName(affects)
    ? formatCurrencyName(affects)
    : affects;

  const formattedCost = formatWithPlural(cost, currencyName);

  return (
    <RepeatableUpgradeDisplay
      upgradeName={computedName}
      level={level}
      bulk={bulk}
      isMaxed={isMaxed}
      cost={formattedCost}
      effect={effect}
      currencyName={currencyName}
      affects={affectText}
      onClick={buyMax}
      {...props}
    />
  );
}

export default RepeatableUpgrade;
