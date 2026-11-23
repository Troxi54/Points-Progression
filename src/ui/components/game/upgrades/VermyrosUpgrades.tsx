import vermyrosUpgrades from "@game/upgrades/containers/vermyros";
import UpgradeContainer from "@ui/components/features/upgrade/UpgradeContainer";

function VermyrosUpgrades() {
  return <UpgradeContainer upgradeContainer={vermyrosUpgrades} end={4} />;
}

export default VermyrosUpgrades;
