import type { EffectMode } from "@core/types/effect";
import type { DecimalKeys } from "@core/types/keys";
import type { LiteralUnion } from "@core/types/string";
import type { DimensionId } from "@game/dimensions/ids";
import type { Player } from "@game/player/schemas";
import type { BooleanGetter, ValueGetter } from "@game/player/types";
import type { ReactNode } from "react";
import type { CachedCurrency } from "./cachedData";

export type CurrencyId = DecimalKeys<
  Pick<
    Player,
    | "points"
    | "madeTierTimes"
    | "ampliflux"
    | "vermytes"
    | "vermora"
    | "energyReactors"
    | "energy"
    | "cores"
    | "darkEnergy"
    | "madeNullithResets"
    | "nullions"
    | "dertoints"
    | "mallirtTotalDertoints"
    | "cappergy"
    | "score"
    | "XP"
    | "nux"
    | "amplivoid"
    | "xagytes"
    | "xagoraDertoints"
    | "xagoraPoints"
    | "xagoraNullithResets"
    | "xagoraNux"
    | "antiPoints"
    | "beneflux"
    | "shards"
  >
>;

export interface CurrencyConfig<PE extends boolean = false> {
  dimensionId: DimensionId | null;
  layer: number | null;
  infiniteMode: boolean;
  name: string | null | undefined;
  passiveGainWorks: BooleanGetter;
  affects:
    | Partial<
        Record<
          LiteralUnion<CurrencyId>,
          PE extends true ? Partial<CurrencyEffectData> : CurrencyEffectData
        >
      >
    | CurrencyId
    | null;
  effectMode: EffectMode;
  effectWorks: BooleanGetter;
}

export interface CurrencyEffectData {
  mode?: EffectMode;
  works: BooleanGetter;
}

export type CurrencyContainerConfig = Record<CurrencyId, CurrencyConfig>;

export type PartialCurrencyConfig = Partial<CurrencyConfig<true>>;
export type PartialCurrencyContainerConfig = Record<
  CurrencyId,
  PartialCurrencyConfig
>;

export type CachedCurrencyPropSelection<
  C extends CurrencyId,
  P extends keyof CachedCurrency,
> = `cachedCurrency_${C}_${P}`;

export type CachedCurrencyEffectSelection<
  C extends CurrencyId,
  EC extends CurrencyId,
> = `cachedCurrency_${C}_effect_${EC}`;

export type PinnedCurrencyId = "points" | "dertoints" | "pints";

export interface PinnedCurrencyConfig {
  id: PinnedCurrencyId;
  condition: BooleanGetter;
  label: ValueGetter<ReactNode>;
}

export type PinnedCurrencyConfigs = PinnedCurrencyConfig[];

export type PinnedCurrencyConfigsById = Record<
  PinnedCurrencyId,
  PinnedCurrencyConfig
>;

export interface PinnedCurrencyVisibility {
  isVisible: boolean;
  shouldAnimate: boolean;
}
