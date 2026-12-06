import type Decimal from "break_eternity.js";
import createDecimal from "@core/utils/decimal";
import {
  createInfiniteModeSeedString,
  randomFromSeed,
} from "@core/utils/random";
import { infiniteModeConfig } from "@game/infiniteMode/config";
import { infiniteModeRepeatableUpgradesConfig } from "../config";

export function createInfiniteModeRepeatableUpgradeLossCoefficient(
  index: number,
): Decimal {
  if (index === 0)
    return createDecimal(
      infiniteModeRepeatableUpgradesConfig.mainRepeatableUpgradeLossCoefficient,
    );

  const MIN_COEFFICIENT = 1.03;
  const MAX_COEFFICIENT = 1.5;

  const roll = randomFromSeed(
    createInfiniteModeSeedString(
      infiniteModeConfig.gameplaySeed,
      "repeatable-upgrade-loss-coefficient",
      index,
    ),
  );

  const value =
    MIN_COEFFICIENT + roll ** 8 * (MAX_COEFFICIENT - MIN_COEFFICIENT);

  return createDecimal(value);
}

export function createInfiniteModeRepeatableUpgradeScaling(
  index: number,
): Decimal {
  if (index === 0)
    return createDecimal(
      infiniteModeRepeatableUpgradesConfig.mainRepeatableUpgradeScaling,
    );

  const MIN_SCALING = 1.05;
  const MAX_SCALING = 20;

  const roll = randomFromSeed(
    createInfiniteModeSeedString(
      infiniteModeConfig.gameplaySeed,
      "repeatable-upgrade-scaling",
      index,
    ),
  );

  const value = MIN_SCALING + roll ** 12 * (MAX_SCALING - MIN_SCALING);

  return createDecimal(value);
}
