import type { InfiniteModeUpgradeContainerConfig } from "./types";
import { formatTime } from "@core/format/time";
import createDecimal from "@core/utils/decimal";
import {
  formatInfiniteModeCurrencyNameEmptyless,
  formatInfiniteModeCurrencyNamePlural,
} from "../currencies/utils/format";
import { formatInfiniteModeRepeatableUpgradeFullName } from "../repeatableUpgrades/utils/create";
import { calculateInfiniteModeResetLayerBestRunLimit } from "../resetLayers/utils/calculate";
import { formatInfiniteModeLayerName } from "../utils/create";

export const infiniteModeUpgradeContainerConfig: InfiniteModeUpgradeContainerConfig =
  {
    firstLayer: [
      {
        baseCost: createDecimal(1e8),
        description: (_, layer) =>
          `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)}`,
      },
      {
        baseCost: createDecimal(1e9),
        description: (_, layer) =>
          `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)}`,
      },
    ],
    secondLayer: [
      {
        baseCost: createDecimal(10),
        description: (_, layer) =>
          `Prevents ${formatInfiniteModeLayerName(layer - 1)} upgrades from spending ${formatInfiniteModeCurrencyNamePlural(0)}`,
      },
      {
        baseCost: createDecimal(100),
        description: (_, layer) =>
          `Keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 1`,
      },
      {
        baseCost: createDecimal(1000),
        description: (_, layer) =>
          `Keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 2`,
      },
      {
        baseCost: createDecimal(10000),
        description: (_, layer) =>
          `Unlocks ${formatInfiniteModeCurrencyNameEmptyless(layer)} and maintains ${formatTime(calculateInfiniteModeResetLayerBestRunLimit())} ${formatInfiniteModeLayerName(layer - 1)} best run time`,
      },
      {
        baseCost: createDecimal(1e9),
        description: (_, layer) =>
          `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)}`,
      },
      {
        baseCost: createDecimal(1e10),
        description: (_, layer) =>
          `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)}`,
      },
    ],
    otherLayers: [
      {
        baseCost: createDecimal(10),
        description: (_, layer) =>
          `Prevents all previous upgrades from spending ${formatInfiniteModeCurrencyNamePlural(0)} and keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 1`,
      },
      {
        baseCost: createDecimal(100),
        description: (_, layer) =>
          `Keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 2`,
      },
      {
        baseCost: createDecimal(1000),
        description: (_, layer) =>
          `Keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 3`,
      },
      {
        baseCost: createDecimal(10000),
        description: (_, layer) =>
          `Unlocks ${formatInfiniteModeCurrencyNameEmptyless(layer)}, maintains ${formatTime(calculateInfiniteModeResetLayerBestRunLimit())} ${formatInfiniteModeLayerName(layer - 1)} best run time, and keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 4`,
      },
      {
        baseCost: createDecimal(1e9),
        description: (_, layer) =>
          `Prevents ${formatInfiniteModeRepeatableUpgradeFullName(layer)} from spending ${formatInfiniteModeCurrencyNamePlural(layer)} and keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 5`,
      },
      {
        baseCost: createDecimal(1e10),
        description: (_, layer) =>
          `Automates ${formatInfiniteModeRepeatableUpgradeFullName(layer)} and keeps ${formatInfiniteModeLayerName(layer - 1)} Upgrade 6`,
      },
    ],
  };
