import createDecimal from "@core/utils/decimal";
import { objectAssign } from "@core/utils/object";
import formulas from "@game/formulas/data";
import { getRepeatableUpgradeLevel } from "@game/repeatableUpgrades/utils/get";
import { defineResetLayer } from "@game/resetLayers/utils/create";

const resetResetLayer = defineResetLayer<"normal">({
  id: "reset",
  goal: createDecimal(1e6),
  reset: ({ player }, defaultMergedPlayer) => {
    player.points = defaultMergedPlayer.player.points;
    player.repeatableUpgrades.point = getRepeatableUpgradeLevel(
      defaultMergedPlayer,
      "point",
    );
  },
  reward: (mergedPlayer, sourceMergedPlayer, spentTime) => {
    const { player } = mergedPlayer;

    objectAssign(player, {
      bestRun: formulas.firstResetLayerRun(sourceMergedPlayer, spentTime),
      bestPointsOfRun: formulas.bestPointsOfRun(sourceMergedPlayer),
    });
  },
});

export default resetResetLayer;
