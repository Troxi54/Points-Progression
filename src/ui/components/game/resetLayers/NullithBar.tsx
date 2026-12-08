import { formatCurrencyEffect } from "@game/currencies/utils/format";
import { getCurrencyEffectOn } from "@game/currencies/utils/get";
import CurrencyContent from "@ui/components/features/currency/CurrencyContent";
import ResetLayer from "@ui/components/features/resetLayer/ResetLayer";

function NullithBar() {
  return (
    <ResetLayer
      resetLayerId="nullith"
      mode="animated"
      animatedBarOptions={{
        gradientAngle: "5deg",
      }}
      playerSelector={({ mergedPlayer: { player, cachedPlayer } }) => ({
        madeNullithResets: player.madeNullithResets,
        nullithResetsPointEffect: getCurrencyEffectOn(
          cachedPlayer,
          "madeNullithResets",
          "points",
        ),
        nullithResetsVermyteEffect: getCurrencyEffectOn(
          cachedPlayer,
          "madeNullithResets",
          "vermytes",
        ),
        nullithResetsEnergyEffect: getCurrencyEffectOn(
          cachedPlayer,
          "madeNullithResets",
          "energy",
        ),
      })}
      progressFillClassName="from-nullith-1 via-nullith-2 to-nullith-1"
      labelParts={() => {
        return [
          <CurrencyContent
            currencyId="madeNullithResets"
            formatType="integerComma"
            effectClassName="text-nullith-effect"
            effectNodes={[
              {
                node: ({ cachedPlayer }) =>
                  formatCurrencyEffect(
                    cachedPlayer,
                    "madeNullithResets",
                    "points",
                  ),
              },
              {
                className: "text-vermyros-effect",
                node: ({ cachedPlayer }) =>
                  formatCurrencyEffect(
                    cachedPlayer,
                    "madeNullithResets",
                    "vermytes",
                  ),
              },
              {
                className: "text-energy-effect",
                node: ({ cachedPlayer }) =>
                  formatCurrencyEffect(
                    cachedPlayer,
                    "madeNullithResets",
                    "energy",
                  ),
              },
            ]}
          />,
        ];
      }}
    />
  );
}

export default NullithBar;
