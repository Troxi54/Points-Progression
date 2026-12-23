import RepeatableUpgrade from "@ui/components/features/repeatableUpgrade/RepeatableUpgrade";

function NullithUpgrade() {
  return (
    <RepeatableUpgrade
      repeatableUpgradeId="nullith"
      className="group bg-nullith-upgrade-bg before:border-nullith-upgrade"
      textClassName="text-nullith-upgrade group-hover:text-nullith-upgrade-hover"
      effectClassName="text-nullith-upgrade-effect"
    />
  );
}

export default NullithUpgrade;
