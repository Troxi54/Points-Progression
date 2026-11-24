import { formatBestRunTime } from "@core/format/time";
import formulas from "@game/formulas/data";
import { everPerformed } from "@game/resetLayers/utils/get";
import { createUpgradeContainerConfig } from "@game/upgrades/utils/create";
import { hasOneOfUpgrades } from "@game/upgrades/utils/has";

const tierUpgrades = createUpgradeContainerConfig({
  id: "tier",
  resetsBy: "vermyros",
  playerSelector: ({ mergedPlayer }) => ({
    everPerformedVermyros: everPerformed(mergedPlayer, "vermyros"),
  }),
  spendCurrency: ({ player }) =>
    !hasOneOfUpgrades(player, {
      vermyros: [1],
      nullith: [1],
    }),
  forceShow: ({ player }) => everPerformed(player, "vermyros"),
  upgrades: [
    {
      id: "tier_1",
      description:
        "Prevents Reset upgrades from spending Points and keeps Reset Upgrade 1",
      cost: 1e27,
      keeps: { reset: [1] },
    },
    {
      id: "tier_2",
      description: "Keeps Reset Upgrade 2",
      cost: 1e32,
      keeps: { reset: [2] },
    },
    {
      id: "tier_3",
      description: (mergedPlayer) =>
        `Unlocks offline Tier Resets, maintains ${formatBestRunTime(
          formulas.firstResetLayerRunLimit(mergedPlayer),
        )} best run time, and disables auto Reset on Tier reset `,
      cost: 1e40,
    },
    {
      id: "tier_4",
      description:
        "Unlocks Ampliflux, automatically updates Best Points, and removes Auto Reset toggle",
      cost: 1e62,
    },
    {
      id: "tier_5",
      description: "Prevents Ampliflux Upgrade from spending Ampliflux",
      cost: 1e74,
    },
    {
      id: "tier_6",
      description: "Automates Ampliflux Upgrade",
      cost: 1e82,
    },
  ],
});

export default tierUpgrades;
