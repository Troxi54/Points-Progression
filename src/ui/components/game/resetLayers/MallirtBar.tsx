import { formatCurrencyEffect } from "@game/currencies/utils/format";
import { getCurrencyEffectOn } from "@game/currencies/utils/get";
import { hasUpgradeById } from "@game/upgrades/utils/has";
import { hasUpgradeSelectionById } from "@game/upgrades/utils/selector";
import CurrencyContent from "@ui/components/features/currency/CurrencyContent";
import ResetLayer from "@ui/components/features/resetLayer/ResetLayer";

function MallirtBar() {
  return (
    <ResetLayer
      resetLayerId="mallirt"
      progressFillClassName="bg-mallirt-bar"
      playerSelector={({ mergedPlayer: { player, cachedPlayer } }) => ({
        mallirtTotalDertoints: player.mallirtTotalDertoints,
        mallirtTotalDertointsEffect: getCurrencyEffectOn(
          cachedPlayer,
          "mallirtTotalDertoints",
          "dertoints",
        ),
      })}
      labelParts={() => {
        return [
          <CurrencyContent
            currencyId="mallirtTotalDertoints"
            effectClassName="text-mallirt-effect"
            playerSelector={(state) =>
              hasUpgradeSelectionById(state, "level_6")
            }
            passiveGainPriority={({ player }) =>
              hasUpgradeById(player, "level_6")
            }
            effectNodes={[
              {
                node: ({ cachedPlayer }) =>
                  formatCurrencyEffect(
                    cachedPlayer,
                    "mallirtTotalDertoints",
                    "dertoints",
                  ),
              },
            ]}
          />,
        ];
      }}
    />
  );
}

export default MallirtBar;
