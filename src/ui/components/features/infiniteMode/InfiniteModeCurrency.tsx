import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type { CSSProperties } from "react";
import type { CurrencyDisplayOptions } from "../currency/CurrencyDisplay";
import { formatEffectSingular } from "@core/format/effect";
import {
  createColorGradient,
  createReadableColorGradient,
} from "@core/utils/color";
import { mergeObjects } from "@core/utils/object";
import cn from "@core/utils/tailwind";
import {
  createInfiniteModeCurrencyBackgroundColors,
  createInfiniteModeCurrencyColors,
  createInfiniteModeCurrencyEffectColors,
} from "@game/infiniteMode/currencies/utils/color";
import {
  formatInfiniteModeCurrencyName,
  formatInfiniteModeCurrencyNamePlural,
} from "@game/infiniteMode/currencies/utils/format";
import Container from "@ui/components/base/Container";
import Paragraph from "@ui/components/base/Paragraph";
import { usePlayer } from "@ui/hooks/usePlayer";
import CurrencyDisplay from "../currency/CurrencyDisplay";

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
                  "--main-text": createReadableColorGradient(
                    createInfiniteModeCurrencyColors(index),
                  ),
                  "--effect": createReadableColorGradient(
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
