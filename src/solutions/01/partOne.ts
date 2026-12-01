import { Input } from ".";

export const partOne = (input: Input) => {
  const occurrences = input.reduce<Record<string, number>>(
    (acc, value) => ({
      ...acc,
      [value]: (acc[value] ?? 0) + 1,
    }),
    {},
  );

  return Object.entries(occurrences)
    .toSorted(([, a], [, b]) => b - a)
    .slice(0, 3)
    .reduce((product, [key]) => product * +key, 1);
};
