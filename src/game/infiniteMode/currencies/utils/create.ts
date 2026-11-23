import { createInfiniteModeLayerName } from "@game/infiniteMode/utils/create";
import pluralize from "pluralize";
import { infiniteModeCurrencyConfig } from "../config";

export function createInfiniteModeCurrencyName(index: number) {
  if (index === 0) return infiniteModeCurrencyConfig.mainCurrencyName;

  return `${createInfiniteModeLayerName(index)} Energy`;
}

export function createInfiniteModeCurrencyNamePlural(index: number) {
  const name = createInfiniteModeCurrencyName(index);

  if (index === 0) {
    return pluralize(name);
  }

  return name;
}
