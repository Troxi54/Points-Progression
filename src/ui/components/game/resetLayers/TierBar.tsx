import { formatEffectOnCurrency } from "@core/format/effect";
import { formatNumber, integerCommaFormat } from "@core/format/number";
import { formatLeftTime } from "@core/format/time";
import { calculateTimeForRequirement } from "@core/utils/gameTime";
import { mergeObjects } from "@core/utils/object";
import { calculateProgress } from "@core/utils/progress";
import { formatCurrencyEffect } from "@game/currencies/utils/format";
import {
  getCachedCurrencyProp,
  getCurrencyEffectOn,
} from "@game/currencies/utils/get";
import { hasNexusLevel } from "@game/features/nexus/utils/has";
import { hasNexusLevelSelection } from "@game/features/nexus/utils/selector";
import {
  getResetLayerConfig,
  getResetLayerPlayerData,
} from "@game/resetLayers/utils/get";
import { hasUpgradeById } from "@game/upgrades/utils/has";
import { hasUpgradeSelectionById } from "@game/upgrades/utils/selector";
import CurrencyContent from "@ui/components/features/currency/CurrencyContent";
import NexusSign from "@ui/components/features/NexusSign";
import ResetLayer from "@ui/components/features/resetLayer/ResetLayer";

function TierBar() {
  const data = getResetLayerConfig("tier");
  const { goal, currency } = data;

  return (
    <ResetLayer
      resetLayerId="tier"
      progressFillClassName="bg-tier"
      playerSelector={({ mergedPlayer: { player, cachedPlayer } }) =>
        mergeObjects(
          {
            tier: player.tier,
            madeTierTimes: player.madeTierTimes,
            tierRequirement: cachedPlayer.tierRequirement,
            tierEffect: cachedPlayer.tierEffect,
            tierTimesEffect: getCurrencyEffectOn(
              cachedPlayer,
              "madeTierTimes",
              "points",
            ),
            ...hasUpgradeSelectionById(player, "vermyros_2"),
          },
          hasNexusLevelSelection(player, 4, "4"),
        )
      }
      customProgress={({ player, cachedPlayer }, currencyValue) => {
        const { autoEnabled } = getResetLayerPlayerData(player, "tier");

        const useFirstTierRequirement =
          (player.points.lessThan(goal) || autoEnabled) &&
          !hasUpgradeById(player, "vermyros_2");

        const currentRequirement = useFirstTierRequirement
          ? goal
          : cachedPlayer.tierRequirement;

        return calculateProgress(currencyValue, currentRequirement);
      }}
      labelParts={({ player, cachedPlayer }, isLocked) => {
        const pointGain = getCachedCurrencyProp(cachedPlayer, "points", "gain");

        const timeLeftForNextTier = calculateTimeForRequirement(
          player[currency],
          pointGain,
          cachedPlayer.tierRequirement,
        );

        const hasVermyros_2 = hasUpgradeById(player, "vermyros_2");

        return [
          <>
            For next Tier: {formatNumber(cachedPlayer.tierRequirement)} -{" "}
            <span className="text-time">
              {isLocked
                ? hasVermyros_2
                  ? "Ready"
                  : "Never"
                : formatLeftTime(timeLeftForNextTier)}
            </span>
          </>,
          <>
            Tier: {integerCommaFormat(player.tier)} -{" "}
            <span className="text-tier-effect">
              Effect:{" "}
              {formatEffectOnCurrency(cachedPlayer.tierEffect, "points")}
              {hasNexusLevel(player, 4) && (
                <>
                  ,{" "}
                  {formatEffectOnCurrency(
                    cachedPlayer.tierVermyteEffect,
                    "vermytes",
                  )}{" "}
                  <NexusSign level={4} />
                </>
              )}
            </span>
          </>,
          <>
            <CurrencyContent
              currencyId="madeTierTimes"
              effectClassName="text-tier-effect"
              formatType="integerComma"
              playerSelector={(state) => hasNexusLevelSelection(state, 5, "5")}
              effectNodes={[
                {
                  node: ({ cachedPlayer }) =>
                    formatCurrencyEffect(
                      cachedPlayer,
                      "madeTierTimes",
                      "points",
                    ),
                },
                {
                  works: ({ player }) => hasNexusLevel(player, 5),
                  node: ({ cachedPlayer }) => (
                    <>
                      {formatCurrencyEffect(
                        cachedPlayer,
                        "madeTierTimes",
                        "dertoints",
                      )}{" "}
                      <NexusSign level={5} />
                    </>
                  ),
                },
              ]}
            />
          </>,
        ];
      }}
    />
  );
}

export default TierBar;
