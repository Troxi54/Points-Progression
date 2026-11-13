import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import { mergeObjects } from "@core/utils/object";
import { usePlayer } from "@ui/hooks/usePlayer/main";
import CurrencyDisplay, {
  CurrencyDisplayOptions,
} from "../currency/CurrencyDisplay";
import { createInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/create";
import Paragraph from "@ui/components/base/Paragraph";
import Container from "@ui/components/base/Container";
import { capitalizeString } from "@core/utils/string";

export interface CurrencyComponentProps extends CurrencyDisplayOptions {
  index: number;
  playerSelector?: PlayerSelectorFn;
}

function InfiniteModeCurrency({
  index,
  playerSelector,
  ...props
}: CurrencyComponentProps) {
  const state = usePlayer(
    (state) => {
      const cachedCurrencyData =
        state.mergedPlayer.cachedPlayer.infiniteMode.layers[index].currency;

      const effect = cachedCurrencyData?.effect;

      let currencySelection = {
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
  const currencyName = capitalizeString(createInfiniteModeCurrencyName(index));

  return (
    <Container>
      <Paragraph>
        <CurrencyDisplay
          name={currencyName}
          value={currencyValue}
          gain={currencyGain}
          passiveGain={currencyPassiveGain}
          passiveGainWorks
          {...props}
        />
      </Paragraph>
    </Container>
  );
}

export default InfiniteModeCurrency;
