import type { InfiniteModeUpgradeId } from "@game/infiniteMode/upgrades/types";
import type { UpgradeDisplayOptions } from "../upgrade/UpgradeDisplay";
import cn from "@core/utils/tailwind";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/format";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import { areShardsUnlocked } from "@game/infiniteMode/features/shards/utils/is";
import { infiniteModeEverPerformed } from "@game/infiniteMode/resetLayers/utils/get";
import { buyInfiniteModeUpgrade } from "@game/infiniteMode/upgrades/utils/buy";
import { calculateInfiniteModeUpgradeCost } from "@game/infiniteMode/upgrades/utils/calculate";
import { getInfiniteModeUpgradeConfig } from "@game/infiniteMode/upgrades/utils/get";
import {
  hasInfiniteModePermanentUpgrade,
  hasInfiniteModePreviousUpgrade,
  hasInfiniteModeUpgrade,
} from "@game/infiniteMode/upgrades/utils/has";
import { areInfiniteModeUpgradeIdsEqual } from "@game/infiniteMode/upgrades/utils/is";
import { formatInfiniteModeUpgradeName } from "@game/infiniteMode/upgrades/utils/name";
import { toggleInfiniteModeUpgradeSelection } from "@game/infiniteMode/upgrades/utils/select";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import { usePlayer } from "@ui/hooks/usePlayer";
import UpgradeDisplay from "../upgrade/UpgradeDisplay";

interface Props extends UpgradeDisplayOptions {
  upgradeId: InfiniteModeUpgradeId;
}

function InfiniteModeUpgrade({ upgradeId, ...props }: Props) {
  const { layer } = upgradeId;

  const config = getInfiniteModeUpgradeConfig(upgradeId);

  const cost = calculateInfiniteModeUpgradeCost(upgradeId);

  const state = usePlayer(
    (state) => {
      const { mergedPlayer } = state;
      const { player, cachedPlayer } = mergedPlayer;

      const shardsUnlocked =
        mergedPlayer.cachedPlayer.infiniteMode.shardsUnlocked;
      const purchased = hasInfiniteModeUpgrade(mergedPlayer, upgradeId);

      const currencyValue = getInfiniteModeMainCurrency(mergedPlayer);

      const hasPreviousUpgrade = hasInfiniteModePreviousUpgrade(
        mergedPlayer,
        upgradeId,
      );

      const selection = {
        purchased,
        isPermanent: hasInfiniteModePermanentUpgrade(mergedPlayer, upgradeId),
        hasPreviousUpgrade,
        canBuy: currencyValue.greaterThanOrEqualTo(cost) && hasPreviousUpgrade,
        hideBoughtUpgrade: player.hideBoughtUpgrades,
        shardsUnlocked,
        isSelected: areInfiniteModeUpgradeIdsEqual(
          cachedPlayer.infiniteMode.selectedUpgradeId,
          upgradeId,
        ),
      };

      return selection;
    },
    { useFormat: true },
  );

  const { player, mergedPlayer } = getPlayerState();

  function onClick() {
    const { setMergedPlayer } = getPlayerState();

    setMergedPlayer((mergedPlayer) => {
      const { player, cachedPlayer } = mergedPlayer;

      const justPurchased = buyInfiniteModeUpgrade(mergedPlayer, upgradeId);
      const isPurchased = hasInfiniteModeUpgrade(player, upgradeId);

      if (!isPurchased || justPurchased) return;
      if (!areShardsUnlocked(player)) return;

      toggleInfiniteModeUpgradeSelection(cachedPlayer, upgradeId);
    });
  }

  const { purchased, isPermanent, canBuy, hasPreviousUpgrade, shardsUnlocked } =
    state;

  const name = formatInfiniteModeUpgradeName(upgradeId);
  const description =
    parseValueGetter(config.description, mergedPlayer, layer) ?? "";

  const useShards = shardsUnlocked && purchased;

  const currencyName = formatInfiniteModeCurrencyName(0);

  const forceShow = () => infiniteModeEverPerformed(player, layer + 1);

  const displayAsPurchased = shardsUnlocked
    ? isPermanent && purchased
    : purchased;

  return (
    <UpgradeDisplay
      className={cn(
        isPermanent
          ? "bg-permanent-upgrade border-transparent [background:var(--permanent-upgrade-gradient)_border-box]"
          : useShards && "bg-button-bought",
      )}
      style={isPermanent ? {} : {}}
      name={name}
      description={
        <>
          {description}
          {useShards && state.isSelected && (
            <span className="text-foreground"> (selected)</span>
          )}
          {isPermanent && <span className="text-foreground"> (permanent)</span>}
        </>
      }
      cost={cost}
      currencyName={currencyName}
      purchased={displayAsPurchased}
      costInactive={purchased}
      canBuy={canBuy}
      hasPreviousUpgrade={hasPreviousUpgrade}
      forceShow={forceShow}
      onClick={onClick}
      {...props}
    />
  );
}

export default InfiniteModeUpgrade;
