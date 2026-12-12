import type { DecimalSource } from "break_eternity.js";
import createDecimal from "@core/utils/decimal";
import { shardsConfig } from "@game/infiniteMode/features/shards/config";
import Decimal from "break_eternity.js";

export function calculateInfiniteModeResetLayerGoal(index: number) {
  const preset = [10000, 1e13, 1e30];

  if (index < preset.length) return createDecimal(preset[index]);

  return createDecimal(preset.at(-1)!)
    .multiply(Decimal.pow(1e15, index - preset.length + 1))
    .multiply(
      Decimal.pow(
        10,
        ((index - preset.length) * (index - preset.length + 1)) / 2,
      ),
    );
}

export function calculateInfiniteModeResetLayerBestRunLimit() {
  return createDecimal(10);
}

export function calculateInfiniteModeResetLayerBestRun(
  prevBestRun: Decimal | null,
  run: DecimalSource | null,
) {
  const lowestLimit = calculateInfiniteModeResetLayerBestRunLimit();

  if (run === null) return prevBestRun;

  const runDecimal = createDecimal(run);
  if (runDecimal.isNan() || !runDecimal.isFinite()) {
    return prevBestRun;
  }

  const newBestRun = prevBestRun ? prevBestRun.min(runDecimal) : runDecimal;

  return newBestRun.max(lowestLimit);
}

export function calculateInfiniteModeResetLayerBestRunEffect(
  bestRun: Decimal | null,
  index: number,
) {
  if (
    bestRun === null ||
    bestRun.isNan() ||
    !bestRun.isFinite() ||
    bestRun.lessThanOrEqualTo(0)
  )
    return createDecimal(1);

  const bestRunLimit = calculateInfiniteModeResetLayerBestRunLimit();

  const growthPoint = createDecimal(60000).multiply(Decimal.pow(3, index));

  return createDecimal(2).multiply(
    Decimal.plus(1, growthPoint.log(bestRun.max(bestRunLimit)))
      .min(2)
      .pow(3.25)
      .times(
        bestRun.lessThanOrEqualTo(growthPoint)
          ? Decimal.pow(5, growthPoint.log10().minus(bestRun.log10()))
          : 1,
      ),
  );
}

export function calculateInfiniteModeResetLayerBestRunShardEffect(
  bestRun: Decimal | null,
  index: number,
) {
  if (
    bestRun === null ||
    bestRun.isNan() ||
    !bestRun.isFinite() ||
    bestRun.lessThanOrEqualTo(0) ||
    index < shardsConfig.unlockAtLayer
  )
    return createDecimal(0);

  const bestRunLimit = calculateInfiniteModeResetLayerBestRunLimit();

  const base = Decimal.pow(4.75, index - shardsConfig.unlockAtLayer);
  return base.multiply(bestRunLimit.log(bestRun.max(bestRunLimit)).pow(0.75));
}
