import type { BooleanGetter } from "@game/player/types";
import type { ResetLayerId } from "@game/resetLayers/ids";
import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type {
  AutoResetToggleDisplayOptions,
} from "./AutoResetToggleDisplay";
import { mergeObjects } from "@core/utils/object";
import { capitalizeString } from "@core/utils/string";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import {
  everPerformed,
  getResetLayerPlayerData,
} from "@game/resetLayers/utils/get";
import { getResetLayerPlayerSelection } from "@game/resetLayers/utils/selector";
import { toggleResetLayerAuto } from "@game/resetLayers/utils/set";
import { usePlayer } from "@ui/hooks/usePlayer";
import AutoResetToggleDisplay from "./AutoResetToggleDisplay";

interface Props<T extends ResetLayerId = ResetLayerId> extends Omit<
  AutoResetToggleDisplayOptions,
  "name"
> {
  resetLayerId: T;
  playerSelector?: PlayerSelectorFn;
  condition?: BooleanGetter;
  name?: string;
}

function AutoResetToggle<T extends ResetLayerId>({
  resetLayerId,
  playerSelector,
  condition,
  name,
  ...props
}: Props<T>) {
  usePlayer((state) => {
    const mainSelection = getResetLayerPlayerSelection(state, resetLayerId, [
      "autoEnabled",
    ]);

    const additionalSelection = playerSelector?.(state);

    return mergeObjects(mainSelection, additionalSelection);
  });

  const { player } = getPlayerState();
  const { autoEnabled } = getResetLayerPlayerData(player, resetLayerId);

  const processedName =
    name === undefined ? capitalizeString(resetLayerId) : name;

  function toggleFunction() {
    const { mergedPlayer, player, setPlayer } = getPlayerState();

    const performed = everPerformed(player, resetLayerId);
    if (!performed) return;

    const canToggle = condition
      ? parseValueGetter(condition, mergedPlayer)
      : true;
    if (!canToggle) return;

    setPlayer((player) => {
      toggleResetLayerAuto(player, resetLayerId);
    });
  }

  return (
    <AutoResetToggleDisplay
      autoEnabled={autoEnabled}
      name={processedName}
      onClick={toggleFunction}
      {...props}
    />
  );
}

export default AutoResetToggle;
