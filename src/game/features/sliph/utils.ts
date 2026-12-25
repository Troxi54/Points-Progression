import type { DimensionId } from "@game/dimensions/ids";
import { getCurrentGameTime } from "@core/utils/gameTime";
import { areDimensionsEqual } from "@game/dimensions/utils/is";
import { getPlayerState } from "@game/player/store";
import { getResetLayerPlayerData } from "@game/resetLayers/utils/get";
import { setResetLayerPlayerData } from "@game/resetLayers/utils/set";
import { hasUpgradeById } from "@game/upgrades/utils/has";

export function toggleSliph() {
  const { setPlayer } = getPlayerState();

  setPlayer((player) => {
    if (!player.enteredAmplivault && !hasUpgradeById(player, "nullith_5"))
      return;

    const { dimensionId } = player;
    const newValue: DimensionId = areDimensionsEqual(dimensionId, "sliph")
      ? "normal"
      : "sliph";

    const isSliph = areDimensionsEqual(newValue, "sliph");

    const mallirtStartedDate = getResetLayerPlayerData(
      player,
      "mallirt",
    ).startedDate;

    player.dimensionId = newValue;

    if (isSliph) {
      if (!player.everEnteredSliph) {
        player.everEnteredSliph = true;
      }

      if (mallirtStartedDate === null) {
        setResetLayerPlayerData(player, "mallirt", {
          startedDate: getCurrentGameTime(),
        });
      }
    }
  });
}
