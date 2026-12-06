import {
  createInfiniteModeSeedString,
  getWeightedRandomIndex,
  randomFromSeed,
} from "@core/utils/random";
import { endsWithVowel } from "@core/utils/string";
import { infiniteModeConfig } from "@game/infiniteMode/config";
import { createInfiniteModeLayerName } from "@game/infiniteMode/utils/name";
import pluralize from "pluralize";
import { infiniteModeCurrencyConfig } from "../config";

export function createInfiniteModeCurrencyName(index: number) {
  if (index === 0) return infiniteModeCurrencyConfig.mainCurrencyName;

  const layerName = createInfiniteModeLayerName(index);

  const roll = randomFromSeed(
    createInfiniteModeSeedString(
      infiniteModeConfig.nameSeed,
      "currency-variant",
      index,
    ),
  );
  const variantIndex = getWeightedRandomIndex(
    infiniteModeCurrencyConfig.variants.map((v) => v.chance),
    roll,
  );
  const variant = infiniteModeCurrencyConfig.variants[variantIndex];

  if (variant.name === "Flux" && endsWithVowel(layerName)) {
    return `${layerName}flux`;
  }

  return `${layerName} ${variant.name}`;
}

export function createInfiniteModeCurrencyNamePlural(index: number) {
  const name = createInfiniteModeCurrencyName(index);

  if (index === 0) {
    return pluralize(name);
  }

  return name;
}
