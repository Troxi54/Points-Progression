import RepeatableUpgrade from "@ui/components/features/repeatableUpgrade/RepeatableUpgrade";

function VermyteUpgrade() {
  return (
    <RepeatableUpgrade
      repeatableUpgradeId="vermyte"
      className="group bg-vermyte-upgrade-bg before:border-vermyte"
      textClassName="text-vermyte group-hover:text-vermyte-hover"
      effectClassName="text-vermyte-upgrade-effect"
    />
  );
}

export default VermyteUpgrade;
