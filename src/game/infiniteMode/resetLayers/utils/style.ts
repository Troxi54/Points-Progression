import type { Colordx } from "@colordx/core";
import {
  createInfiniteModeSeedString,
  randomIntFromSeed,
} from "@core/utils/random";
import { infiniteModeConfig } from "@game/infiniteMode/config";
import { createInfiniteModeLayerColors } from "@game/infiniteMode/utils/color";

export function deriveInfiniteModeResetLayerColor(color: Colordx) {
  return color
    .darken(0.1582, { relative: true, space: "oklch" })
    .desaturate(0.366, { relative: true, space: "oklch" });
}

export function createInfiniteModeResetLayerColors(index: number) {
  return createInfiniteModeLayerColors(index).map((color) =>
    deriveInfiniteModeResetLayerColor(color),
  );
}

export function createInfiniteModeResetLayerGradientAngle(
  index: number,
): number {
  return randomIntFromSeed(
    createInfiniteModeSeedString(
      infiniteModeConfig.colorSeed,
      "gradient-angle",
      index,
    ),
    5,
    90,
  );
}

export function createInfiniteModeResetLayerShortNameGradientAngle(
  index: number,
): number {
  return randomIntFromSeed(
    createInfiniteModeSeedString(
      infiniteModeConfig.colorSeed,
      "short-name-gradient-angle",
      index,
    ),
    0,
    359,
  );
}
