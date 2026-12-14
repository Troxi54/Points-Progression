import type { CSSProperties } from "react";
import type { ResetLayerDisplayOptions } from "../resetLayer/ResetLayerDisplay";

import { formatEffect, formatEffectOnCurrency } from "@core/format/effect";
import { formatBestRunTime, formatTime } from "@core/format/time";
import { loopArray } from "@core/utils/array";
import {
  createColorGradient,
  createReadableColorGradient,
} from "@core/utils/color";
import { infiniteModeConfig } from "@game/infiniteMode/config";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/format";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import { shardsConfig } from "@game/infiniteMode/features/shards/config";
import {
  calculateInfiniteModeResetLayerBestRunLimit,
  calculateInfiniteModeResetLayerGoal,
} from "@game/infiniteMode/resetLayers/utils/calculate";
import { shouldInfiniteModeResetLayerProgressBarLock } from "@game/infiniteMode/resetLayers/utils/is";
import {
  createInfiniteModeResetLayerColors,
  createInfiniteModeResetLayerGradientAngle,
} from "@game/infiniteMode/resetLayers/utils/style";
import { createInfiniteModeEffectColors } from "@game/infiniteMode/utils/color";
import { getPlayerState } from "@game/player/store";
import { usePlayer } from "@ui/hooks/usePlayer";
import ResetLayerDisplay from "../resetLayer/ResetLayerDisplay";

interface Props extends ResetLayerDisplayOptions {
  index: number;
}

function InfiniteModeResetLayer({ index, ...props }: Props) {
  const state = usePlayer(
    (state) => {
      const {
        mergedPlayer: { player, cachedPlayer },
      } = state;

      const layers = player.infiniteMode.layers;

      const playerLayer = layers[index];
      const cachedLayer = cachedPlayer.infiniteMode.layers[index];
      const highestIndex = cachedPlayer.infiniteMode.highestResetLayerIndex;

      return {
        bestRun: playerLayer.bestRun,
        bestRunEffect: cachedLayer.bestRunEffect,
        bestRunShardEffect: cachedLayer.bestRunShardEffect,
        currentRun: cachedLayer.resetLayer.duration,
        stableProgressBars: player.stableProgressBars,
        currencyValue: getInfiniteModeMainCurrency(player),
        currencyPassiveGain:
          cachedPlayer.infiniteMode.layers[0].currency.passiveGain,
        everPerformed: playerLayer.resetLayer.everPerformed,
        resetsPerSecond: cachedLayer.resetLayer.resetsPerSecond,
        notLastLayer: index < highestIndex,
      };
    },
    { useFormat: true },
  );

  const { mergedPlayer } = getPlayerState();

  const isLocked = shouldInfiniteModeResetLayerProgressBarLock(
    mergedPlayer,
    index,
  );

  const currencyName = formatInfiniteModeCurrencyName(0);

  const goal = calculateInfiniteModeResetLayerGoal(index);

  const colors = createInfiniteModeResetLayerColors(index);
  const gradient = createColorGradient(loopArray(colors));

  const bestRunLimit = calculateInfiniteModeResetLayerBestRunLimit();

  const hasReachedBestRunLimit =
    state.bestRun != null && state.bestRun.lessThanOrEqualTo(bestRunLimit);
  const currentRun = state.currentRun;
  const shouldRenderCurrentRun =
    state.notLastLayer && currentRun != null && !hasReachedBestRunLimit;

  return (
    <ResetLayerDisplay
      currencyValue={state.currencyValue}
      currencyName={currencyName}
      currencyPassiveGain={state.currencyPassiveGain}
      everPerformed={state.everPerformed}
      goal={goal}
      isLocked={isLocked}
      progressFillClassName="[background-image:var(--fill-background)]"
      animatedBarOptions={{
        gradientStep: "500px",
        gradientAngle: `${createInfiniteModeResetLayerGradientAngle(index)}deg`,
      }}
      style={{ "--fill-background": gradient } as CSSProperties}
      mode="animated"
      glow={index >= infiniteModeConfig.glowFromLayer}
      labelParts={({ player, cachedPlayer }) => {
        const bestRun = player.infiniteMode.layers[index].bestRun;
        const bestRunEffect =
          cachedPlayer.infiniteMode.layers[index].bestRunEffect;

        const shardEffectWorks =
          index >= shardsConfig.unlockAtLayer &&
          state.bestRunShardEffect.notEquals(0);

        return [
          <>
            Best run: {formatBestRunTime(bestRun)}{" "}
            {bestRun && bestRun.lessThanOrEqualTo(bestRunLimit) && (
              <span>(limit)</span>
            )}{" "}
            {"- "}
            <span
              className="text-gradient"
              style={{
                backgroundImage: createReadableColorGradient(
                  createInfiniteModeEffectColors(index),
                ),
              }}
            >
              Effect:{" "}
              {formatEffect(bestRunEffect, formatInfiniteModeCurrencyName(0))}
              {shardEffectWorks && ", "}
            </span>
            {shardEffectWorks && (
              <span className="best-run-shard-effect">
                {formatEffectOnCurrency(
                  state.bestRunShardEffect,
                  "shards",
                  "generate",
                )}
              </span>
            )}
            {shouldRenderCurrentRun && (
              <>, Current run: {formatTime(currentRun)}</>
            )}
          </>,
        ];
      }}
      {...props}
    />
  );
}

export default InfiniteModeResetLayer;
