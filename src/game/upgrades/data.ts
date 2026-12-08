import type { UpgradeContainersConfig } from "./types";
import dertointUpgrades from "./containers/dertoint";
import levelUpgrades from "./containers/level";
import mallirtUpgrades from "./containers/mallirt";
import nullithUpgrades from "./containers/nullith";
import resetUpgrades from "./containers/reset";
import tierUpgrades from "./containers/tier";
import vermyrosUpgrades from "./containers/vermyros";
import xagyrosUpgrades from "./containers/xagyros";
import {
  createUpgradeContainersById,
  createUpgradesKeptByUpgrades,
} from "./utils/create";

export const upgradeContainers: UpgradeContainersConfig = [
  resetUpgrades,
  tierUpgrades,
  vermyrosUpgrades,
  nullithUpgrades,
  dertointUpgrades,
  mallirtUpgrades,
  levelUpgrades,
  xagyrosUpgrades,
];

export const upgradeContainersById =
  createUpgradeContainersById(upgradeContainers);

export const upgradesKeptByUpgrades = createUpgradesKeptByUpgrades(
  upgradeContainersById,
);
