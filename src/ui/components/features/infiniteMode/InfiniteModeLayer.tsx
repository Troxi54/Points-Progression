import { shardsConfig } from "@game/infiniteMode/features/shards/config";
import { infiniteModeEverPerformed } from "@game/infiniteMode/resetLayers/utils/get";
import { shouldInfiniteModeDisableResetLayerAuto } from "@game/infiniteMode/resetLayers/utils/is";
import { hasInfiniteModeUpgrade } from "@game/infiniteMode/upgrades/utils/has";
import InfiniteModeTimeSpent from "@ui/components/game/infiniteMode/InfiniteModeTimeSpent";
import PermanentUpgrades from "@ui/components/game/infiniteMode/PermanentUpgrades";
import Shards from "@ui/components/game/infiniteMode/Shards";
import { usePlayer } from "@ui/hooks/usePlayer";
import Layer from "../Layer";
import InfiniteModeAutoResetToggle from "./InfiniteModeAutoResetToggle";
import InfiniteModeCurrency from "./InfiniteModeCurrency";
import InfiniteModeRepeatableUpgrade from "./InfiniteModeRepeatableUpgrade";
import InfiniteModeResetLayer from "./InfiniteModeResetLayer";
import InfiniteModeUpgradeContainer from "./InfiniteModeUpgradeContainer";

interface Props {
  index: number;
}

function InfiniteModeLayer({ index }: Props) {
  const state = usePlayer((state) => ({
    everPerformed: infiniteModeEverPerformed(state, index),
    everPerformedNextResetLayer: infiniteModeEverPerformed(state, index + 1),
    hasUpgrade4: hasInfiniteModeUpgrade(state, { layer: index, upgrade: 4 }),
    hideAuto: shouldInfiniteModeDisableResetLayerAuto(state, index),
  }));

  return (
    <Layer>
      {index === 0 && (
        <>
          <InfiniteModeTimeSpent />
          <InfiniteModeCurrency index={index} />
          <InfiniteModeRepeatableUpgrade index={index} />
        </>
      )}
      <InfiniteModeResetLayer index={index} />
      {state.everPerformed && (
        <>
          {!state.hideAuto && <InfiniteModeAutoResetToggle index={index} />}
          {index === shardsConfig.unlockAtLayer && (
            <>
              <Shards />
              <PermanentUpgrades />
            </>
          )}
          <InfiniteModeUpgradeContainer layerIndex={index} end={4} />
          {index !== 0 &&
            (state.hasUpgrade4 || state.everPerformedNextResetLayer) && (
              <>
                <InfiniteModeCurrency index={index} />
                <InfiniteModeRepeatableUpgrade index={index} />
                <InfiniteModeUpgradeContainer layerIndex={index} start={5} />
              </>
            )}
        </>
      )}
    </Layer>
  );
}

export default InfiniteModeLayer;
