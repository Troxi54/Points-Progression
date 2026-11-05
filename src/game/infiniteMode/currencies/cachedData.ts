import createDecimal from "@core/utils/decimal";

export function getDefaultInfiniteModeCachedCurrency() {
  return {
    gain: createDecimal(0),
    passiveGain: createDecimal(0),
    effect: createDecimal(1),
  };
}

export type InfiniteModeCachedCurrency = ReturnType<
  typeof getDefaultInfiniteModeCachedCurrency
>;
