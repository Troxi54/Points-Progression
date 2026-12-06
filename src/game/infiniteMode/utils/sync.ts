import type { MergedPlayer } from "@game/player/merged/types";
import type { CachedInfiniteModeLayer } from "../cachedData";
import { getDefaultCachedInfiniteModeLayer } from "../cachedData";

export function syncCachedInfiniteModeLayers(
  mergedPlayer: MergedPlayer,
): CachedInfiniteModeLayer[] | undefined {
  const { player, cachedPlayer } = mergedPlayer;

  const { infiniteMode } = cachedPlayer;

  const currentCount = infiniteMode.layers.length;
  const neededCount = player.infiniteMode.layers.length;

  if (currentCount === neededCount) return;

  infiniteMode.layers = infiniteMode.layers.slice(0, neededCount);

  if (infiniteMode.layers.length < neededCount) {
    infiniteMode.layers.push(
      ...Array.from(
        { length: neededCount - infiniteMode.layers.length },
        getDefaultCachedInfiniteModeLayer,
      ),
    );
  }
}
