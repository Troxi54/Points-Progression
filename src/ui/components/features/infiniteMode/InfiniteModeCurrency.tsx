import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type { CSSProperties } from "react";
import type { CurrencyDisplayOptions } from "../currency/CurrencyDisplay";
import { formatEffectSingular } from "@core/format/effect";
import {
  createColorGradient,
  createReadableColorGradient,
} from "@core/utils/color";
import cn from "@core/utils/tailwind";
import {
  createInfiniteModeCurrencyBackgroundColors,
  createInfiniteModeCurrencyColors,
  createInfiniteModeCurrencyEffectColors,
} from "@game/infiniteMode/currencies/utils/color";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/format";
import Container from "@ui/components/base/Container";
import Paragraph from "@ui/components/base/Paragraph";
import InfiniteModeCurrencyContent from "./InfiniteModeCurrencyContent";
import { usePinnedCurrencyVisibility } from "@ui/hooks/usePinnedCurrencyVisibility";

export interface CurrencyComponentProps extends CurrencyDisplayOptions {
  index: number;
  playerSelector?: PlayerSelectorFn;
}

function InfiniteModeCurrency({
  index,
  playerSelector,
  ...props
}: CurrencyComponentProps) {
  const notFirstLayer = index !== 0;

  const pinnedRef = usePinnedCurrencyVisibility(
    notFirstLayer ? undefined : "pints",
  );

  return (
    <Container
      ref={pinnedRef}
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
        <InfiniteModeCurrencyContent
          index={index}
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
              node: ({ cachedPlayer }) =>
                formatEffectSingular(
                  cachedPlayer.infiniteMode.layers[index].currency.effect,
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
