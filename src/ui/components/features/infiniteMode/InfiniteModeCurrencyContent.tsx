import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type { CurrencyDisplayOptions } from "../currency/CurrencyDisplay";
import { mergeObjects } from "@core/utils/object";
import { formatInfiniteModeCurrencyNamePlural } from "@game/infiniteMode/currencies/utils/format";
import { usePlayer } from "@ui/hooks/usePlayer";
import CurrencyDisplay from "../currency/CurrencyDisplay";

export interface CurrencyComponentProps extends CurrencyDisplayOptions {
  index: number;
  playerSelector?: PlayerSelectorFn;
}

function InfiniteModeCurrencyContent({
  index,
  playerSelector,
  ...props
}: CurrencyComponentProps) {
  const state = usePlayer(
    (state) => {
      const cachedCurrencyData =
        state.mergedPlayer.cachedPlayer.infiniteMode.layers[index].currency;

      const effect = cachedCurrencyData?.effect;

      const currencySelection = {
        currencyValue:
          state.mergedPlayer.player.infiniteMode.layers[index].currency,
        currencyGain: cachedCurrencyData?.gain,
        currencyPassiveGain: cachedCurrencyData?.passiveGain,
        currencyEffect: effect,
      };

      const finalSelection = mergeObjects(
        currencySelection,
        playerSelector?.(state),
      );

      return finalSelection;
    },
    { useFormat: true },
  );

  const { currencyValue, currencyGain, currencyPassiveGain } = state;
  const currencyName = formatInfiniteModeCurrencyNamePlural(index);

  return (
    <CurrencyDisplay
      name={currencyName}
      value={currencyValue}
      gain={currencyGain}
      passiveGain={currencyPassiveGain}
      passiveGainWorks
      {...props}
    />
  );
}

export default InfiniteModeCurrencyContent;
