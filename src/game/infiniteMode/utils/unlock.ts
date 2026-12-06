import type { Player } from "@game/player/schemas";
import { getDefaultInfiniteModeLayerPlayerData } from "../playerData";
import { canUnlockInfiniteModeLayer } from "./is";

export function unlockInfiniteModeLayers(player: Player) {
  const {
    infiniteMode: { layers },
  } = player;

  let nextLayer = layers.length;

  while (canUnlockInfiniteModeLayer(player, nextLayer)) {
    layers.push(getDefaultInfiniteModeLayerPlayerData());
    nextLayer++;
  }
}
