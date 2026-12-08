import type {
  BuiltUpgradeContainerConfig,
  UpgradeAutomationConditions,
  UpgradeAutomationRules,
  UpgradeContainerConfig,
  UpgradeContainersConfig,
  UpgradeContainersConfigById,
  UpgradeId,
} from "@game/upgrades/types";
import createDecimal from "@core/utils/decimal";
import {
  objectEntries,
  objectFromEntries,
  objectKeys,
} from "@core/utils/object";
import { upgradeContainersById } from "../data";
import { createUpgradeId } from "./id";

export function createUpgradeContainerConfig(
  upgradeContainer: UpgradeContainerConfig,
): BuiltUpgradeContainerConfig {
  upgradeContainer.upgrades.forEach((upgrade) => {
    upgrade.cost = createDecimal(upgrade.cost);
  });
  return upgradeContainer as BuiltUpgradeContainerConfig;
}

export function createUpgradeContainersById(
  upgradeContainers: UpgradeContainersConfig,
) {
  return objectFromEntries(
    upgradeContainers.map((container) => [container.id, container]),
  );
}

export function createUpgradesKeptByUpgrades(
  upgrades: UpgradeContainersConfigById,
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

export function createUpgradeAutomationConditions(
  rules: UpgradeAutomationRules,
): UpgradeAutomationConditions {
  const conditions: UpgradeAutomationConditions = {};

  for (const { condition, upgrades } of rules) {
    for (const [containerId, upgradeIds] of objectEntries(upgrades)) {
      if (!upgradeIds) continue;

      const container = upgradeContainersById[containerId];

      const ids =
        upgradeIds === "all"
          ? container.upgrades.map(({ id }) => id)
          : upgradeIds.map((number) => createUpgradeId(containerId, number));

      for (const id of ids) {
        (conditions[id] ??= []).push(condition);
      }
    }
  }

  return conditions;
}
