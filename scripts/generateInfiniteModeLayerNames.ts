import { infiniteModeTotalNameCombinations } from "../src/game/infiniteMode/names";
import { createInfiniteModeLayerName } from "../src/game/infiniteMode/utils/name";

const names = Array.from(
  { length: infiniteModeTotalNameCombinations },
  (_, index) => createInfiniteModeLayerName(index),
);

console.log(
  `Total combinations: ${names.length}\n${names
    .map((name, index) => `${index}: ${name}`)
    .join("\n")}`,
);
