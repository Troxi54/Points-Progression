import { createUpgradeContainerConfig } from "@game/upgrades/utils/create";

const nullithUpgrades = createUpgradeContainerConfig({
  id: "nullith",
  upgrades: [
    {
      id: "nullith_1",
      description:
        "Automates Reset and Tier upgrades, prevents Reset, Tier, and Vermyros upgrades, and Core Upgrade from spending anything",
      cost: 49674,
    },
    {
      id: "nullith_2",
      description:
        "Prevents converting Energy into Cores from resetting Energy Reactors, automates Vermyros upgrades, and keeps all Reset, Tier, and 1-4 Vermyros upgrades",
      cost: "7.438e323",
      keeps: { reset: "all", tier: "all", vermyros: [1, 2, 3, 4] },
    },
    {
      id: "nullith_3",
      description:
        "Keeps Amplivault Level and 5-8 Vermyros upgrades, and generates Cores equal to 0.1% of the Cores you could gain",
      cost: "1.905e375",
      keeps: { vermyros: [5, 6, 7, 8] },
    },
    {
      id: "nullith_4",
      description:
        "Unlocks Nullifice and offline Nullith Resets, automates Core upgrade, keeps 9-10 Vermyros upgrades, and generates Cores equal to 1% of the Cores you could gain",
      cost: "9.064e435",
      keeps: { vermyros: [9, 10] },
    },
    {
      id: "nullith_5",
      description: `Unlocks Sliph, enables passive Nullith Reset generation, removes Auto Nullith toggle, and generates Cores equal to 10% of the Cores you could gain`,
      cost: "1e1000",
    },
    {
      id: "nullith_6",
      description:
        "Unlocks Nuxar, generates Cores equal to 100% of the Cores you could gain, and removes Core button",
      cost: "1e1150",
    },
    {
      id: "nullith_7",
      description:
        "Generates Nullions equal to 0.1% of your Nullith Reset generation",
      cost: "1e1200",
    },
    {
      id: "nullith_8",
      description:
        "Unlocks Nexus and generates Nullions equal to 1% of your Nullith Reset generation. Also unlocks Infinite Mode (optional side content)",
      cost: "1e1250",
    },
    {
      id: "nullith_9",
      description:
        "Generates Nullions equal to 10% of your Nullith Reset generation",
      cost: "1e2000",
    },
    {
      id: "nullith_10",
      description:
        "Generates Nullions equal to 100% of your Nullith Reset generation",
      cost: "1e4025",
    },
    {
      id: "nullith_11",
      description: "Generates Nullions equal to 0.001% of your Nullith Resets",
      cost: "1e4650",
    },
    {
      id: "nullith_12",
      description:
        "Unlocks Antinefit and generates Nullions equal to 0.01% of your Nullith Resets",
      cost: "1e5650",
    },
    {
      id: "nullith_13",
      description: "Generates Nullions equal to 0.1% of your Nullith Resets",
      cost: "1e6300",
    },
    {
      id: "nullith_14",
      description: "Generates Nullions equal to 1% of your Nullith Resets",
      cost: "1e9075",
    },
  ],
});

export default nullithUpgrades;
