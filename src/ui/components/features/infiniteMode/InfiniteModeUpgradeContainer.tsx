import type {
  UpgradeContainerDisplayProps,
} from "../upgrade/UpgradeContainerDisplay";
import { getInfiniteModeUpgradeConfigs } from "@game/infiniteMode/upgrades/utils/get";
import UpgradeContainerDisplay from "../upgrade/UpgradeContainerDisplay";
import InfiniteModeUpgrade from "./InfiniteModeUpgrade";

interface Props extends UpgradeContainerDisplayProps {
  layerIndex: number;
  start?: number;
  end?: number;
}

function InfiniteModeUpgradeContainer({
  layerIndex,
  start,
  end,
  ...props
}: Props) {
  const configs = getInfiniteModeUpgradeConfigs(layerIndex);

  const startsAt = start ? start - 1 : 0;
  return (
    <UpgradeContainerDisplay {...props}>
      {configs.slice(startsAt, end).map((_, index) => {
        const upgradeIndex = index + startsAt;

        const config = configs[upgradeIndex];
        if (!config) return null;

        const upgradeNumber = upgradeIndex + 1;

        return (
          <InfiniteModeUpgrade
            key={upgradeNumber}
            layerIndex={layerIndex}
            upgradeNumber={upgradeNumber}
          />
        );
      })}
    </UpgradeContainerDisplay>
  );
}

export default InfiniteModeUpgradeContainer;
