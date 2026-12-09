import type {
  UpgradeConfig,
  UpgradeContainerConfig,
} from "@game/upgrades/types";
import type { UpgradeDisplayOptions } from "./UpgradeDisplay";
import { mergeObjects } from "@core/utils/object";
import { capitalizeString } from "@core/utils/string";
import { formatCurrencyName } from "@game/currencies/utils/format";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import { buyUpgrade } from "@game/upgrades/utils/buy";
import { getUpgradeCurrency } from "@game/upgrades/utils/get";
import { hasPreviousUpgrade, hasUpgrade } from "@game/upgrades/utils/has";
import { createUpgradeId } from "@game/upgrades/utils/id";
import {
  hasUpgradeSelection,
  hasUpgradeSelectionById,
} from "@game/upgrades/utils/selector";
import { usePlayer } from "@ui/hooks/usePlayer";
import UpgradeDisplay from "./UpgradeDisplay";

interface Props extends UpgradeDisplayOptions {
  containerConfig: UpgradeContainerConfig;
  config: UpgradeConfig;
  upgradeNumber: number;
}

function Upgrade({ containerConfig, config, upgradeNumber, ...props }: Props) {
  const [containerUsePlayer, upgradeUsePlayer] = [
    containerConfig.playerSelector,
    config.playerSelector,
  ];

  const containerId = containerConfig.id;
  const containerNameProperty = containerConfig.name;
  const { previousUpgradeId, cost } = config;

  const shouldSubscribeToPreviousUpgrade =
    previousUpgradeId || upgradeNumber > 1;

  const state = usePlayer(
    (state) => {
      const { mergedPlayer } = state;

      const containerSelector = containerUsePlayer?.(state);
      const upgradeSelector = upgradeUsePlayer?.(state);

      const upgradesSelector = mergeObjects(containerSelector, upgradeSelector);
      const mergedWithPurchase = mergeObjects(
        upgradesSelector,
        hasUpgradeSelection(state, containerId, upgradeNumber),
      );

      const currency = getUpgradeCurrency(config, containerConfig);
      const currencyValue = mergedPlayer.player[currency];

      const mergedWithOptions = mergeObjects(mergedWithPurchase, {
        hideBoughtUpgrades: mergedPlayer.player.hideBoughtUpgrades,
        canBuy:
          currencyValue.greaterThanOrEqualTo(config.cost) &&
          hasPreviousUpgrade(mergedPlayer, containerId, upgradeNumber, config),
      });

      let fullSelector = mergedWithOptions;

      if (shouldSubscribeToPreviousUpgrade) {
        const id =
          previousUpgradeId ?? createUpgradeId(containerId, upgradeNumber - 1);
        fullSelector = mergeObjects(
          fullSelector,
          hasUpgradeSelectionById(state, id),
        );
      }

      return fullSelector;
    },
    { useFormat: true },
  );

  const { player, mergedPlayer } = getPlayerState();

  function buy() {
    const { setMergedPlayer } = getPlayerState();

    setMergedPlayer((mergedPlayer) => {
      buyUpgrade(mergedPlayer, containerId, upgradeNumber);
    });
  }

  const purchased = hasUpgrade(mergedPlayer, containerId, upgradeNumber);

  const containerName =
    containerNameProperty === "auto" || containerNameProperty === undefined
      ? capitalizeString(containerId)
      : parseValueGetter(containerNameProperty, mergedPlayer);

  const name =
    config.name === "auto" || config.name === undefined
      ? `${containerName} Upgrade ${upgradeNumber}`
      : config.name;
  const description = parseValueGetter(config.description, mergedPlayer);

  const currency = getUpgradeCurrency(config, containerConfig);
  const currencyName = formatCurrencyName(currency);

  const previousUpgrade = hasPreviousUpgrade(
    player,
    containerId,
    upgradeNumber,
    config,
  );

  const forceShowValue = config.forceShow ?? containerConfig.forceShow ?? false;

  return (
    <UpgradeDisplay
      name={name}
      description={description}
      cost={cost}
      currencyName={currencyName}
      purchased={purchased}
      canBuy={state.canBuy}
      hasPreviousUpgrade={previousUpgrade}
      forceShow={forceShowValue}
      onClick={buy}
      {...props}
    />
  );
}

export default Upgrade;
