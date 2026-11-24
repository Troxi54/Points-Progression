import type {
  BuiltUpgradeContainerConfig,
  UpgradeContainerConfig,
  UpgradeContainersConfig,
  UpgradeId,
} from "@game/upgrades/types";
import createDecimal from "@core/utils/decimal";
import { objectEntries, objectKeys } from "@core/utils/object";

export function createUpgradeContainerConfig(
  upgradeContainer: UpgradeContainerConfig,
): BuiltUpgradeContainerConfig {
  upgradeContainer.upgrades.forEach((upgrade) => {
    upgrade.cost = createDecimal(upgrade.cost);
  });
  return upgradeContainer as BuiltUpgradeContainerConfig;
}

export function createUpgradesKeptByUpgrades(
  upgrades: UpgradeContainersConfig,
) {
  const result: Partial<Record<UpgradeId, UpgradeId[]>> = {};

  function append(upgradeId: UpgradeId, keptBy: UpgradeId) {
    (result[upgradeId] ??= []).push(keptBy);
  }

  for (const containerId of objectKeys(upgrades)) {
    const container = upgrades[containerId];

    for (const upgrade of container.upgrades) {
      const { keeps, id } = upgrade;
      if (!keeps) continue;

      for (const [targetContainerId, targetNumbers] of objectEntries(keeps)) {
        if (!targetNumbers) continue;

        const targetUpgrades = upgrades[targetContainerId].upgrades;

        if (targetNumbers === "all") {
          for (const targetUpgrade of targetUpgrades) {
            append(targetUpgrade.id, id);
          }

          continue;
        }

        for (const number of targetNumbers) {
          const targetUpgrade = targetUpgrades[number - 1];
          if (!targetUpgrade) continue;

          append(targetUpgrade.id, id);
        }
      }
    }
  }

  return result;
}
