import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import { mergeObjects } from "@core/utils/object";
import { usePlayer } from "@ui/hooks/usePlayer";
import CurrencyDisplay, {
  CurrencyDisplayOptions,
} from "../currency/CurrencyDisplay";
import Paragraph from "@ui/components/base/Paragraph";
import Container from "@ui/components/base/Container";
import {
  formatInfiniteModeCurrencyName,
  formatInfiniteModeCurrencyNamePlural,
} from "@game/infiniteMode/currencies/utils/format";
import { formatEffectSingular } from "@core/format/effect";
import { createColorGradient } from "@core/utils/color";
import {
  createInfiniteModeCurrencyBackgroundColors,
  createInfiniteModeCurrencyColors,
  createInfiniteModeCurrencyEffectColors,
} from "@game/infiniteMode/currencies/utils/color";
import cn from "@core/utils/tailwind";
import { CSSProperties } from "react";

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
  const currencyName = formatInfiniteModeCurrencyNamePlural(index);

  const notFirstLayer = index > 0;

  return (
    <Container
      style={
        notFirstLayer
          ? {
              backgroundImage: createColorGradient(
                createInfiniteModeCurrencyBackgroundColors(index),
              ),
            }
          : {}
      }
    >
      <Paragraph>
        <CurrencyDisplay
          name={currencyName}
          value={currencyValue}
          gain={currencyGain}
          passiveGain={currencyPassiveGain}
          passiveGainWorks
          mainTextClassName={cn(
            notFirstLayer &&
              "text-gradient [background-image:var(--main-text)]",
          )}
          effectClassName="text-gradient [background-image:var(--effect)]"
          style={
            notFirstLayer
              ? ({
                  "--main-text": createColorGradient(
                    createInfiniteModeCurrencyColors(index),
                  ),
                  "--effect": createColorGradient(
                    createInfiniteModeCurrencyEffectColors(index),
                  ),
                } as CSSProperties)
              : {}
          }
          effectNodes={[
            {
              node: () =>
                formatEffectSingular(
                  state.currencyEffect,
                  formatInfiniteModeCurrencyName(index - 1),
                ),
              works: index > 0,
            },
          ]}
          {...props}
        />
      </Paragraph>
    </Container>
  );
}

export default InfiniteModeCurrency;
