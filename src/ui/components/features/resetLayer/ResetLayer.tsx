import type { ResetLayerId } from "@game/resetLayers/ids";
import type { PlayerSelectorFn } from "@ui/hooks/usePlayer/types";
import type {
  ResetLayerDisplayOptions,
} from "./ResetLayerDisplay";
import { mergeObjects } from "@core/utils/object";
import { formatCurrencyName } from "@game/currencies/utils/format";
import { getCachedCurrencyProp } from "@game/currencies/utils/get";
import { getPlayerState } from "@game/player/store";
import {
  getResetLayerCachedPlayerData,
  getResetLayerConfig,
  getResetLayerPlayerData,
} from "@game/resetLayers/utils/get";
import { shouldResetLayerProgressBarLock } from "@game/resetLayers/utils/is";
import { usePlayer } from "@ui/hooks/usePlayer";
import ResetLayerDisplay from "./ResetLayerDisplay";

interface Props extends ResetLayerDisplayOptions {
  resetLayerId: ResetLayerId;
  playerSelector?: PlayerSelectorFn;
}

function ResetLayer({ resetLayerId, playerSelector, ...props }: Props) {
  const resetLayerData = getResetLayerConfig(resetLayerId);
  const { currency, goal } = resetLayerData;

  const state = usePlayer(
    (state) => {
      const { mergedPlayer } = state;

      const { everPerformed } = getResetLayerPlayerData(state, resetLayerId);

      const { resetsPerSecond } = getResetLayerCachedPlayerData(
        state,
        resetLayerId,
      );

      const basicSelection = {
        stableProgressBars: mergedPlayer.player.stableProgressBars,
        currencyValue: mergedPlayer.player[currency],
        currencyPassiveGain: getCachedCurrencyProp(
          state,
          currency,
          "passiveGain",
        ),
        resetsPerSecond,
        everPerformed,
      };

      const additionalSelection = playerSelector?.(state);

      const fullSelection = mergeObjects(basicSelection, additionalSelection);

      return fullSelection;
    },
    { useFormat: true },
  );

  const { mergedPlayer } = getPlayerState();

  const isLocked = shouldResetLayerProgressBarLock(mergedPlayer, resetLayerId);

  const currencyName = formatCurrencyName(currency);

  return (
    <ResetLayerDisplay
      currencyValue={state.currencyValue}
      currencyName={currencyName}
      currencyPassiveGain={state.currencyPassiveGain}
      everPerformed={state.everPerformed}
      goal={goal}
      isLocked={isLocked}
      {...props}
    />
  );
}

export default ResetLayer;
