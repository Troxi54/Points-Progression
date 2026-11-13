import { getCurrentGameTime } from "@core/utils/gameTime";
import { getPlayerState } from "@game/player/store";
import { isInfiniteModeUnlocked } from "./is";

export function toggleInfiniteMode() {
  const { setPlayer } = getPlayerState();

  setPlayer((player) => {
    const { infiniteMode } = player;
    const { entered } = infiniteMode;

    const unlocked = isInfiniteModeUnlocked(player);

    if (!entered && !unlocked) return;

    const newEntered = !entered;

    infiniteMode.entered = newEntered;

    if (newEntered && infiniteMode.firstEnteredDate == null) {
      infiniteMode.firstEnteredDate = getCurrentGameTime();
    }
  });
}
