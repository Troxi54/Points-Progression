import type {
  UpgradeDisplayOptions,
} from "../upgrade/UpgradeDisplay";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/format";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import { infiniteModeEverPerformed } from "@game/infiniteMode/resetLayers/utils/get";
import { buyInfiniteModeUpgrade } from "@game/infiniteMode/upgrades/utils/buy";
import { calculateInfiniteModeUpgradeCost } from "@game/infiniteMode/upgrades/utils/calculate";
import { getInfiniteModeUpgradeConfig } from "@game/infiniteMode/upgrades/utils/get";
import {
  hasInfiniteModePreviousUpgrade,
  hasInfiniteModeUpgrade,
} from "@game/infiniteMode/upgrades/utils/has";
import { formatInfiniteModeLayerName } from "@game/infiniteMode/utils/name";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import { usePlayer } from "@ui/hooks/usePlayer";
import UpgradeDisplay from "../upgrade/UpgradeDisplay";

interface Props extends UpgradeDisplayOptions {
  layerIndex: number;
  upgradeNumber: number;
}

function InfiniteModeUpgrade({ layerIndex, upgradeNumber, ...props }: Props) {
  const config = getInfiniteModeUpgradeConfig(layerIndex, upgradeNumber);

  const cost = calculateInfiniteModeUpgradeCost(layerIndex, upgradeNumber);

  const state = usePlayer(
    (state) => {
      const { mergedPlayer } = state;

      const currencyValue = getInfiniteModeMainCurrency(mergedPlayer);

      const hasPreviousUpgrade = hasInfiniteModePreviousUpgrade(
        mergedPlayer,
        layerIndex,
        upgradeNumber,
      );

      const selection = {
        purchased: hasInfiniteModeUpgrade(
          mergedPlayer,
          layerIndex,
          upgradeNumber,
        ),
        hasPreviousUpgrade,
        canBuy: currencyValue.greaterThanOrEqualTo(cost) && hasPreviousUpgrade,
        hideBoughtUpgrade: mergedPlayer.player.hideBoughtUpgrades,
      };

      return selection;
    },
    { useFormat: true },
  );

  const { player, mergedPlayer } = getPlayerState();

  function buy() {
    const { setMergedPlayer } = getPlayerState();

    setMergedPlayer((mergedPlayer) => {
      buyInfiniteModeUpgrade(mergedPlayer, layerIndex, upgradeNumber);
    });
  }

  const { purchased, canBuy, hasPreviousUpgrade } = state;

  const name = `${formatInfiniteModeLayerName(layerIndex)} Upgrade ${upgradeNumber}`;
  const description =
    parseValueGetter(config.description, mergedPlayer, layerIndex) ?? "";

  const currencyName = formatInfiniteModeCurrencyName(0);

  const forceShow = () => infiniteModeEverPerformed(player, layerIndex + 1);

  return (
    <UpgradeDisplay
      name={name}
      description={description}
      cost={cost}
      currencyName={currencyName}
      purchased={purchased}
      canBuy={canBuy}
      hasPreviousUpgrade={hasPreviousUpgrade}
      forceShow={forceShow}
      onClick={buy}
      {...props}
    />
  );
}

export default InfiniteModeUpgrade;
