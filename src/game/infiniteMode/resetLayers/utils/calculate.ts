import type { DecimalSource } from "break_eternity.js";
import createDecimal from "@core/utils/decimal";
import Decimal from "break_eternity.js";

export function calculateInfiniteModeResetLayerGoal(index: number) {
  return Decimal.multiply(10000, Decimal.pow(1e9, index));
}

export function calculateInfiniteModeResetLayerBestRunLimit() {
  return 10;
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
) {
  if (
    bestRun === null ||
    bestRun.isNan() ||
    !bestRun.isFinite() ||
    bestRun.lessThanOrEqualTo(0)
  )
    return createDecimal(1);

  const bestRunLimit = calculateInfiniteModeResetLayerBestRunLimit();

  const GROWTH_POINT = createDecimal(7.2e6);

  return Decimal.plus(1, GROWTH_POINT.log(bestRun.max(bestRunLimit)))
    .min(2)
    .times(
      bestRun.lessThanOrEqualTo(GROWTH_POINT)
        ? Decimal.pow(5, GROWTH_POINT.log10().minus(bestRun.log10()))
        : 1,
    );
}
