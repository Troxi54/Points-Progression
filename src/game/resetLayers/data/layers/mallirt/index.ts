import createDecimal from "@core/utils/decimal";
import { objectAssign } from "@core/utils/object";
import { calculateCurrencyGain } from "@game/currencies/utils/calculate";
import { getRepeatableUpgradeLevel } from "@game/repeatableUpgrades/utils/get";
import { defineResetLayer } from "@game/resetLayers/utils/create";

const mallirtResetLayer = defineResetLayer<"sliph">({
  id: "mallirt",
  goal: createDecimal(1e6),
  currency: "dertoints",
  reset: ({ player }, defaultMergedPlayer) => {
    const defaultPlayer = defaultMergedPlayer.player;

    objectAssign(player, {
      dertoints: defaultPlayer.dertoints,
      cappergy: defaultPlayer.cappergy,
    });

    player.repeatableUpgrades.dertoint = getRepeatableUpgradeLevel(
      defaultMergedPlayer,
      "dertoint",
    );
  },
  reward: (mergedPlayer, sourceMergedPlayer) => {
    const { player } = mergedPlayer;

    const totalDertointsGain = calculateCurrencyGain(
      sourceMergedPlayer,
      "mallirtTotalDertoints",
    );

    player.mallirtTotalDertoints =
      player.mallirtTotalDertoints.plus(totalDertointsGain);
  },
});

export default mallirtResetLayer;
