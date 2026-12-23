import RepeatableUpgrade from "@ui/components/features/repeatableUpgrade/RepeatableUpgrade";

function AmplivoidUpgrade() {
  return (
    <RepeatableUpgrade
      repeatableUpgradeId="amplivoid"
      className="group bg-amplivoid-upgrade-bg before:border-amplivoid"
      textClassName="text-amplivoid group-hover:text-amplivoid-upgrade-hover"
      effectClassName="text-amplivoid-upgrade-effect"
    />
  );
}

export default AmplivoidUpgrade;
