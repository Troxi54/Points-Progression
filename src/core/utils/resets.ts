export function calculateResetsPerSecond(
  currentTime: number,
  startedDate: number | null | undefined,
  lastResetDuration: number | null | undefined,
) {
  const currentDuration =
    startedDate == null ? null : currentTime - startedDate;

  let resetsPerSecond: number;
  const hasValidDuration =
    typeof lastResetDuration === "number" &&
    Number.isFinite(lastResetDuration) &&
    lastResetDuration > 0 &&
    typeof currentDuration === "number" &&
    Number.isFinite(currentDuration);

  if (!hasValidDuration || currentDuration > lastResetDuration) {
    resetsPerSecond = 0;
  } else {
    resetsPerSecond = 1000 / lastResetDuration;
    if (!Number.isFinite(resetsPerSecond) || resetsPerSecond < 0) {
      resetsPerSecond = 0;
    }
  }

  return resetsPerSecond;
}
