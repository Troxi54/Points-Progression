import type { CachedPlayer } from "@game/player/cached/types";
import type { InfiniteModeUpgradeId } from "../types";
import createDecimal, { ceilToNiceNumber } from "@core/utils/decimal";
import { calculateInfiniteModeResetLayerGoal } from "@game/infiniteMode/resetLayers/utils/calculate";
import Decimal from "break_eternity.js";
import { getInfiniteModeUpgradeConfig } from "./get";

export function calculateInfiniteModeUpgradeCost(
  upgradeId: InfiniteModeUpgradeId,
) {
  const layerGoal = calculateInfiniteModeResetLayerGoal(upgradeId.layer);

  const config = getInfiniteModeUpgradeConfig(upgradeId);

  const baseCost = config.baseCost ?? createDecimal(1);

  return baseCost.multiply(layerGoal);
}

export function calculateInfiniteModePermanentUpgradeCost(layerIndex: number) {
  const base = createDecimal(1000);
  const multiplier = Decimal.pow(7.23, layerIndex);

  return ceilToNiceNumber(base.multiply(multiplier), 1);
}

export function calculateInfiniteModeSelectedPermanentUpgradeCost(
  cachedPlayer: CachedPlayer,
) {
  const { selectedUpgradeId } = cachedPlayer.infiniteMode;

  if (!selectedUpgradeId) return null;

  return calculateInfiniteModePermanentUpgradeCost(selectedUpgradeId.layer);
}
