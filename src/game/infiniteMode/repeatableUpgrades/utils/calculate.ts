import createDecimal from "@core/utils/decimal";
import Decimal from "break_eternity.js";

export function calculateInfiniteModeRepeatableUpgradeStartCost(index: number) {
  return Decimal.multiply(10, Decimal.pow(2, index));
}

export function calculateInfiniteModeRepeatableUpgradeCostScaling() {
  return createDecimal(1.2);
}

export function calculateInfiniteModeRepeatableUpgradeEffect(level: Decimal) {
  return Decimal.pow(1.125, level);
}
