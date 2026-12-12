import type { ValueGetter } from "@game/player/types";
import type Decimal from "break_eternity.js";

export interface InfiniteModeUpgradeConfig {
  baseCost: Decimal;
  description: ValueGetter<string, [layer: number]>;
}

export interface InfiniteModeUpgradeContainerConfig {
  variants: Partial<InfiniteModeUpgradeConfig>[][];
  sharedProperties?: Record<number, Partial<InfiniteModeUpgradeConfig>>;
}

export interface InfiniteModeUpgradeContainersConfig {
  firstLayer: InfiniteModeUpgradeContainerConfig;
  secondLayer: InfiniteModeUpgradeContainerConfig;
  otherLayers: InfiniteModeUpgradeContainerConfig;
}

export interface InfiniteModeUpgradeId {
  layer: number;
  upgrade: number;
}
