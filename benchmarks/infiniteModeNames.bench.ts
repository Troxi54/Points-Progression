import { createInfiniteModeLayerName } from "@game/infiniteMode/utils/name";
import { it } from "vitest";

const layers = 10;
const fps = 60;
const uses = 2;

it("infinite mode name generation", async ({ bench }) => {
  await bench("names", () => {
    for (let i = 0; i < layers; i++) {
      createInfiniteModeLayerName(i);
    }
  }).run({ iterations: fps * uses });
});
