import type { MergedPlayer } from "@game/player/merged/types";
import createDecimal from "@core/utils/decimal";
import { objectAssign } from "@core/utils/object";
import { shouldInfiniteModeUpgradeBeKept } from "@game/infiniteMode/upgrades/utils/is";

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

    targetLayer.upgrades = targetLayer.upgrades.map((upgrade, index) => {
      if (!upgrade) return false;

      const upgradeNumber = index + 1;

      return shouldInfiniteModeUpgradeBeKept(player, {
        layer: targetIndex,
        upgrade: upgradeNumber,
      });
    });
  }

  const thisLayer = layers[index];
  const thisResetLayer = thisLayer.resetLayer;

  objectAssign(thisResetLayer, {
    everPerformed: true,
    startedDate: currentTime,
  });

  thisResetLayer.firstResetDate ??= currentTime;
}
