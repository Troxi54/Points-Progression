import type { FlatRepeatableUpgradeContainerConfig } from "./types";
import createDecimal, { decimalSoftcap } from "@core/utils/decimal";
import { objectEntries } from "@core/utils/object";
import { hasNexusLevel } from "@game/features/nexus/utils/has";
import { hasUpgradeById } from "@game/upgrades/utils/has";
import Decimal from "break_eternity.js";
import { createRepeatableUpgradeContainer } from "./utils/create";

const repeatableUpgrades = createRepeatableUpgradeContainer({
  normal: {
    point: {
      name: "Point",
      condition: ({ player }) => !player.enteredAmplivault,
      startCost: createDecimal(10),
      costScaling: createDecimal(1.2),
      currency: "points",
      spendCurrency: ({ player }) => !hasUpgradeById(player, "reset_1"),
      effectFormula: (lvl) => Decimal.pow(1.125, lvl),
      affects: "points",
      autobuy: ({ player }) => hasUpgradeById(player, "reset_2"),
    },
    ampliflux: {
      name: "Ampliflux",
      condition: ({ player }) => hasUpgradeById(player, "tier_4"),
      startCost: createDecimal(10),
      costScaling: createDecimal(1.15),
      currency: "ampliflux",
      spendCurrency: ({ player }) => !hasUpgradeById(player, "tier_5"),
      effectFormula: (lvl) => Decimal.pow(1.1, lvl),
      affects: "ampliflux",
      autobuy: ({ player }) => hasUpgradeById(player, "tier_6"),
    },
    vermyte: {
      name: "Vermyte",
      condition: ({ player }) => hasUpgradeById(player, "vermyros_1"),
      startCost: createDecimal(1),
      costScaling: createDecimal(2),
      currency: "vermytes",
      spendCurrency: ({ player }) => !hasUpgradeById(player, "vermyros_9"),
      effectFormula: (lvl) => Decimal.pow(3, lvl),
      affects: "points",
      autobuy: ({ player }) => hasUpgradeById(player, "vermyros_10"),
    },
    core: {
      name: "Core",
      condition: ({ player }) => player.everMadeCoreReset,
      startCost: createDecimal(10),
      costScaling: createDecimal(10),
      currency: "cores",
      spendCurrency: ({ player }) => !hasUpgradeById(player, "nullith_1"),
      effectFormula: (lvl) =>
        Decimal.pow(1.1, decimalSoftcap(lvl, 40, 0.0002, "multiplier")),
      maxLevel: ({ player }) =>
        hasNexusLevel(player, 14) ? null : createDecimal(40),
      affects: "Best Points effect",
      autobuy: ({ player }) => hasUpgradeById(player, "nullith_4"),
    },
    beneflux: {
      name: "Beneflux",
      condition: ({ player }) => player.everLeftAntinefit,
      startCost: createDecimal(1),
      costScaling: createDecimal(10),
      currency: "beneflux",
      effectFormula: (lvl) => Decimal.divide(1, Decimal.pow(10, lvl)),
      affects: "Best run time",
    },
    nullith: {
      name: "Nullith",
      condition: ({ player }) => player.everLeftAntinefit,
      startCost: createDecimal("1e44"),
      costScaling: createDecimal(3),
      currency: "madeNullithResets",
      effectFormula: (lvl) => Decimal.pow(2, lvl),
      affects: "beneflux",
    },
  },
  sliph: {
    dertoint: {
      name: "Dertoint",
      startCost: createDecimal(0.1),
      costScaling: createDecimal(10),
      currency: "dertoints",
      spendCurrency: ({ player }) => !hasUpgradeById(player, "dertoint_4"),
      effectFormula: (lvl) => Decimal.pow(2.35, lvl),
      affects: "dertoints",
      autobuy: ({ player }) => hasUpgradeById(player, "mallirt_4"),
    },
    amplivoid: {
      name: "Amplivoid",
      startCost: createDecimal(10),
      costScaling: createDecimal(9),
      currency: "amplivoid",
      spendCurrency: ({ player }) => !hasUpgradeById(player, "level_5"),
      effectFormula: (lvl) => Decimal.pow(2, lvl),
      affects: "dertoints",
      autobuy: ({ player }) => hasUpgradeById(player, "level_6"),
    },
  },
});

export default repeatableUpgrades;

export const flatRepeatableUpgrades =
  {} as FlatRepeatableUpgradeContainerConfig;

function buildFlatRepeatableUpgrades() {
  for (const container of Object.values(repeatableUpgrades)) {
    for (const [key, upgrade] of objectEntries(container)) {
      flatRepeatableUpgrades[key] = upgrade;
    }
  }
}

buildFlatRepeatableUpgrades();
