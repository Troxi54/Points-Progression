import tierUpgrades from "@game/upgrades/containers/tier";
import UpgradeContainer from "@ui/components/features/upgrade/UpgradeContainer";

function TierUpgrades() {
  return <UpgradeContainer upgradeContainer={tierUpgrades} end={4} />;
}

export default TierUpgrades;
