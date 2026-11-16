import type { MergedPlayer } from "@game/player/merged/types";
import createDecimal from "@core/utils/decimal";
import { objectAssign } from "@core/utils/object";

export function infiniteModeResetLayerResetFn(
  { player }: MergedPlayer,
  index: number,
  currentTime: number,
) {
  const {
    infiniteMode: { layers },
  } = player;

  const targetIndex = Math.max(0, index - 1);
  const targetLayer = layers[targetIndex];

  targetLayer.currency = createDecimal(0);
  targetLayer.repeatableUpgradeLvl = createDecimal(0);

  if (index !== 0) {
    targetLayer.bestRun = null;
    targetLayer.upgrades = [];
  }

  const thisLayer = layers[index];
  const thisResetLayer = thisLayer.resetLayer;

  objectAssign(thisResetLayer, {
    everPerformed: true,
    startedDate: currentTime,
  });

  thisResetLayer.firstResetDate ??= currentTime;
}
