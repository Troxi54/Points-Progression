import type { CurrencyId } from "@game/currencies/types";
import type { DecimalSource } from "break_eternity.js";
import type { ReactNode } from "react";
import type { EffectFormatMode } from "./types";
import createDecimal from "@core/utils/decimal";
import {
  formatCurrencyName,
  formatCurrencyNameEmptyless,
} from "@game/currencies/utils/format";
import Pow from "@ui/components/base/Pow";
import symbols from "@ui/symbols";
import Decimal from "break_eternity.js";
import pluralize from "pluralize";
import { formatNumber, formatNumberGeneration } from "./number";

export function formatEffectSingular(
  effect: DecimalSource,
  affects: string,
  mode: EffectFormatMode = "multiply",
) {
  const decimalEffect = createDecimal(effect);
  const formattedEffect = formatNumber(decimalEffect);

  if (mode === "pow") {
    return (
      <>
        {affects}
        <Pow>{formattedEffect}</Pow>
      </>
    );
  }

  const affectsLabel = affects && ` ${affects}`;

  if (mode === "multiply") {
    const absEffect = decimalEffect.abs();

    if (absEffect.lessThan(1) && absEffect.greaterThan(0)) {
      return `${symbols.divide}${formatNumber(Decimal.divide(1, decimalEffect))}${affectsLabel}`;
    }

    return `${symbols.multiply}${formattedEffect}${affectsLabel}`;
  }

  if (mode === "generate") {
    return `${formatNumberGeneration(decimalEffect)}${affectsLabel}`;
  }

  const isNegative = decimalEffect.lessThan(0);
  const sign = isNegative ? "-" : "+";

  return `${sign}${formattedEffect}${affectsLabel}`;
}

export function formatEffect(
  effect: DecimalSource,
  affects: string,
  mode: EffectFormatMode = "multiply",
): ReactNode {
  return formatEffectSingular(effect, pluralize(affects), mode);
}

export function formatEffectOnCurrency(
  effect: DecimalSource,
  affects: CurrencyId,
  mode: EffectFormatMode = "multiply",
) {
  let currencyName = formatCurrencyName(affects);
  if (!currencyName && mode === "pow") {
    currencyName = formatCurrencyNameEmptyless(affects);
  }

  return formatEffect(effect, currencyName, mode);
}
