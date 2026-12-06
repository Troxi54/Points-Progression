import type { Colordx } from "@colordx/core";
import { preserveColorBrightness } from "@core/utils/color";
import {
  createInfiniteModeSeedString,
  randomIntFromSeed,
} from "@core/utils/random";
import { infiniteModeConfig } from "@game/infiniteMode/config";
import { createInfiniteModeCurrencyColors } from "@game/infiniteMode/currencies/utils/color";

export function deriveInfiniteModeRepeatableUpgradeBackgroundColor(
  color: Colordx,
  hueShift: number,
) {
  return color
    .rotate(hueShift)
    .desaturate(0.81407, { relative: true, space: "oklch" })
    .darken(0.65, { relative: true, space: "oklch" });
}

export function createInfiniteModeRepeatableUpgradeColors(index: number) {
  const hueShift = randomIntFromSeed(
    createInfiniteModeSeedString(
      infiniteModeConfig.colorSeed,
      "repeatable-upgrade-background-hue",
      index,
    ),
    -12,
    12,
  );

  return createInfiniteModeCurrencyColors(index).map((color) =>
    deriveInfiniteModeRepeatableUpgradeBackgroundColor(color, hueShift),
  );
}

export function deriveInfiniteModeRepeatableUpgradeEffectColor(color: Colordx) {
  return color
    .desaturate(0.78085, { relative: true, space: "oklch" })
    .lighten(0.12322, { relative: true, space: "oklch" })
    .rotate(11.264, { space: "oklch" });
}

export function createInfiniteModeRepeatableUpgradeEffectColors(index: number) {
  return createInfiniteModeCurrencyColors(index).map((color) =>
    deriveInfiniteModeRepeatableUpgradeEffectColor(color),
  );
}

export function deriveInfiniteModeRepeatableUpgradeHoverColor(color: Colordx) {
  return preserveColorBrightness(
    color,
    color.desaturate(0.58376, {
      relative: true,
      space: "oklch",
    }),
  );
}

export function createInfiniteModeRepeatableUpgradeHoverColors(index: number) {
  return createInfiniteModeCurrencyColors(index).map((color) =>
    deriveInfiniteModeRepeatableUpgradeEffectColor(color),
  );
}
