import createDecimal from "@core/utils/decimal";
import Decimal from "break_eternity.js";

export function calculateInfiniteModeCurrencyGain() {
  return createDecimal(1);
}

export function calculateInfiniteModeCurrencyEffect(
  index: number,
  value: Decimal,
) {
  if (index === 0) return createDecimal(1);
  return Decimal.pow(2, value.log10().max(0).plus(1));
}
