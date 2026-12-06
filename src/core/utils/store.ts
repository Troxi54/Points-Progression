import { isDecimal } from "./decimal";
import { isObject, objectKeys } from "./object";

export function storeComparer<T, O>(a: T, b: O): boolean {
  const isAObject = isObject(a);
  const isBObject = isObject(b);

  if (!isAObject || !isBObject) {
    return Object.is(a, b);
  }

  if (isDecimal(a) && isDecimal(b)) {
    return a.equals(b);
  }

  const bothObjects = isAObject && isBObject;
  if (bothObjects) {
    const keysA = objectKeys(a);
    const keysB = objectKeys(b);

    if (keysA.length !== keysB.length) {
      return false;
    }

    for (const keyA of keysA) {
      if (!(keyA in b)) return false;

      const valueA = a[keyA];
      const valueB = b[keyA as unknown as keyof typeof b];

      if (isDecimal(valueA) && isDecimal(valueB) && valueA.notEquals(valueB)) {
        return false;
      }

      const bothValuesAreObjects = isObject(valueA) && isObject(valueB);
      if (bothValuesAreObjects) continue;

      if (!Object.is(valueA, valueB)) {
        return false;
      }
    }
  }

  return true;
}
