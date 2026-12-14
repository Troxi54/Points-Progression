import type { Colordx } from "@colordx/core";
import {
  createInfiniteModeSeedString,
  randomIntFromSeed,
} from "@core/utils/random";
import { infiniteModeConfig } from "@game/infiniteMode/config";
import { createInfiniteModeLayerColors } from "@game/infiniteMode/utils/color";

export function createInfiniteModeCurrencyColors(index: number) {
  const layerIndex =
    index > 0 ? index : index + infiniteModeConfig.mainCurrencyColorLayerShift;

  const seed = createInfiniteModeSeedString(
    infiniteModeConfig.colorSeed,
    "currency-hue",
    index,
  );
  const hueShift = randomIntFromSeed(seed, -30, 30);

  return createInfiniteModeLayerColors(layerIndex).map((color) => {
    return color.rotate(hueShift);
  });
}

export function deriveInfiniteModeCurrencyBackgroundColor(color: Colordx) {
  return color
    .desaturate(0.6679, { relative: true, space: "oklch" })
    .darken(0.63, { relative: true, space: "oklch" });
}

export function createInfiniteModeCurrencyBackgroundColors(index: number) {
  return createInfiniteModeCurrencyColors(index).map((color) =>
    deriveInfiniteModeCurrencyBackgroundColor(color),
  );
}

export function deriveInfiniteModeCurrencyEffectColor(color: Colordx) {
  return color.darken(0.29089, { relative: true, space: "oklch" });
}

export function createInfiniteModeCurrencyEffectColors(index: number) {
  return createInfiniteModeCurrencyColors(index).map((color) =>
    deriveInfiniteModeCurrencyEffectColor(color),
  );
}
