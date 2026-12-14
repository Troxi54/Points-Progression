import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type { CSSProperties } from "react";
import type { RepeatableUpgradeDisplayOptions } from "../repeatableUpgrade/RepeatableUpgradeDisplay";
import { formatEffectSingular } from "@core/format/effect";

import { formatNumber } from "@core/format/number";
import {
  createColorGradient,
  createReadableColorGradient,
} from "@core/utils/color";
import { mergeObjects } from "@core/utils/object";
import cn from "@core/utils/tailwind";
import { createInfiniteModeCurrencyColors } from "@game/infiniteMode/currencies/utils/color";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/format";
import { buyInfiniteModeRepeatableUpgradeMax } from "@game/infiniteMode/repeatableUpgrades/utils/buy";
import {
  createInfiniteModeRepeatableUpgradeColors,
  createInfiniteModeRepeatableUpgradeEffectColors,
  deriveInfiniteModeRepeatableUpgradeHoverColor,
} from "@game/infiniteMode/repeatableUpgrades/utils/color";
import { formatInfiniteModeRepeatableUpgradeName } from "@game/infiniteMode/repeatableUpgrades/utils/create";
import { getPlayerState } from "@game/player/store";
import { usePlayer } from "@ui/hooks/usePlayer";
import RepeatableUpgradeDisplay from "../repeatableUpgrade/RepeatableUpgradeDisplay";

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

  const name = formatInfiniteModeRepeatableUpgradeName(index);
  const currencyName = formatInfiniteModeCurrencyName(index);

  const formattedCost = `${formatNumber(state.repeatableUpgradeCost)} ${formatInfiniteModeCurrencyName(index)}`;

  const currencyColors = createInfiniteModeCurrencyColors(index);

  const currencyGradient = createColorGradient(currencyColors);
  const backgroundGradient = createColorGradient(
    createInfiniteModeRepeatableUpgradeColors(index),
  );

  const isCurrencySingularColor = currencyColors.length === 1;
  const currencySingularColor = currencyColors[0];

  return (
    <RepeatableUpgradeDisplay
      upgradeName={name}
      level={state.repeatableUpgradeLvl}
      bulk={state.repeatableUpgradeBulk}
      isMaxed={state.repeatableUpgradeMaxed}
      cost={formattedCost}
      effectChildren={formatEffectSingular(
        state.repeatableUpgradeEffect,
        currencyName,
      )}
      effect={state.repeatableUpgradeEffect}
      currencyName={currencyName}
      affects={currencyName}
      style={
        {
          backgroundImage: backgroundGradient,
          "--border": backgroundGradient,
          "--border-hover": currencyGradient,
          "--text": createReadableColorGradient(currencyColors),
          "--text-singular": currencySingularColor,
          "--text-hover": deriveInfiniteModeRepeatableUpgradeHoverColor(
            currencySingularColor,
          ),
          "--effect": createReadableColorGradient(
            createInfiniteModeRepeatableUpgradeEffectColors(index),
          ),
        } as CSSProperties
      }
      className="group border-image-gradient [border-image-source:var(--border)] hover:[border-image-source:var(--border-hover)]"
      textClassName={cn(
        isCurrencySingularColor
          ? "text-(--text-singular) group-hover:text-(--text-hover)"
          : "text-gradient [background-image:var(--text)]",
      )}
      effectClassName="text-gradient [background-image:var(--effect)]"
      onClick={buyMax}
      {...props}
    />
  );
}

export default InfiniteModeRepeatableUpgrade;
