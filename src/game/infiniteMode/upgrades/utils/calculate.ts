import { calculateInfiniteModeResetLayerGoal } from "@game/infiniteMode/resetLayers/utils/calculate";
import Decimal from "break_eternity.js";
import { getInfiniteModeUpgradeConfig } from "./get";

export function calculateInfiniteModeUpgradeCostMultiplier(layer: number) {
  return Decimal.pow(2, layer);
}

export function calculateInfiniteModeUpgradeCost(
  layerIndex: number,
  upgradeNumber: number,
) {
  const multiplier = calculateInfiniteModeUpgradeCostMultiplier(layerIndex);
  const layerGoal = calculateInfiniteModeResetLayerGoal(layerIndex);

  const config = getInfiniteModeUpgradeConfig(layerIndex, upgradeNumber);

  return config.baseCost.multiply(layerGoal).multiply(multiplier);
}
