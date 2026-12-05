import { Input } from ".";

const MIN_LENGTH = 2;
const MAX_LENGTH = 8;

function* genBarcodes(
  characters: string[],
  n: number,
  current: string = "",
): Generator<string> {
  if (current.length === n) {
    yield current;
    return;
  }

  for (const char of characters) {
    yield* genBarcodes(characters, n, current.concat(char));
  }
}

const getUniqueCharacters = (string: string) => [
  ...new Set(string.split("").filter((char) => char !== "?")),
];

const isValid = (actual: string, current: string) =>
  actual
    .split("")
    .every((char, i) => char === "?" || char === current[i % current.length]);

const calculate = (barcode: string) => {
  const uniqueCharacters = getUniqueCharacters(barcode);

  if (uniqueCharacters.length < 2) return 1;

  for (let i = MIN_LENGTH; i <= MAX_LENGTH; i++) {
    for (const currentBarcode of genBarcodes(uniqueCharacters, i)) {
      if (isValid(barcode, currentBarcode)) {
        return currentBarcode.length;
      }
    }
  }
};

export const partOne = (input: Input) =>
  input.reduce((sum, curr) => sum + calculate(curr)!, 0);
