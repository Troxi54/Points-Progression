import type { MergedPlayer } from "@game/player/merged/types";
import createDecimal from "@core/utils/decimal";
import { calculateEffectOnCurrency } from "@game/currencies/utils/calculate";
import { infiniteModeRepeatableUpgradesConfig } from "@game/infiniteMode/repeatableUpgrades/config";
import { calculateInfiniteModeRepeatableUpgradeEffect } from "@game/infiniteMode/repeatableUpgrades/utils/calculate";
import {
  createInfiniteModeRepeatableUpgradeLossCoefficient,
  createInfiniteModeRepeatableUpgradeScaling,
} from "@game/infiniteMode/repeatableUpgrades/utils/gameplay";
import { calculateInfiniteModeResetLayerBestRunEffect } from "@game/infiniteMode/resetLayers/utils/calculate";
import Decimal from "break_eternity.js";

export function calculateInfiniteModeCurrencyGain(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  const { player } = mergedPlayer;

  const { layers } = player.infiniteMode;
  const layer = layers[index];

  const repeatableUpgradeLvl = layer.repeatableUpgradeLvl;

  const repeatableUpgradeMultiplier =
    calculateInfiniteModeRepeatableUpgradeEffect(index, repeatableUpgradeLvl);

  let bestRunMultiplier = createDecimal(1);
  let shardMultiplier = createDecimal(1);

  if (index === 0) {
    layers.forEach((layer, i) => {
      const effect = calculateInfiniteModeResetLayerBestRunEffect(
        layer.bestRun,
        i,
      );

      bestRunMultiplier = bestRunMultiplier.multiply(effect);
    });

    shardMultiplier = calculateEffectOnCurrency(
      mergedPlayer,
      "shards",
      "pints",
    );
  }

  const nextLayer = index + 1;
  const nextCurrency = layers[nextLayer]?.currency;

  const currencyMultiplier = nextCurrency
    ? calculateInfiniteModeCurrencyEffect(index + 1, nextCurrency)
    : createDecimal(1);

  return currencyMultiplier
    .multiply(repeatableUpgradeMultiplier)
    .multiply(bestRunMultiplier)
    .multiply(shardMultiplier);
}

export function calculateInfiniteModeCurrencyEffect(
  index: number,
  value: Decimal,
) {
  if (index === 0) return createDecimal(1);

  const lossCoefficient =
    createInfiniteModeRepeatableUpgradeLossCoefficient(index);

  const scaling = createInfiniteModeRepeatableUpgradeScaling(index);

  const mainLossCoefficient =
    infiniteModeRepeatableUpgradesConfig.mainRepeatableUpgradeLossCoefficient;

  const mainScaling =
    infiniteModeRepeatableUpgradesConfig.mainRepeatableUpgradeScaling;

  const mainGrowthPower = createDecimal(mainScaling)
    .log(mainLossCoefficient)
    .plus(1);
  const growthPower = scaling.log(lossCoefficient).plus(1);

  const effectPower = mainGrowthPower.divide(growthPower);

  return Decimal.pow(2, value.max(0).plus(1).log10()).pow(effectPower);
}
