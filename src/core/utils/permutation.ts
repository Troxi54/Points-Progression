export function permuteIndex(
  index: number,
  seed: number,
  size: number,
): number {
  if (size <= 1) return 0;

  let bits = Math.ceil(Math.log2(size));
  if (bits % 2 !== 0) bits++;

  const halfBits = bits / 2;
  const halfRange = 2 ** halfBits;
  const mask = halfRange - 1;
  const normalizedSeed = seed >>> 0;

  const permute = (value: number): number => {
    let left = Math.floor(value / halfRange);
    let right = value % halfRange;

    for (let round = 0; round < 6; round++) {
      let hash =
        (right ^ normalizedSeed ^ Math.imul(round + 1, 0x9e3779b9)) >>> 0;

      hash = Math.imul(hash ^ (hash >>> 16), 0x7feb352d) >>> 0;
      hash = Math.imul(hash ^ (hash >>> 15), 0x846ca68b) >>> 0;
      hash = (hash ^ (hash >>> 16)) >>> 0;

      const nextLeft = right;
      const nextRight = (left ^ (hash & mask)) & mask;

      left = nextLeft;
      right = nextRight;
    }

    return left * halfRange + right;
  };

  let value = index;

  do {
    value = permute(value);
  } while (value >= size);

  return value;
}
