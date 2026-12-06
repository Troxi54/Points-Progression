import type { GameLoopPartState } from "../types";
import { clamp, safeNumber } from "@core/utils/number";
import { objectEntries } from "@core/utils/object";
import offlineConfig from "@game/offline/config";
import { calculateTicksForOfflineTime } from "@game/offline/utils/calculate";
import { getCurrentTimeSlot } from "@game/offline/utils/get";
import cachedPlayerConfig from "@game/player/cached/config";
import { canAutoSave, savePlayer } from "@game/player/persistence/save";

export default function gameLoopPostTick(state: GameLoopPartState) {
  const { mergedPlayer, currentTime } = state;
  const { player, cachedPlayer } = mergedPlayer;

  const timeSlot = getCurrentTimeSlot(mergedPlayer);
  if (!timeSlot) return;

  if (cachedPlayer.offlineProgress) {
    const { offlineProgressFullTime } = cachedPlayer;
    const ticksOnTrigger = calculateTicksForOfflineTime(
      offlineProgressFullTime,
    );

    let offlineProgressSpeed = cachedPlayer.offlineProgressSpeed;
    if (!Number.isFinite(offlineProgressSpeed) || offlineProgressSpeed <= 0) {
      offlineProgressSpeed = 1;
    }
    offlineProgressSpeed = Math.min(
      offlineProgressSpeed,
      offlineConfig.maxSpeed,
    );
    cachedPlayer.offlineProgressSpeed = offlineProgressSpeed;

    cachedPlayer.offlineProgressTicksCompleted = Math.min(
      cachedPlayer.offlineProgressTicksCompleted + offlineProgressSpeed,
      ticksOnTrigger,
    );

    if (cachedPlayer.offlineProgressTicksCompleted >= ticksOnTrigger) {
      cachedPlayer.offlineProgress = false;
    }

    const offlineDeltaTime = currentTime - cachedPlayer.offlineProgressLastTick;

    timeSlot.timeOffset += offlineDeltaTime;
    cachedPlayer.offlineProgressLastTick = currentTime;

    timeSlot.unspentOfflineTime =
      (1 -
        clamp(
          cachedPlayer.offlineProgressTicksCompleted / ticksOnTrigger,
          0,
          1,
        )) *
      offlineProgressFullTime;
  } else {
    timeSlot.unspentOfflineTime = 0;
  }

  const instantTPS = safeNumber(
    state.deltaTimeSession > 0 ? 1000 / state.deltaTimeSession : 0,
  );

  if (instantTPS > 0) {
    if (cachedPlayer.ticksPerSecond === 0) {
      cachedPlayer.ticksPerSecond = instantTPS;
    }

    cachedPlayer.ticksPerSecond +=
      (instantTPS - cachedPlayer.ticksPerSecond) * cachedPlayerConfig.TPSSmooth;
  }

  if (!player.offlineProgressWorks) {
    for (const [id, slot] of objectEntries(player.timeSlots)) {
      if (!slot || id === cachedPlayer.timeSlotId) continue;

      slot.lastTick = currentTime;
      slot.timeOffset += state.deltaTimeMs;
    }
  }

  timeSlot.lastTick = currentTime;

  cachedPlayer.lastTickSession = currentTime;

  if (canAutoSave(mergedPlayer, currentTime)) {
    savePlayer(player);
    cachedPlayer.lastSave = currentTime;
  }
}
