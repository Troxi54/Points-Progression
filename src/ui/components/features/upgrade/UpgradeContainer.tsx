import type { UpgradeContainerConfig } from "@game/upgrades/types";
import type {
  UpgradeContainerDisplayProps,
} from "./UpgradeContainerDisplay";
import Upgrade from "./Upgrade";
import UpgradeContainerDisplay from "./UpgradeContainerDisplay";

interface Props extends UpgradeContainerDisplayProps {
  upgradeContainer: UpgradeContainerConfig;
  start?: number;
  end?: number;
}

function UpgradeContainer({ upgradeContainer, start, end, ...props }: Props) {
  const startsAt = start ? start - 1 : 0;
  return (
    <UpgradeContainerDisplay {...props}>
      {upgradeContainer.upgrades.slice(startsAt, end).map((upgrade, index) => {
        const upgradeNumber = index + startsAt + 1;
        return (
          <Upgrade
            key={upgrade.id}
            config={upgrade}
            containerConfig={upgradeContainer}
            upgradeNumber={upgradeNumber}
          />
        );
      })}
    </UpgradeContainerDisplay>
  );
}

export default UpgradeContainer;
