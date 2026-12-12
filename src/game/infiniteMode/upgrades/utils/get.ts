import type { InfiniteModeUpgradeId } from "../types";
import { mergeObjects } from "@core/utils/object";
import { infiniteModeUpgradeContainerConfig } from "../data";
import { createInfiniteModeUpgradeVariantIndex } from "./create";

export function getInfiniteModeUpgradeContainerConfig(layerIndex: number) {
  if (layerIndex === 0) return infiniteModeUpgradeContainerConfig.firstLayer;
  if (layerIndex === 1) return infiniteModeUpgradeContainerConfig.secondLayer;

  return infiniteModeUpgradeContainerConfig.otherLayers;
}

export function getInfiniteModeUpgradeConfigs(layerIndex: number) {
  const containerConfig = getInfiniteModeUpgradeContainerConfig(layerIndex);
  const variants = containerConfig.variants;
  const sharedProperties = containerConfig.sharedProperties ?? {};

  const variantIndex = createInfiniteModeUpgradeVariantIndex(layerIndex);
  const variant = variants[variantIndex];

  return variant.map((config, upgradeIndex) => {
    const sharedConfig = sharedProperties[upgradeIndex] ?? {};
    return mergeObjects(sharedConfig, config);
  });
}

export function getInfiniteModeUpgradeConfig({
  layer,
  upgrade,
}: InfiniteModeUpgradeId) {
  return getInfiniteModeUpgradeConfigs(layer)[upgrade - 1];
}
