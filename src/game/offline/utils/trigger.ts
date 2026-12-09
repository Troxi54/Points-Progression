import { safeNumber } from "@core/utils/number";
import { objectAssign } from "@core/utils/object";
import { getCurrentTime } from "@core/utils/time";
import { getPlayerState } from "@game/player/store";
import offlineConfig from "../config";
import { calculateTicksForOfflineTime } from "./calculate";
import { getCurrentTimeSlot } from "./get";

export function triggerOfflineProgress(): void {
  const currentTime = getCurrentTime();

  const { player, cachedPlayer, mergedPlayer, setCachedPlayer } =
    getPlayerState();

  const timeSlot = getCurrentTimeSlot(mergedPlayer);
  if (!timeSlot) return;

  const { lastTick, timeOffset, unspentOfflineTime } = timeSlot;

  let deltaTime = Math.max(currentTime - timeSlot.lastTick, 0);
  if (!Number.isFinite(deltaTime) || deltaTime <= 0) return;

  if (!player.offlineProgressWorks) {
    return;
  }

  if (cachedPlayer.offlineProgress) {
    if (deltaTime < offlineConfig.minimumTime) return;
  }

  let startedDate = lastTick - timeOffset;

  if (unspentOfflineTime > 0) {
    deltaTime += unspentOfflineTime;
    startedDate -= unspentOfflineTime;
  }

  if (deltaTime < offlineConfig.minimumTime) return;

  setCachedPlayer({
    offlineProgress: true,
    offlineProgressFullTime: deltaTime,
    offlineProgressTicksOnTrigger: calculateTicksForOfflineTime(deltaTime),
    offlineProgressTicksCompleted: 0,
    offlineProgressSpeed: 1,
    offlineProgressStartedDate: startedDate,
    offlineProgressLastTick: currentTime,
  });
}

export function skipOfflineProgress(): void {
  const { setMergedPlayer } = getPlayerState();

  setMergedPlayer((mergedPlayer) => {
    const timeSlot = getCurrentTimeSlot(mergedPlayer);
    if (!timeSlot) return;

    const { cachedPlayer } = mergedPlayer;
    const { offlineProgressFullTime, offlineProgressTicksCompleted } =
      cachedPlayer;
    const fullTime = safeNumber(offlineProgressFullTime);

    const ticksOnTrigger = calculateTicksForOfflineTime(fullTime);
    if (!Number.isFinite(ticksOnTrigger) || ticksOnTrigger <= 0) return;

    const completedTicks = safeNumber(offlineProgressTicksCompleted);
    const remainingProgress = 1 - completedTicks / ticksOnTrigger;
    const remainingTime = Math.max(remainingProgress, 0) * fullTime;

    objectAssign(timeSlot, {
      timeOffset: timeSlot.timeOffset + remainingTime,
      unspentOfflineTime: 0,
    });

    cachedPlayer.offlineProgress = false;
  });
}

let visibilityChangeOfflinePending = false;

export function markVisibilityChangeOfflinePending(): void {
  visibilityChangeOfflinePending = true;
}

export function handlePendingVisibilityChangeOffline(): void {
  if (!visibilityChangeOfflinePending) return;

  visibilityChangeOfflinePending = false;
  handleVisibilityChangeOffline();
}

export function handleVisibilityChangeOffline(): void {
  const currentTime = getCurrentTime();

  const { setMergedPlayer } = getPlayerState();

  setMergedPlayer((mergedPlayer) => {
    const { player } = mergedPlayer;

    if (player.offlineProgressWorks || document.hidden) return;

    const currentTimeSlot = getCurrentTimeSlot(mergedPlayer);

    if (!currentTimeSlot) return;

    const { lastTick } = currentTimeSlot;

    const deltaTime = Math.max(currentTime - lastTick, 0);
    console.log(deltaTime, currentTime, lastTick);
    if (!deltaTime) return;

    for (const slot of Object.values(player.timeSlots)) {
      if (!slot) continue;

      objectAssign(slot, {
        lastTick: currentTime,
        timeOffset: slot.timeOffset + deltaTime,
      });
    }
  });
}
