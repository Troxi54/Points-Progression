import { capitalizeString } from "@core/utils/string";
import {
  createInfiniteModeCurrencyName,
  createInfiniteModeCurrencyNamePlural,
} from "./name";

export function formatInfiniteModeCurrencyNameEmptyless(index: number) {
  return capitalizeString(createInfiniteModeCurrencyName(index));
}

export function formatInfiniteModeCurrencyName(index: number) {
  if (index === 0) return "";

  return formatInfiniteModeCurrencyNameEmptyless(index);
}

export function formatInfiniteModeCurrencyNamePlural(index: number) {
  return capitalizeString(createInfiniteModeCurrencyNamePlural(index));
}
