import createDecimal from "@core/utils/decimal";
import Decimal from "break_eternity.js";

export function getInfiniteModeRepeatableUpgradeStartCost(index: number) {
  return Decimal.multiply(10, Decimal.pow(2, index));
}

export function getInfiniteModeRepeatableUpgradeCostScaling() {
  return createDecimal(1.2);
}

export function getInfiniteModeRepeatableUpgradeEffect(level: Decimal) {
  return Decimal.pow(1.1, level);
}
