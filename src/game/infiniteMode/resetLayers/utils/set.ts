import type { MergedPlayer } from "@game/player/merged/types";
import { fixGameTime } from "@core/utils/gameTime";

export function fixInfiniteModeResetLayerDates(
  mergedPlayer: MergedPlayer,
  currentGameTime: number,
) {
  const container = mergedPlayer.player.infiniteMode.layers;

  for (const data of Object.values(container)) {
    if (!data) continue;

    data.resetLayer.startedDate = fixGameTime(
      mergedPlayer,
      data.resetLayer.startedDate,
      currentGameTime,
    );
  }
}
