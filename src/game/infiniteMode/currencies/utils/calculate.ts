import type { MergedPlayer } from "@game/player/merged/types";
import createDecimal from "@core/utils/decimal";
import { calculateInfiniteModeRepeatableUpgradeEffect } from "@game/infiniteMode/repeatableUpgrades/utils/calculate";
import Decimal from "break_eternity.js";

export function calculateInfiniteModeCurrencyGain(
  { player }: MergedPlayer,
  index: number,
) {
  const layer = player.infiniteMode.layers[index];

  const repeatableUpgradeLvl = layer.repeatableUpgradeLvl;

  return calculateInfiniteModeRepeatableUpgradeEffect(repeatableUpgradeLvl);
}

export function calculateInfiniteModeCurrencyEffect(
  index: number,
  value: Decimal,
) {
  if (index === 0) return createDecimal(1);
  return Decimal.pow(2, value.log10().max(0).plus(1));
}
