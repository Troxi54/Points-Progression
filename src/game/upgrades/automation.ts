import type { UpgradeAutomationRules } from "./types";
import { createUpgradeAutomationConditions } from "./utils/create";
import { hasUpgradeById } from "./utils/has";

export const upgradeAutomationRules: UpgradeAutomationRules = [
  {
    condition: ({ player }) => hasUpgradeById(player, "nullith_1"),
    upgrades: {
      reset: "all",
      tier: "all",
    },
  },
  {
    condition: ({ player }) => hasUpgradeById(player, "nullith_2"),
    upgrades: {
      vermyros: "all",
    },
  },
];

export const upgradeAutomationConditions = createUpgradeAutomationConditions(
  upgradeAutomationRules,
);
