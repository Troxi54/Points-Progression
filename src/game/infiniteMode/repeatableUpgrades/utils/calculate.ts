import createDecimal from "@core/utils/decimal";
import Decimal from "break_eternity.js";
import {
  createInfiniteModeRepeatableUpgradeLossCoefficient,
  createInfiniteModeRepeatableUpgradeScaling,
} from "./gameplay";

export function calculateInfiniteModeRepeatableUpgradeStartCost() {
  return createDecimal(10);
}

export function calculateInfiniteModeRepeatableUpgradeCostScaling(
  index: number,
) {
  const scaling = createInfiniteModeRepeatableUpgradeScaling(index);
  const lossCoefficient =
    createInfiniteModeRepeatableUpgradeLossCoefficient(index);

  return scaling.multiply(lossCoefficient);
}

export function createInfiniteModeRepeatableUpgradeEffectScaling(
  index: number,
) {
  return createInfiniteModeRepeatableUpgradeScaling(index);
}

export function calculateInfiniteModeRepeatableUpgradeEffect(
  index: number,
  level: Decimal,
) {
  const effectScaling = createInfiniteModeRepeatableUpgradeEffectScaling(index);

  return Decimal.pow(effectScaling, level);
}
