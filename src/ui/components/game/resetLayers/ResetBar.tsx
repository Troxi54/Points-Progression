import { formatEffectOnCurrency } from "@core/format/effect";
import { formatNumber } from "@core/format/number";
import { formatBestRunTime, formatTime } from "@core/format/time";
import cn from "@core/utils/tailwind";
import { hasNexusLevel } from "@game/features/nexus/utils/has";
import { hasNexusLevelsSelection } from "@game/features/nexus/utils/selector";
import { getRepeatableUpgradeLevel } from "@game/repeatableUpgrades/utils/get";
import resetResetLayerConfig from "@game/resetLayers/data/layers/reset/config";
import {
  everPerformed,
  getResetLayerCachedPlayerData,
} from "@game/resetLayers/utils/get";
import { hasUpgradeById } from "@game/upgrades/utils/has";
import NexusSign from "@ui/components/features/NexusSign";
import ResetLayer from "@ui/components/features/resetLayer/ResetLayer";

function ResetBar() {
  return (
    <ResetLayer
      resetLayerId="reset"
      progressFillClassName="bg-reset"
      playerSelector={({ mergedPlayer: { player, cachedPlayer } }) => ({
        bestRun: player.bestRun,
        bestPointsOfRun: player.bestPointsOfRun,
        runEffect: cachedPlayer.runEffect,
        bestPointsOfRunEffect: cachedPlayer.bestPointsOfRunEffect,
        boughtBenefluxUpgrade: getRepeatableUpgradeLevel(
          player,
          "beneflux",
        ).greaterThan(0),
        ...hasNexusLevelsSelection(player, [
          [2, "2"],
          [3, "3"],
        ] as const),
      })}
      labelParts={({ player, cachedPlayer }) => {
        const { bestRun } = player;

        const { duration } = getResetLayerCachedPlayerData(
          cachedPlayer,
          "reset",
        );

        const hasReachedBestRunLimit =
          bestRun != null &&
          bestRun.lessThanOrEqualTo(resetResetLayerConfig.bestRunLimit);

        const shouldRenderCurrentRun =
          everPerformed(player, "tier") &&
          !hasUpgradeById(player, "tier_3") &&
          !hasReachedBestRunLimit &&
          duration != null;

        return [
          <>
            Best run: {formatBestRunTime(bestRun, { scientificPrecision: 0 })}{" "}
            {hasReachedBestRunLimit && (
              <span
                className={cn(
                  getRepeatableUpgradeLevel(player, "beneflux").greaterThan(
                    0,
                  ) && "text-beneflux",
                )}
              >
                (limit)
              </span>
            )}
            {" - "}
            <span className="text-reset-effect">
              Effect: {formatEffectOnCurrency(cachedPlayer.runEffect, "points")}
              {hasNexusLevel(player, 2) && (
                <>
                  ,{" "}
                  {formatEffectOnCurrency(
                    cachedPlayer.runDertointEffect,
                    "dertoints",
                  )}{" "}
                  <NexusSign level={2} />
                </>
              )}
            </span>
            {shouldRenderCurrentRun && (
              <>, Current run: {formatTime(duration)}</>
            )}
          </>,
          <>
            Best Points: {formatNumber(player.bestPointsOfRun)} -{" "}
            <span className="text-reset-effect">
              Effect:{" "}
              {formatEffectOnCurrency(
                cachedPlayer.bestPointsOfRunEffect,
                "points",
              )}
              {hasNexusLevel(player, 3) && (
                <>
                  ,{" "}
                  {formatEffectOnCurrency(
                    cachedPlayer.bestPointsOfRunVermoraEffect,
                    "vermora",
                  )}{" "}
                  <NexusSign level={3} />
                </>
              )}
            </span>
          </>,
        ];
      }}
    />
  );
}

export default ResetBar;
