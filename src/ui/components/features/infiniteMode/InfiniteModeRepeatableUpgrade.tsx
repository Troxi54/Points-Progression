import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import { mergeObjects } from "@core/utils/object";
import { getPlayerState } from "@game/player/store";
import { usePlayer } from "@ui/hooks/usePlayer/main";

import { createInfiniteModeRepeatableUpgradeName } from "@game/infiniteMode/repeatableUpgrades/utils/create";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/create";
import { buyInfiniteModeRepeatableUpgradeMax } from "@game/infiniteMode/repeatableUpgrades/utils/buy";
import RepeatableUpgradeDisplay, {
  RepeatableUpgradeDisplayOptions,
} from "../repeatableUpgrade/RepeatableUpgradeDisplay";

interface Props extends RepeatableUpgradeDisplayOptions {
  index: number;
  playerSelector?: PlayerSelectorFn;
}

function InfiniteModeRepeatableUpgrade({
  index,
  playerSelector,
  ...props
}: Props) {
  const state = usePlayer(
    (state) => {
      const playerRepeatableUpgrade =
        state.mergedPlayer.player.infiniteMode.layers[index]
          .repeatableUpgradeLvl;
      const cachedRepeatableUpgrade =
        state.mergedPlayer.cachedPlayer.infiniteMode.layers[index]
          .repeatableUpgrade;

      const selection = {
        repeatableUpgradeLvl: playerRepeatableUpgrade,
        repeatableUpgradeCost: cachedRepeatableUpgrade.cost,
        repeatableUpgradeBulk: cachedRepeatableUpgrade.bulk,
        repeatableUpgradeMaxed: cachedRepeatableUpgrade.maxed,
        repeatableUpgradeEffect: cachedRepeatableUpgrade.effect,
      };

      const finalSelection = mergeObjects(selection, playerSelector?.(state));

      return finalSelection;
    },
    { useFormat: true },
  );

  function buyMax() {
    const { setMergedPlayer } = getPlayerState();

    setMergedPlayer((mergedPlayer) => {
      buyInfiniteModeRepeatableUpgradeMax(mergedPlayer, index);
    });
  }

  const name = createInfiniteModeRepeatableUpgradeName(index);
  const currencyName = formatInfiniteModeCurrencyName(index);

  return (
    <RepeatableUpgradeDisplay
      upgradeName={name}
      level={state.repeatableUpgradeLvl}
      bulk={state.repeatableUpgradeBulk}
      isMaxed={state.repeatableUpgradeMaxed}
      cost={state.repeatableUpgradeCost}
      effect={state.repeatableUpgradeEffect}
      currencyName={currencyName}
      affects={currencyName}
      onClick={buyMax}
      {...props}
    />
  );
}

export default InfiniteModeRepeatableUpgrade;
