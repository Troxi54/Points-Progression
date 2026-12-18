import type { PartialCachedPlayer } from "./types";
import { mergeObjects } from "@core/utils/object";
import { getDefaultCachedPlayer } from "./default";

export function createCachedPlayer(overrides?: PartialCachedPlayer) {
  return mergeObjects(getDefaultCachedPlayer(), overrides);
}
