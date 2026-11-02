import { RGB } from "@core/types/color";

export function RGBToString({ r, g, b }: RGB): string {
  return `rgb(${r}, ${g}, ${b})`;
}

export function RGBToHex({ r, g, b }: RGB): string {
  return `#${[r, g, b]
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")}`;
}

export function adjustRGB(color: RGB, amount: number): RGB {
  const adjust = (channel: number) =>
    Math.max(0, Math.min(255, Math.round(channel + amount)));

  return {
    r: adjust(color.r),
    g: adjust(color.g),
    b: adjust(color.b),
  };
}
