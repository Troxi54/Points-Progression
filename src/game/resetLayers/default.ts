import type { DefaultResetLayerConfig } from "./types";
import createDecimal from "@core/utils/decimal";

export default function getDefaultResetLayerConfig(): DefaultResetLayerConfig {
  return {
    goal: createDecimal(1e6),
    currency: "points",
    reset: () => ({}),
    preventReset: false,
    canPerform: true,
    reward: () => ({}),
    usesResetsCurrency: false,
  };
}
