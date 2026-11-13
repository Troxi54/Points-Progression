import { capitalizeString } from "@core/utils/string";
import { createInfiniteModeLayerName } from "@game/infiniteMode/utils/create";
import { infiniteModeCurrencyConfig } from "../config";

export function createInfiniteModeCurrencyName(index: number) {
  if (index === 0) return infiniteModeCurrencyConfig.mainCurrencyName;

  return `${createInfiniteModeLayerName(index)} Energy`;
}

export function formatInfiniteModeCurrencyName(index: number) {
  if (index === 0) return "";

  return capitalizeString(createInfiniteModeCurrencyName(index));
}
