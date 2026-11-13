import type { MergedPlayer } from "@game/player/merged/types";
import { calculateInfiniteModeResetLayerBestRun } from "./calculate";

export function infiniteModeResetLayerRewardFn(
  { player }: MergedPlayer,
  index: number,
  duration: number | null,
) {
  const layer = player.infiniteMode.layers[index];

  layer.bestRun = calculateInfiniteModeResetLayerBestRun(
    layer.bestRun,
    duration,
  );
}
