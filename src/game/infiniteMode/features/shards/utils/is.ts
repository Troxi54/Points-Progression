import type { Player } from "@game/player/schemas";
import { getInfiniteModeHighestResetLayerIndex } from "@game/infiniteMode/resetLayers/utils/get";
import { shardsConfig } from "../config";

export function areShardsUnlocked(player: Player) {
  return (
    getInfiniteModeHighestResetLayerIndex(player) >= shardsConfig.unlockAtLayer
  );
}
