import type { RepeatableUpgradeBaseConfig } from "@game/repeatableUpgrades/types";
import { capitalizeString } from "@core/utils/string";
import { createInfiniteModeLayerName } from "@game/infiniteMode/utils/create";
import Decimal from "break_eternity.js";
import {
  calculateInfiniteModeRepeatableUpgradeCostScaling,
  calculateInfiniteModeRepeatableUpgradeEffect,
  calculateInfiniteModeRepeatableUpgradeStartCost,
} from "./calculate";

export function createInfiniteModeRepeatableUpgradeConfig(
  index: number,
): RepeatableUpgradeBaseConfig {
  return {
    condition: true,
    startCost: calculateInfiniteModeRepeatableUpgradeStartCost(index),
    costScaling: calculateInfiniteModeRepeatableUpgradeCostScaling(),
    spendCurrency: true,
    effectFormula: (lvl) => calculateInfiniteModeRepeatableUpgradeEffect(lvl),
    maxLevel: Decimal.dInf,
    autobuy: false,
  };
}

export function createInfiniteModeRepeatableUpgradeName(index: number): string {
  return createInfiniteModeLayerName(index);
}

export function formatInfiniteModeRepeatableUpgradeName(index: number): string {
  const name = createInfiniteModeRepeatableUpgradeName(index);

  return capitalizeString(name);
}
