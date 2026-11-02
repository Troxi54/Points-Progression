import { assert } from "vitest";
import { infiniteModeTotalNameCombinations } from "./names";
import { createInfiniteModeResetLayerName } from "./utils/create";

const names = new Set<string>();

for (let layer = 0; layer < infiniteModeTotalNameCombinations; layer++) {
  const name = createInfiniteModeResetLayerName(layer);

  console.log(layer, name);

  assert(!names.has(name), `Duplicate name "${name}" at layer ${layer}`);

  names.add(name);
}

console.log(`Generated ${names.size} unique names`);
