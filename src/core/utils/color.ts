import type { Colordx } from "@colordx/core";

export function createColorGradient(
  colors: Colordx[],
  angle: number = 90,
): string | undefined {
  if (colors.length === 0) return undefined;

  return `linear-gradient(${angle}deg, ${colors.map((color) => color.toHex()).join(", ")})`;
}

export function preserveColorBrightness(
  original: Colordx,
  modified: Colordx,
): Colordx {
  const { r, g, b } = original.toRgb();
  const brightness = Math.max(r, g, b);

  const { r: nextR, g: nextG, b: nextB } = modified.toRgb();
  const nextBrightness = Math.max(nextR, nextG, nextB);

  const difference = brightness - nextBrightness;

  return difference > 0
    ? modified.lighten(difference / 255, { space: "oklch" })
    : modified;
}
