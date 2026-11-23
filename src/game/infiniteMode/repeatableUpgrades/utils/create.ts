import type { RepeatableUpgradeBaseConfig } from "@game/repeatableUpgrades/types";
import { capitalizeString } from "@core/utils/string";
import { createInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/create";
import Decimal from "break_eternity.js";
import {
  calculateInfiniteModeRepeatableUpgradeCostScaling,
  calculateInfiniteModeRepeatableUpgradeEffect,
  calculateInfiniteModeRepeatableUpgradeStartCost,
} from "./calculate";
import {
  shouldAutoBuyInfiniteModeRepeatableUpgrade,
  shouldInfiniteModeRepeatableUpgradeSpendCurrency,
} from "./is";

export function createInfiniteModeRepeatableUpgradeConfig(
  index: number,
): RepeatableUpgradeBaseConfig {
  return {
    condition: true,
    startCost: calculateInfiniteModeRepeatableUpgradeStartCost(index),
    costScaling: calculateInfiniteModeRepeatableUpgradeCostScaling(),
    spendCurrency: (mergedPlayer) =>
      shouldInfiniteModeRepeatableUpgradeSpendCurrency(mergedPlayer, index),
    effectFormula: (lvl) => calculateInfiniteModeRepeatableUpgradeEffect(lvl),
    maxLevel: Decimal.dInf,
    autobuy: (mergedPlayer) =>
      shouldAutoBuyInfiniteModeRepeatableUpgrade(mergedPlayer, index),
  };
}

export function createInfiniteModeRepeatableUpgradeName(index: number): string {
  return createInfiniteModeCurrencyName(index);
}

export function formatInfiniteModeRepeatableUpgradeName(index: number): string {
  const name = createInfiniteModeRepeatableUpgradeName(index);

  return capitalizeString(name);
}

export function formatInfiniteModeRepeatableUpgradeFullName(
  index: number,
): string {
  const name = formatInfiniteModeRepeatableUpgradeName(index);

  return `${name} Upgrade`;
}
