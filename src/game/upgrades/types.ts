import type { CurrencyId } from "@game/currencies/types";
import type { DimensionId } from "@game/dimensions/ids";
import type { MergedPlayer } from "@game/player/merged/types";
import type { BooleanGetter } from "@game/player/types";
import type { ResetLayerId } from "@game/resetLayers/ids";
import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type { DecimalSource } from "break_eternity.js";
import type Decimal from "break_eternity.js";
import type { UpgradeContainerId } from "./ids";

export type UpgradeId<
  C extends UpgradeContainerId = UpgradeContainerId,
  N extends number = number,
> = `${C}_${N}`;

export type UpgradeTargets = Partial<
  Record<UpgradeContainerId, readonly number[] | "all">
>;

export interface UpgradeConfig {
  id: UpgradeId;
  previousUpgradeId?: UpgradeId;
  /**
   * Note: this function should return selections for the `usePlayer` hook
   * to re-render the upgrade's component. Subscribe only to properties that affect
   * the visual state (for example, ones used in `description` or `show`, if those
   * are functions).
   *
   * You don't need to include properties used in `takesCurrency`, since it's only
   * evaluated when purchasing the upgrade - the purchase logic already uses the
   * latest player state via `getState()`.
   */
  playerSelector?: PlayerSelectorFn;
  name?: string | "auto";
  description: string | ((state: MergedPlayer) => string);
  cost: DecimalSource;
  currency?: CurrencyId;
  spendCurrency?: BooleanGetter;
  forceShow?: BooleanGetter;
  keeps?: UpgradeTargets | null;
}

export interface BuiltUpgradeConfig extends UpgradeConfig {
  cost: Decimal;
}

export interface UpgradeContainerConfig {
  id: UpgradeContainerId;
  dimensionId?: DimensionId;
  resetsBy?: ResetLayerId | null;
  name?: string | "auto" | ((state: MergedPlayer) => string);
  playerSelector?: PlayerSelectorFn;
  spendCurrency?: BooleanGetter;
  currency?: CurrencyId;
  forceShow?: BooleanGetter;
  upgrades: UpgradeConfig[];
}

export type UpgradeContainersConfig = UpgradeContainerConfig[];

export type UpgradeContainersConfigById = Record<
  UpgradeContainerId,
  UpgradeContainerConfig
>;

export interface BuiltUpgradeContainerConfig extends UpgradeContainerConfig {
  upgrades: BuiltUpgradeConfig[];
}

export type UpgradeCollection = Partial<Record<UpgradeContainerId, number[]>>;

export type UpgradesFlags<T extends UpgradeCollection> = {
  [
    K in keyof T as T[K] extends readonly (infer N)[]
      ? N extends number
        ? `${K & string}_${N}`
        : never
      : never
  ]: boolean;
};

export interface UpgradeAutomationRule {
  condition: BooleanGetter;
  upgrades: UpgradeTargets;
}

export type UpgradeAutomationRules = UpgradeAutomationRule[];

export type UpgradeAutomationConditions = Partial<
  Record<UpgradeId, BooleanGetter[]>
>;
