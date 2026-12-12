import type { InfiniteModeUpgradeContainersConfig } from "./types";
import { formatTime } from "@core/format/time";
import createDecimal from "@core/utils/decimal";
import {
  formatInfiniteModeCurrencyNameEmptyless,
  formatInfiniteModeCurrencyNamePlural,
} from "../currencies/utils/format";
import { formatInfiniteModeRepeatableUpgradeFullName } from "../repeatableUpgrades/utils/create";
import { calculateInfiniteModeResetLayerBestRunLimit } from "../resetLayers/utils/calculate";
import { formatInfiniteModeLayerName } from "../utils/name";
import { formatInfiniteModeUpgradeName } from "./utils/name";

export const infiniteModeUpgradeContainerConfig: InfiniteModeUpgradeContainersConfig =
  {
    firstLayer: {
      variants: [
        [
          {
            baseCost: createDecimal(1e6),
            description: (_, layer) =>
              `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)}`,
          },
          {
            baseCost: createDecimal(1e7),
            description: (_, layer) =>
              `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)}`,
          },
        ],
      ],
    },
    secondLayer: {
      variants: [
        [
          {
            baseCost: createDecimal(100000),
            description: (_, layer) =>
              `Prevents ${formatInfiniteModeLayerName(layer - 1)} upgrades from spending ${formatInfiniteModeCurrencyNamePlural(0)}`,
          },
          {
            baseCost: createDecimal(1e7),
            description: (_, layer) =>
              `Keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 1`,
          },
          {
            baseCost: createDecimal(1e9),
            description: (_, layer) =>
              `Keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 2`,
          },
          {
            baseCost: createDecimal(1e12),
            description: (_, layer) =>
              `Unlocks ${formatInfiniteModeCurrencyNameEmptyless(layer)} and maintains ${formatTime(calculateInfiniteModeResetLayerBestRunLimit())} ${formatInfiniteModeLayerName(layer - 1)} best run time`,
          },
          {
            baseCost: createDecimal(1e14),
            description: (_, layer) =>
              `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)}`,
          },
          {
            baseCost: createDecimal(1e15),
            description: (_, layer) =>
              `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)}`,
          },
        ],
      ],
    },
    otherLayers: {
      variants: [
        [
          {
            description: (_, layer) =>
              `Prevents all previous upgrades from spending ${formatInfiniteModeCurrencyNamePlural(0)} and keeps ${formatInfiniteModeUpgradeName({ layer: layer - 1, upgrade: 1 })}`,
          },
          {
            description: (_, layer) =>
              `Automates all upgrades from previous layers and keeps ${formatInfiniteModeUpgradeName({ layer: layer - 1, upgrade: 2 })}`,
          },
          {
            description: (_, layer) =>
              `Keeps ${formatInfiniteModeUpgradeName({ layer: layer - 1, upgrade: 3 })}`,
          },
          {
            description: (_, layer) =>
              `Unlocks ${formatInfiniteModeCurrencyNameEmptyless(layer)}, maintains ${formatTime(calculateInfiniteModeResetLayerBestRunLimit())} ${formatInfiniteModeLayerName(layer - 1)} best run time, and keeps ${formatInfiniteModeUpgradeName({ layer: layer - 1, upgrade: 4 })}`,
          },
          {
            description: (_, layer) =>
              `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)} and keeps ${formatInfiniteModeUpgradeName({ layer: layer - 1, upgrade: 5 })}`,
          },
          {
            description: (_, layer) =>
              `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)} and keeps ${formatInfiniteModeUpgradeName({ layer: layer - 1, upgrade: 6 })}`,
          },
        ],
        [
          {
            description: () =>
              `Prevents all previous upgrades from spending ${formatInfiniteModeCurrencyNamePlural(0)} and automates all upgrades from previous layers`,
          },
          {
            description: (_, layer) =>
              `Keeps ${formatInfiniteModeLayerName(layer - 1)} upgrades 1-2`,
          },
          {
            description: (_, layer) =>
              `Maintains ${formatTime(calculateInfiniteModeResetLayerBestRunLimit())} ${formatInfiniteModeLayerName(layer - 1)} best run time and keeps ${formatInfiniteModeLayerName(layer - 1)} upgrades 3-4`,
          },
          {
            description: (_, layer) =>
              `Unlocks ${formatInfiniteModeCurrencyNameEmptyless(layer)} and keeps ${formatInfiniteModeLayerName(layer - 1)} upgrades 5-6`,
          },
          {
            description: (_, layer) =>
              `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)}`,
          },
          {
            description: (_, layer) =>
              `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)}`,
          },
        ],
        [
          {
            description: (_, layer) =>
              `Prevents all previous upgrades from spending ${formatInfiniteModeCurrencyNamePlural(0)} and keeps ${formatInfiniteModeLayerName(layer - 1)} upgrades 1-2`,
          },
          {
            description: (_, layer) =>
              `Maintains ${formatTime(calculateInfiniteModeResetLayerBestRunLimit())} ${formatInfiniteModeLayerName(layer - 1)} best run time`,
          },
          {
            description: (_, layer) =>
              `Automates all upgrades from previous layers and keeps ${formatInfiniteModeLayerName(layer - 1)} upgrades 3-4`,
          },
          {
            description: (_, layer) =>
              `Unlocks ${formatInfiniteModeCurrencyNameEmptyless(layer)} and keeps ${formatInfiniteModeLayerName(layer - 1)} upgrades 5-6`,
          },
          {
            description: (_, layer) =>
              `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)}`,
          },
          {
            description: (_, layer) =>
              `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)}`,
          },
        ],
      ],
      sharedProperties: {
        0: {
          baseCost: createDecimal(10000),
        },
        1: {
          baseCost: createDecimal(1e6),
        },
        2: {
          baseCost: createDecimal(1e8),
        },
        3: {
          baseCost: createDecimal(1e10),
        },
        4: {
          baseCost: createDecimal(1e12),
        },
        5: {
          baseCost: createDecimal(1e13),
        },
      },
    },
  };
