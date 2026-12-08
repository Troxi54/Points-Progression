import type { CurrencyId } from "@game/currencies/types";
import type { DimensionId } from "@game/dimensions/ids";
import type {
  UpgradeConfig,
  UpgradeContainerConfig,
} from "@game/upgrades/types";
import type { UpgradeContainerId } from "../ids";
import { upgradeContainersById } from "../data";

export function getUpgradeCurrency(
  upgradeConfig: UpgradeConfig,
  containerData: UpgradeContainerConfig,
): CurrencyId {
  return upgradeConfig.currency ?? containerData.currency ?? "points";
}

export function getUpgradeKeeps(
  upgradeConfig: UpgradeConfig,
): UpgradeConfig["keeps"] {
  return upgradeConfig.keeps ?? null;
}

export function getUpgradeContainerDimensionId(
  upgradeContainerConfig: UpgradeContainerConfig,
): DimensionId {
  return upgradeContainerConfig.dimensionId ?? "normal";
}

export function getUpgradeContainerResetsBy(
  upgradeContainerConfig: UpgradeContainerConfig,
): UpgradeContainerConfig["resetsBy"] {
  return upgradeContainerConfig.resetsBy ?? null;
}

export function getUpgradeContainerConfig(id: UpgradeContainerId) {
  return upgradeContainersById[id];
}

export function getUpgradeConfig(
  containerId: UpgradeContainerId,
  upgradeNumber: number,
) {
  const containerConfig = getUpgradeContainerConfig(containerId);
  const index = upgradeNumber - 1;

  return containerConfig.upgrades[index];
}
