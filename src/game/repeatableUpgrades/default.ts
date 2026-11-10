import type { RepeatableUpgradeConfig } from "./types";
import createDecimal from "@core/utils/decimal";
import Decimal from "break_eternity.js";

export default function getDefaultRepeatableUpgrade(): RepeatableUpgradeConfig {
  return {
    name: "",
    condition: true,
    startCost: createDecimal(10),
    costScaling: createDecimal(2),
    currency: "points",
    spendCurrency: true,
    effectFormula: (lvl) => Decimal.pow(1.5, lvl),
    affects: "points",
    maxLevel: null,
    autobuy: false,
  };
}

export function getDefaultRepeatableUpgradeLevel() {
  return createDecimal(0);
}
