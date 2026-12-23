import RepeatableUpgrade from "@ui/components/features/repeatableUpgrade/RepeatableUpgrade";

function DertointUpgrade() {
  return (
    <RepeatableUpgrade
      repeatableUpgradeId="dertoint"
      className="group bg-dertoint-upgrade-bg before:border-dertoint-upgrade-accent"
      textClassName="text-dertoint-upgrade-accent group-hover:text-dertoint-upgrade-accent-hover"
      effectClassName="text-dertoint-upgrade-effect"
    />
  );
}

export default DertointUpgrade;
