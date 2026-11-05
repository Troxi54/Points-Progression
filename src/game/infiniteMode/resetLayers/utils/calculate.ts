import Decimal from "break_eternity.js";

export function calculateInfiniteModeResetLayerGoal(index: number) {
  return Decimal.multiply(10000, Decimal.pow(1e9, index));
}

export function getInfiniteModeResetLayerBestRunLimit() {
  return 10;
}
