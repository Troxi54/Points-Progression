import { permuteIndex } from "@core/utils/permutation";
import { capitalizeString, findFirstDifferenceIndex } from "@core/utils/string";
import { infiniteModeConfig } from "../config";
import {
  infiniteModeMiddles,
  infiniteModePrefixes,
  infiniteModeSuffixes,
  infiniteModeTotalNameCombinations,
} from "../names";

const layerNamesCache: Record<number, string> = {};

export function generateLayerName(index: number): string {
  const value = permuteIndex(
    index % infiniteModeTotalNameCombinations,
    infiniteModeConfig.nameSeed,
    infiniteModeTotalNameCombinations,
  );

  const suffixIndex = value % infiniteModeSuffixes.length;

  const middleIndex =
    Math.floor(value / infiniteModeSuffixes.length) %
    infiniteModeMiddles.length;

  const prefixIndex =
    Math.floor(
      value / (infiniteModeSuffixes.length * infiniteModeMiddles.length),
    ) % infiniteModePrefixes.length;

  return (
    infiniteModePrefixes[prefixIndex] +
    infiniteModeMiddles[middleIndex] +
    infiniteModeSuffixes[suffixIndex]
  );
}

export function createInfiniteModeLayerName(index: number): string {
  const cachedName = layerNamesCache[index];

  if (cachedName) {
    return cachedName;
  }

  const name = generateLayerName(index);
  layerNamesCache[index] = name;

  return name;
}

export function formatInfiniteModeLayerName(index: number) {
  return capitalizeString(createInfiniteModeLayerName(index));
}

const shortNames: Record<string, string> = {};
const shortNamesByIndex: string[] = [];

function createShortName(index: number): string {
  const name = createInfiniteModeLayerName(index).toLowerCase();
  const upperName = name.toUpperCase();

  let shortName = "";
  let lastMatchingShortName = "";

  for (const character of upperName) {
    shortName += character;

    if (shortNames[shortName]) {
      lastMatchingShortName = shortName;
    }
  }

  if (!lastMatchingShortName) {
    shortName = upperName[0];
  } else {
    const previousName = shortNames[lastMatchingShortName];

    const differenceIndex = findFirstDifferenceIndex(previousName, name);
    if (differenceIndex < 0) return shortName;

    shortName = upperName.slice(0, differenceIndex + 1);
  }

  shortNames[shortName] = name;

  return shortName;
}

export function createInfiniteModeLayerShortName(index: number): string {
  while (shortNamesByIndex.length <= index) {
    const nextIndex = shortNamesByIndex.length;
    shortNamesByIndex.push(createShortName(nextIndex));
  }

  return shortNamesByIndex[index];
}
