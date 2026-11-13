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
