import { Input } from ".";

export const partTwo = (input: Input) => {
  const occurrences = input.reduce<Record<string, number>>(
    (acc, value) => ({
      ...acc,
      [value]: (acc[value] ?? 0) + 1,
    }),
    {},
  );

  return Object.entries(occurrences)
    .toSorted(([, a], [, b]) => a - b)
    .slice(0, 3)
    .reduce((product, [key]) => product * +key, 1);
};
