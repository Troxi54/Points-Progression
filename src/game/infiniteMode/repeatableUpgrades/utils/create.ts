import type { RepeatableUpgradeBaseConfig } from "@game/repeatableUpgrades/types";
import createDecimal from "@core/utils/decimal";
import Decimal from "break_eternity.js";

export function createInfiniteModeRepeatableUpgradeConfig(
  index: number,
): RepeatableUpgradeBaseConfig {
  return {
    condition: true,
    startCost: Decimal.multiply(10, Decimal.pow(2, index)),
    costScaling: createDecimal(1.2),
    spendCurrency: true,
    effectFormula: (level) => Decimal.pow(1.1, level),
    maxLevel: Decimal.dInf,
    autobuy: false,
  };
}
