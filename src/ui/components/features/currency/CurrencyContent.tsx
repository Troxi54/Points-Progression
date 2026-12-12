import type { LiteralUnion } from "@core/types/string";
import type { CurrencyId } from "@game/currencies/types";
import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type Decimal from "break_eternity.js";
import type { CurrencyDisplayOptions } from "./CurrencyDisplay";
import { isDecimal } from "@core/utils/decimal";
import { mergeObjects, objectEntries } from "@core/utils/object";
import { formatCurrencyNameEmptylessPlural } from "@game/currencies/utils/format";
import { getCurrencyConfig } from "@game/currencies/utils/get";
import { usePlayer } from "@ui/hooks/usePlayer";
import CurrencyDisplay from "./CurrencyDisplay";

export interface CurrencyComponentProps extends CurrencyDisplayOptions {
  currencyId: CurrencyId;
  playerSelector?: PlayerSelectorFn;
}

function CurrencyContent({
  currencyId,
  playerSelector,
  ...props
}: CurrencyComponentProps) {
  const config = getCurrencyConfig(currencyId);

  const state = usePlayer(
    (state) => {
      const cachedCurrencyData =
        state.mergedPlayer.cachedPlayer.currencies[currencyId];

      const effect = cachedCurrencyData?.effect;

      let currencySelection = {
        currencyValue: state.mergedPlayer.player[currencyId],
        currencyGain: cachedCurrencyData?.gain,
        currencyPassiveGain: cachedCurrencyData?.passiveGain,
        currencyEffect: effect,
      };

      if (effect && !isDecimal(effect)) {
        const effectSelection = {} as Partial<
          Record<`currencyEffect_${LiteralUnion<CurrencyId>}`, Decimal>
        >;
        for (const [key, value] of objectEntries(effect)) {
          effectSelection[`currencyEffect_${key}`] = value;
        }

        currencySelection = mergeObjects(currencySelection, effectSelection);
      }

      const finalSelection = mergeObjects(
        currencySelection,
        playerSelector?.(state),
      );

      return finalSelection;
    },
    { useFormat: true },
  );

  const { currencyValue, currencyGain, currencyPassiveGain } = state;
  const currencyName = formatCurrencyNameEmptylessPlural(currencyId);

  return (
    <CurrencyDisplay
      name={currencyName}
      value={currencyValue}
      gain={currencyGain}
      passiveGain={currencyPassiveGain}
      passiveGainWorks={config.passiveGainWorks}
      {...props}
    />
  );
}

export default CurrencyContent;
