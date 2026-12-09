import { getCurrentGameTime } from "@core/utils/gameTime";
import { getPlayerState } from "@game/player/store";
import { everEnteredInfiniteMode, isInfiniteModeUnlocked } from "./is";

export function toggleInfiniteMode() {
  const { setMergedPlayer } = getPlayerState();

  setMergedPlayer((mergedPlayer) => {
    const { player } = mergedPlayer;

    const { infiniteMode } = player;
    const { entered } = infiniteMode;

    const unlocked = isInfiniteModeUnlocked(player);

    if (!entered && !unlocked) return;

    const newEntered = !entered;

    infiniteMode.entered = newEntered;

    const enteredForFirstTime = newEntered && !everEnteredInfiniteMode(player);

    if (enteredForFirstTime) {
      infiniteMode.firstEnteredDate = getCurrentGameTime(mergedPlayer);
    }
  });
}
