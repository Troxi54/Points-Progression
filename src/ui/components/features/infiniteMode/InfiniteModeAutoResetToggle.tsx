import type { BooleanGetter } from "@game/player/types";
import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type {
  AutoResetToggleDisplayOptions,
} from "../autoResetToggle/AutoResetToggleDisplay";
import { mergeObjects } from "@core/utils/object";
import { capitalizeString } from "@core/utils/string";
import { createInfiniteModeLayerName } from "@game/infiniteMode/utils/name";
import { getPlayerState } from "@game/player/store";

import { parseValueGetter } from "@game/player/utils";
import { usePlayer } from "@ui/hooks/usePlayer";
import AutoResetToggleDisplay from "../autoResetToggle/AutoResetToggleDisplay";

interface Props extends Omit<AutoResetToggleDisplayOptions, "name"> {
  index: number;
  playerSelector?: PlayerSelectorFn;
  condition?: BooleanGetter;
  name?: string;
}

function InfiniteModeAutoResetToggle({
  index,
  playerSelector,
  condition,
  name,
  ...props
}: Props) {
  const state = usePlayer((state) => {
    const mainSelection = {
      autoEnabled:
        state.mergedPlayer.player.infiniteMode.layers[index].resetLayer
          .autoEnabled,
    };

    const additionalSelection = playerSelector?.(state);

    return mergeObjects(mainSelection, additionalSelection);
  });

  const { autoEnabled } = state;

  function toggleFunction() {
    const { setMergedPlayer } = getPlayerState();

    setMergedPlayer((mergedPlayer) => {
      const { player } = mergedPlayer;

      const resetLayer = player.infiniteMode.layers[index].resetLayer;

      const performed = resetLayer.everPerformed;
      if (!performed) return;

      const canToggle = condition
        ? parseValueGetter(condition, mergedPlayer)
        : true;
      if (!canToggle) return;

      resetLayer.autoEnabled = !resetLayer.autoEnabled;
    });
  }

  const processedName = capitalizeString(createInfiniteModeLayerName(index));

  return (
    <AutoResetToggleDisplay
      autoEnabled={autoEnabled}
      name={processedName}
      onClick={toggleFunction}
      {...props}
    />
  );
}

export default InfiniteModeAutoResetToggle;
