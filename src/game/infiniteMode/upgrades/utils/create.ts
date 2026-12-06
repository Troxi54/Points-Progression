import {
  createInfiniteModeSeedString,
  randomIntFromSeed,
} from "@core/utils/random";
import { infiniteModeConfig } from "@game/infiniteMode/config";
import { getInfiniteModeUpgradeContainerConfig } from "./get";

export function createInfiniteModeUpgradeVariantIndex(layerIndex: number) {
  const containerConfig = getInfiniteModeUpgradeContainerConfig(layerIndex);
  const variants = containerConfig.variants;

  if (variants.length < 1) return 0;

  return randomIntFromSeed(
    createInfiniteModeSeedString(
      infiniteModeConfig.gameplaySeed,
      "upgrade-variant",
      layerIndex,
    ),
    0,
    variants.length - 1,
  );
}
