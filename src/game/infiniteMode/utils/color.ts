import { Colordx } from "@colordx/core";
import {
  createInfiniteModeSeedString,
  randomIntFromSeed,
} from "@core/utils/random";
import { infiniteModeConfig } from "../config";

export function createInfiniteModeLayerColor(
  index: number,
  colorIndex: number,
  brightness: number,
  seed: number = infiniteModeConfig.colorSeed,
) {
  const baseSeed = [seed, "layer", index, colorIndex] as const;

  const r = randomIntFromSeed(
    createInfiniteModeSeedString(...baseSeed, "r"),
    0,
    255,
  );
  const g = randomIntFromSeed(
    createInfiniteModeSeedString(...baseSeed, "g"),
    0,
    255,
  );
  const b = randomIntFromSeed(
    createInfiniteModeSeedString(...baseSeed, "b"),
    0,
    255,
  );

  const max = Math.max(r, g, b);

  return new Colordx({
    r: Math.round((r / max) * brightness),
    g: Math.round((g / max) * brightness),
    b: Math.round((b / max) * brightness),
  });
}

const layerColorsCache: Record<number, Colordx[]> = {};

function generateLayerColors(index: number): Colordx[] {
  const colorsCount =
    index >= infiniteModeConfig.threeColorsFromLayer
      ? 3
      : index >= infiniteModeConfig.twoColorsFromLayer
        ? 2
        : 1;

  const brightestColorIndex = randomIntFromSeed(
    `${infiniteModeConfig.colorSeed}:${index}:brightest`,
    0,
    colorsCount - 1,
  );

  return Array.from({ length: colorsCount }, (_, colorIndex) => {
    const brightness =
      colorIndex === brightestColorIndex
        ? 255
        : randomIntFromSeed(
            `${infiniteModeConfig.colorSeed}:${index}:${colorIndex}:brightness`,
            0,
            255,
          );

    return createInfiniteModeLayerColor(index, colorIndex, brightness);
  });
}

export function createInfiniteModeLayerColors(index: number): Colordx[] {
  const cachedColors = layerColorsCache[index];

  if (cachedColors) {
    return cachedColors;
  }

  const colors = generateLayerColors(index);
  layerColorsCache[index] = colors;

  return colors;
}

export function deriveInfiniteModeEffectColor(color: Colordx) {
  return color
    .desaturate(0.69663, { relative: true, space: "oklch" })
    .darken(0.29345, { relative: true, space: "oklch" });
}

export function createInfiniteModeEffectColors(index: number) {
  return createInfiniteModeLayerColors(index).map((color) =>
    deriveInfiniteModeEffectColor(color),
  );
}

export function deriveInfiniteModeMenuButtonColor(color: Colordx) {
  return color.darken(0.812, { relative: true, space: "oklch" }).alpha(0.5);
}

export function createInfiniteModeMenuButtonColors(index: number) {
  return createInfiniteModeLayerColors(index).map((color) =>
    deriveInfiniteModeMenuButtonColor(color),
  );
}
