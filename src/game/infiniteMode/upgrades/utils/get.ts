import { infiniteModeUpgradeContainerConfig } from "../data";

export function getInfiniteModeUpgradeConfigs(layerIndex: number) {
  if (layerIndex === 0) return infiniteModeUpgradeContainerConfig.firstLayer;
  if (layerIndex === 1) return infiniteModeUpgradeContainerConfig.secondLayer;

  return infiniteModeUpgradeContainerConfig.otherLayers;
}

export function getInfiniteModeUpgradeConfig(
  layerIndex: number,
  upgradeNumber: number,
) {
  return getInfiniteModeUpgradeConfigs(layerIndex)[upgradeNumber - 1];
}
