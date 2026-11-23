import InfiniteModeTimeSpent from "@ui/components/game/infiniteMode/InfiniteModeTimeSpent";
import Layer from "../Layer";
import InfiniteModeCurrency from "./InfiniteModeCurrency";
import InfiniteModeRepeatableUpgrade from "./InfiniteModeRepeatableUpgrade";
import InfiniteModeResetLayer from "./InfiniteModeResetLayer";
import InfiniteModeAutoResetToggle from "./InfiniteModeAutoResetToggle";
import InfiniteModeUpgradeContainer from "./InfiniteModeUpgradeContainer";
import { usePlayer } from "@ui/hooks/usePlayer/main";
import { infiniteModeEverPerformed } from "@game/infiniteMode/resetLayers/utils/get";
import { hasInfiniteModeUpgrade } from "@game/infiniteMode/upgrades/utils/has";

type Props = {
  index: number;
};

function InfiniteModeLayer({ index }: Props) {
  const state = usePlayer((state) => ({
    everPerformed: infiniteModeEverPerformed(state, index),
    everPerformedNextResetLayer: infiniteModeEverPerformed(state, index + 1),
    hasUpgrade4: hasInfiniteModeUpgrade(state, index, 4),
  }));

  const currencyStuff = (
    <>
      <InfiniteModeCurrency index={index} />
      <InfiniteModeRepeatableUpgrade index={index} />
    </>
  );

  return (
    <Layer>
      {index === 0 && (
        <>
          <InfiniteModeTimeSpent />
          {currencyStuff}
        </>
      )}
      <InfiniteModeResetLayer index={index} />
      {state.everPerformed && (
        <>
          <InfiniteModeAutoResetToggle index={index} />
          <InfiniteModeUpgradeContainer layerIndex={index} end={4} />
          {index !== 0 &&
            (state.hasUpgrade4 || state.everPerformedNextResetLayer) && (
              <>
                {currencyStuff}
                <InfiniteModeUpgradeContainer layerIndex={index} start={5} />
              </>
            )}
        </>
      )}
    </Layer>
  );
}

export default InfiniteModeLayer;
