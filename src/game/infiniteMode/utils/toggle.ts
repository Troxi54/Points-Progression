import { getPlayerState } from "@game/player/store";
import { isInfiniteModeUnlocked } from "./is";

export function toggleInfiniteMode() {
  const { player, setPlayer } = getPlayerState();

  const { infiniteMode } = player;
  const { entered } = infiniteMode;

  const unlocked = isInfiniteModeUnlocked(player);

  if (!entered && !unlocked) return;

  setPlayer({
    infiniteMode: {
      ...infiniteMode,
      entered: !entered,
    },
  });
}
