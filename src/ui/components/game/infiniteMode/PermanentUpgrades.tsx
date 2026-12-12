import { formatEffect } from "@core/format/effect";
import { formatCurrency } from "@game/currencies/utils/format";
import { shardsConfig } from "@game/infiniteMode/features/shards/config";
import { buyInfiniteModePermanentUpgrade } from "@game/infiniteMode/upgrades/utils/buy";
import { formatInfiniteModeUpgradeName } from "@game/infiniteMode/upgrades/utils/name";
import { getPlayerState } from "@game/player/store";
import Button from "@ui/components/base/Button";
import Paragraph from "@ui/components/base/Paragraph";
import StatusText from "@ui/components/base/StatusText";
import { usePlayer } from "@ui/hooks/usePlayer";

function PermanentUpgrades() {
  const { selectedUpgradeId, selectedUpgradePermanentCost, enoughShards } =
    usePlayer(({ mergedPlayer }) => {
      const cost =
        mergedPlayer.cachedPlayer.infiniteMode.selectedUpgradePermanentCost;

      return {
        selectedUpgradeId:
          mergedPlayer.cachedPlayer.infiniteMode.selectedUpgradeId,
        selectedUpgradePermanentCost: cost,
        enoughShards: cost
          ? mergedPlayer.player.shards.greaterThanOrEqualTo(cost)
          : false,
      };
    });

  function onClick() {
    const { setMergedPlayer } = getPlayerState();

    setMergedPlayer((mergedPlayer) => {
      const { selectedUpgradeId } = mergedPlayer.cachedPlayer.infiniteMode;
      if (!selectedUpgradeId) return;

      buyInfiniteModePermanentUpgrade(mergedPlayer, selectedUpgradeId);
    });
  }

  return (
    <Button
      className="border-image-gradient [background-image:var(--permanent-upgrades-feature-gradient-bg)] [border-image-source:var(--permanent-upgrades-feature-gradient-bg)] hover:[border-image-source:var(--permanent-upgrades-feature-gradient)]"
      onClick={onClick}
    >
      <Paragraph>
        <span className="permanent-upgrades">Permanent upgrades - </span>
        <span className="permanent-upgrades-description">
          select an owned upgrade to make it permanent here. Permanent upgrades
          will never get reset, and each one also boosts Shards by{" "}
          <span className="shard">
            {formatEffect(shardsConfig.permanentUpgradeBoost, "")}
          </span>
        </span>
        {selectedUpgradeId && (
          <>
            <br />
            <span className="permanent-upgrades mt-4">
              {formatInfiniteModeUpgradeName(selectedUpgradeId)}:
            </span>{" "}
            <StatusText
              active={enoughShards}
              customNode={
                selectedUpgradePermanentCost &&
                formatCurrency(selectedUpgradePermanentCost, "shards")
              }
            />
          </>
        )}
      </Paragraph>
    </Button>
  );
}

export default PermanentUpgrades;
