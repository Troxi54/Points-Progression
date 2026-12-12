import { hasNexusLevel } from "@game/features/nexus/utils/has";
import { isXagyrosStateActive } from "@game/features/xagyrosStates/utils/get";
import { areShardsUnlocked } from "@game/infiniteMode/features/shards/utils/is";
import { everPerformed } from "@game/resetLayers/utils/get";
import { hasOneOfUpgrades, hasUpgradeById } from "@game/upgrades/utils/has";
import { createCurrencyContainerConfig } from "./utils/create";
import { getCachedCurrencyProp } from "./utils/get";

const currencyConfig = createCurrencyContainerConfig({
  points: {
    layer: 1,
    name: null,
    affects: {
      madeNullithResets: {
        works: ({ player }) => hasNexusLevel(player, 1),
      },
    },
    passiveGainWorks: true,
  },
  madeTierTimes: {
    layer: 2,
    name: "Tier Reset",
    affects: {
      points: {},
      dertoints: {
        works: ({ player }) => hasNexusLevel(player, 5),
      },
    },
    passiveGainWorks: ({ player }) => hasUpgradeById(player, "vermyros_2"),
  },
  ampliflux: {
    layer: 2,
    affects: {
      points: {},
      madeTierTimes: {
        works: ({ player }) => hasNexusLevel(player, 6),
      },
    },
    passiveGainWorks: ({ player }) => hasUpgradeById(player, "tier_4"),
  },
  vermytes: {
    layer: 3,
    name: "Vermyte",
    affects: {
      score: {
        works: ({ player }) => hasNexusLevel(player, 9),
      },
    },
    passiveGainWorks: ({ player }) =>
      hasOneOfUpgrades(player, { vermyros: [4, 5, 6, 7] }),
  },
  vermora: {
    layer: 3,
    affects: {
      ampliflux: {},
      amplivoid: {
        works: ({ player }) => hasNexusLevel(player, 8),
      },
    },
    passiveGainWorks: ({ player }) => everPerformed(player, "vermyros"),
  },
  energyReactors: {
    layer: 3,
    name: "Energy Reactor",
    affects: {
      energy: {},
      cores: {
        works: ({ player }) => hasNexusLevel(player, 11),
      },
    },
    passiveGainWorks: ({ player }) => hasUpgradeById(player, "vermyros_8"),
  },
  energy: {
    layer: 3,
    affects: {
      points: {},
      xagoraDertoints: {
        works: ({ player }) => hasNexusLevel(player, 12),
      },
      xagoraPoints: {
        works: ({ player }) => hasNexusLevel(player, 12),
      },
      xagoraNullithResets: {
        works: ({ player }) => hasNexusLevel(player, 12),
      },
      xagoraNux: {
        works: ({ player }) => hasNexusLevel(player, 12),
      },
    },
    passiveGainWorks: ({ player }) => hasUpgradeById(player, "vermyros_8"),
  },
  cores: {
    layer: 3,
    name: "Core",
    affects: {
      energyReactors: {},
      score: {
        works: ({ player }) => hasNexusLevel(player, 13),
      },
    },
    passiveGainWorks: ({ player }) =>
      hasOneOfUpgrades(player, { nullith: [3, 4, 5, 6] }),
  },
  darkEnergy: {
    layer: 3,
    name: "Dark Energy",
    affects: "energyReactors",
    passiveGainWorks: ({ player }) =>
      hasUpgradeById(player, "vermyros_10") || everPerformed(player, "nullith"),
  },
  madeNullithResets: {
    layer: 4,
    name: "Nullith Reset",
    affects: { points: {}, vermytes: {}, energy: {} },
    effectMode: "multiply",
    passiveGainWorks: ({ player }) => hasUpgradeById(player, "nullith_5"),
  },
  nullions: {
    layer: 4,
    name: "Nullion",
    affects: "madeNullithResets",
    passiveGainWorks: ({ player }) =>
      hasOneOfUpgrades(player, { nullith: [7, 8, 9, 10] }),
  },
  dertoints: {
    dimensionId: "sliph",
    layer: 1,
    name: "Dertoint",
    affects: {
      darkEnergy: {
        mode: "pow",
      },
      xagoraDertoints: {
        works: ({ player }) => everPerformed(player, "xagyros"),
      },
      xagoraPoints: { works: ({ player }) => everPerformed(player, "xagyros") },
      xagoraNullithResets: {
        works: ({ player }) => everPerformed(player, "xagyros"),
      },
      xagoraNux: { works: ({ player }) => everPerformed(player, "xagyros") },
    },
    passiveGainWorks: true,
  },
  mallirtTotalDertoints: {
    dimensionId: "sliph",
    layer: 1,
    name: "Total Dertoint",
    affects: "dertoints",
    passiveGainWorks: ({ player }) =>
      hasOneOfUpgrades(player, { level: [2, 3, 4, 5, 6] }),
  },
  cappergy: {
    dimensionId: "sliph",
    layer: 1,
    affects: "dertoints",
    effectMode: "pow",
    passiveGainWorks: ({ cachedPlayer }) =>
      getCachedCurrencyProp(cachedPlayer, "cappergy", "gain").greaterThan(0),
    effectWorks: false,
  },
  score: {
    dimensionId: "sliph",
    layer: 2,
    affects: "XP",
  },
  XP: {
    dimensionId: "sliph",
    layer: 2,
    passiveGainWorks: true,
  },
  nux: {
    layer: 4,
    affects: "madeNullithResets",
  },
  amplivoid: {
    dimensionId: "sliph",
    layer: 2,
    affects: "ampliflux",
    passiveGainWorks: ({ player }) => hasUpgradeById(player, "level_4"),
  },
  xagytes: {
    dimensionId: "sliph",
    layer: 3,
    name: "Xagyte",
    affects: {
      xagoraDertoints: {},
      xagoraPoints: {},
      xagoraNullithResets: {},
      xagoraNux: {},
    },
  },
  xagoraDertoints: {
    dimensionId: "sliph",
    layer: 3,
    name: "Xagora",
    affects: "dertoints",
    passiveGainWorks: ({ player }) => isXagyrosStateActive(player, "dertoints"),
  },
  xagoraPoints: {
    dimensionId: "sliph",
    layer: 3,
    name: "Xagora",
    affects: "points",
    passiveGainWorks: ({ player }) => isXagyrosStateActive(player, "points"),
  },
  xagoraNullithResets: {
    dimensionId: "sliph",
    layer: 3,
    name: "Xagora",
    affects: "madeNullithResets",
    passiveGainWorks: ({ player }) =>
      isXagyrosStateActive(player, "nullithResets"),
  },
  xagoraNux: {
    dimensionId: "sliph",
    layer: 3,
    name: "Xagora",
    affects: "nux",
    passiveGainWorks: ({ player }) => isXagyrosStateActive(player, "nux"),
  },
  antiPoints: {
    layer: 4,
    name: "Anti Point",
    affects: {
      points: {
        works: ({ player }) => player.enteredAntinefit,
        mode: "pow",
      },
      beneflux: {
        works: ({ player }) => !player.enteredAntinefit,
      },
    },
    passiveGainWorks: ({ player }) => player.enteredAntinefit,
  },
  beneflux: {
    layer: 4,
    passiveGainWorks: ({ player }) =>
      player.everLeftAntinefit && !player.enteredAntinefit,
  },
  shards: {
    infiniteMode: true,
    dimensionId: null,
    affects: {
      pints: {},
    },
    passiveGainWorks: ({ player }) => areShardsUnlocked(player),
  },
});

export default currencyConfig;
