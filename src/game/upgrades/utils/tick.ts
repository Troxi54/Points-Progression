import type { MergedPlayer } from "@game/player/merged/types";
import { parseValueGetter } from "@game/player/utils";
import { upgradeAutomationConditions } from "../automation";
import { upgradeContainers } from "../data";
import { buyUpgradeById } from "./buy";

export function tickUpgradeAutobuy(mergedPlayer: MergedPlayer) {
  for (const container of upgradeContainers) {
    for (const upgrade of container.upgrades) {
      const { id } = upgrade;

      const automationConditions = upgradeAutomationConditions[id];
      if (!automationConditions) continue;

      const shouldAutobuy = automationConditions.some((getter) =>
        parseValueGetter(getter, mergedPlayer),
      );
      if (!shouldAutobuy) continue;

      buyUpgradeById(mergedPlayer, id);
    }
  }
}
