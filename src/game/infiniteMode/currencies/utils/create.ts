import { capitalizeString } from "@core/utils/string";
import { createInfiniteModeLayerName } from "@game/infiniteMode/utils/create";

export function createInfiniteModeCurrencyName(index: number) {
  if (index === 0) return "pint";

  return `${createInfiniteModeLayerName(index)} Energy`;
}

export function formatInfiniteModeCurrencyName(index: number) {
  return capitalizeString(createInfiniteModeCurrencyName(index));
}
