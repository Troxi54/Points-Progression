import type { MergedPlayer } from "@game/player/merged/types";
import type { Player } from "@game/player/schemas";
import type { PlayerLike } from "@game/player/types";
import { arrayLastIndex } from "@core/utils/array";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { parsePlayerLike } from "@game/player/utils";

export function getInfiniteModeHighestResetDuration(
  mergedPlayer: MergedPlayer,
): number {
  const { player, cachedPlayer } = mergedPlayer;

  let result: number | null = null;

  const container = cachedPlayer.infiniteMode.layers;

  for (let i = arrayLastIndex(container); i >= 0; i--) {
    const layer = container[i];
    const duration = layer.resetLayer.duration;

    if (duration != null) {
      result = duration;
      break;
    }
  }

  result ??= getCurrentGameTime() - (player.infiniteMode.firstEnteredDate ?? 0);

  return result;
}

export function getInfiniteModeHighestResetLayerIndex(player: Player): number {
  const { layers } = player.infiniteMode;

  for (let i = arrayLastIndex(layers); i >= 0; i--) {
    if (infiniteModeEverPerformed(player, i)) return i;
  }

  return -1;
}

export function infiniteModeEverPerformed(
  playerLike: PlayerLike,
  layerIndex: number,
): boolean {
  const player = parsePlayerLike(playerLike);

  return (
    player.infiniteMode?.layers[layerIndex]?.resetLayer.everPerformed ?? false
  );
}
