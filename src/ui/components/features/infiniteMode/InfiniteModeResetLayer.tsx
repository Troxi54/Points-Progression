import { getPlayerState } from "@game/player/store";
import { usePlayer } from "@ui/hooks/usePlayer/main";

import { calculateInfiniteModeResetLayerGoal } from "@game/infiniteMode/resetLayers/utils/calculate";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import { shouldInfiniteModeResetLayerProgressBarLock } from "@game/infiniteMode/resetLayers/utils/get";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/create";
import ResetLayerDisplay, {
  ResetLayerDisplayOptions,
} from "../resetLayer/ResetLayerDisplay";

interface Props extends ResetLayerDisplayOptions {
  index: number;
}

function InfiniteModeResetLayer({ index, ...props }: Props) {
  const state = usePlayer(
    (state) => {
      const {
        mergedPlayer: { player, cachedPlayer },
      } = state;

      const playerLayer = player.infiniteMode.layers[index];
      const cachedLayer = cachedPlayer.infiniteMode.layers[index];

      return {
        stableProgressBars: player.stableProgressBars,
        currencyValue: getInfiniteModeMainCurrency(player),
        currencyPassiveGain:
          cachedPlayer.infiniteMode.layers[0].currency.passiveGain,
        everPerformed: playerLayer.resetLayer.everPerformed,
        resetsPerSecond: cachedLayer.resetLayer.resetsPerSecond,
      };
    },
    { useFormat: true },
  );

  const { mergedPlayer } = getPlayerState();

  const isLocked = shouldInfiniteModeResetLayerProgressBarLock(
    mergedPlayer,
    index,
  );

  const currencyName = formatInfiniteModeCurrencyName(0);

  const goal = calculateInfiniteModeResetLayerGoal(index);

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

export default InfiniteModeResetLayer;
