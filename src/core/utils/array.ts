export function copyArray<T>(array: readonly T[]): T[] {
  return array.slice();
}

export function isEmpty(array: readonly unknown[]): boolean {
  return array.length === 0;
}

export function arrayLastIndex(array: readonly unknown[]): number {
  return array.length - 1;
}

export function setWithFill<T>(array: T[], index: number, value: T, fill: T) {
  const previousLength = array.length;

  if (index >= previousLength) {
    array.length = index + 1;

    array.fill(fill, previousLength, index);
  }
  array[index] = value;
}

export function loopArray<T>(array: T[]): T[] {
  return array.length > 0 ? [...array, array[0]] : array;
}
