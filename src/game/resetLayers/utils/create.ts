import type { DimensionId } from "@game/dimensions/ids";
import type {
  BuiltResetLayerConfig,
  PartialResetLayerConfig,
  PartialResetLayerContainerConfig,
  ResetLayerContainerConfig,
} from "../types";
import {
  mergeObjects,
  objectEntries,
  objectFromEntries,
} from "@core/utils/object";
import { upgradesKeptByUpgrades } from "@game/upgrades/data";
import { getUpgradeContainerConfig } from "@game/upgrades/utils/get";
import { hasOneOfUpgradesById, hasUpgrade } from "@game/upgrades/utils/has";
import { createUpgradeId } from "@game/upgrades/utils/id";
import getDefaultResetLayerConfig from "../default";
import { setResetLayerPlayerData } from "./set";

export function defineResetLayer<D extends DimensionId>(
  resetLayer: PartialResetLayerConfig<D>,
): PartialResetLayerConfig<D> {
  return resetLayer;
}

export function createResetLayerConfig(
  resetLayerConfig: PartialResetLayerConfig,
  dimensionId: DimensionId,
): BuiltResetLayerConfig {
  const defaultResetLayer = getDefaultResetLayerConfig();
  const newResetLayer = mergeObjects(
    defaultResetLayer,
    resetLayerConfig,
  ) as BuiltResetLayerConfig;

  newResetLayer.dimensionId = dimensionId;

  const oldResetFn = newResetLayer.reset;

  const resetLayerId = newResetLayer.id;
  newResetLayer.reset = function (
    mergedPlayer,
    defaultMergedPlayer,
    currentTime,
    sourceMergedPlayer = mergedPlayer,
  ) {
    oldResetFn(
      mergedPlayer,
      defaultMergedPlayer,
      currentTime,
      sourceMergedPlayer,
    );

    const { player } = mergedPlayer;

    setResetLayerPlayerData(player, resetLayerId, {
      everPerformed: true,
      startedDate: currentTime,
    });

    for (const [containerId, upgradeContainer] of objectEntries(
      player.upgrades,
    )) {
      if (!upgradeContainer) continue;

      const { resetsBy } = getUpgradeContainerConfig(containerId);
      if (resetsBy !== resetLayerId) continue;

      player.upgrades[containerId] = upgradeContainer.map((bought, index) => {
        if (!bought) return false;

        const upgradeNumber = index + 1;

        if (!hasUpgrade(sourceMergedPlayer, containerId, upgradeNumber)) {
          return false;
        }

        const upgradeId = createUpgradeId(containerId, upgradeNumber);
        const keptByUpgrades = upgradesKeptByUpgrades[upgradeId];

        if (!keptByUpgrades) return false;

        return hasOneOfUpgradesById(mergedPlayer, keptByUpgrades);
      });
    }
  };

  return newResetLayer;
}

export function createResetLayerContainer(
  container: PartialResetLayerContainerConfig,
): ResetLayerContainerConfig {
  return objectFromEntries(
    objectEntries(container).map(([dimensionId, dimensionLayers]) => {
      const newDimensionLayers = dimensionLayers.map((layer) =>
        createResetLayerConfig(layer, dimensionId),
      );
      return [dimensionId, newDimensionLayers];
    }),
  ) as ResetLayerContainerConfig;
}
