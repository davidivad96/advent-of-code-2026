import { Input } from ".";

const PATTERN = "roygbv";
const PATTERN_LENGTH = PATTERN.length;

const distance = (a: string, b: string): number => {
  const indexA = PATTERN.indexOf(a);
  const indexB = PATTERN.indexOf(b);

  if (indexA === indexB) return PATTERN_LENGTH;
  if (indexB > indexA) return indexB - indexA;
  return PATTERN_LENGTH + indexB - indexA;
};

export const partOne = (input: Input) =>
  input
    .split("")
    .reduce(
      (prev, curr, i, arr) =>
        prev + (i < arr.length - 1 ? distance(curr, arr[i + 1]) : 0),
      distance(PATTERN[0], input[0]),
    );
