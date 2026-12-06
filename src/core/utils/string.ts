import createDecimal from "./decimal";

export function capitalizeString(str: string): string {
  if (str.length === 0) return str;
  return str[0].toUpperCase() + str.slice(1);
}

export function stringIsExponentialDecimal(str: string): boolean {
  const decimalValue = createDecimal(str.toString());
  return (
    !decimalValue.isNan() &&
    decimalValue.isFinite() &&
    str.toLowerCase().includes("e")
  );
}

export function stringIsNumeric(str: string): boolean {
  str = str.trim();
  if (!str) return false;

  return !Number.isNaN(Number(str));
}

export function findFirstDifferenceIndex(a: string, b: string): number {
  let i = 0;
  const minLength = Math.min(a.length, b.length);

  while (i < minLength && a[i] === b[i]) {
    i++;
  }

  if (a.length === b.length && i === minLength) {
    return -1;
  }

  return i;
}

const vowels = "aeiou";
const consonants = "bcdfghjklmnpqrstvwxyz";

export function isVowel(char: string): boolean {
  return vowels.includes(char.toLowerCase());
}

export function isConsonant(char: string): boolean {
  return consonants.includes(char.toLowerCase());
}

export function endsWithVowel(value: string): boolean {
  return isVowel(value.at(-1) ?? "");
}

export function endsWithConsonant(value: string): boolean {
  return isConsonant(value.at(-1) ?? "");
}
