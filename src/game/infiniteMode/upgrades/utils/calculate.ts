import createDecimal from "@core/utils/decimal";
import { calculateInfiniteModeResetLayerGoal } from "@game/infiniteMode/resetLayers/utils/calculate";
import { getInfiniteModeUpgradeConfig } from "./get";

export function calculateInfiniteModeUpgradeCost(
  layerIndex: number,
  upgradeNumber: number,
) {
  const layerGoal = calculateInfiniteModeResetLayerGoal(layerIndex);

  const config = getInfiniteModeUpgradeConfig(layerIndex, upgradeNumber);

  const baseCost = config.baseCost ?? createDecimal(1);

  return baseCost.multiply(layerGoal);
}
