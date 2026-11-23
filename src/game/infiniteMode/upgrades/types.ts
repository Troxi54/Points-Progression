import type { ValueGetter } from "@game/player/types";
import type Decimal from "break_eternity.js";

export interface InfiniteModeUpgradeConfig {
  baseCost: Decimal;
  description: ValueGetter<string, [layer: number]>;
}

export type InfiniteModeUpgradeConfigs = InfiniteModeUpgradeConfig[];

export interface InfiniteModeUpgradeContainerConfig {
  firstLayer: InfiniteModeUpgradeConfigs;
  secondLayer: InfiniteModeUpgradeConfigs;
  otherLayers: InfiniteModeUpgradeConfigs;
}
