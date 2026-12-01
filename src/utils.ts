export const mod = (n: number, m: number) => ((n % m) + m) % m;

export const sum = (arr: number[]) => arr.reduce((acc, n) => acc + n, 0);

export const multiply = (arr: number[]) => arr.reduce((mul, n) => mul * n, 1);

export const allEqual = (arr: any[]) => arr.every((x) => x === arr[0]);

export const replaceCharAt = (str: string, i: number, char: string) =>
  str
    .slice(0, i)
    .concat(char)
    .concat(str.slice(i + 1));

export const inRange = (n: number, [min, max]: [number, number]) =>
  n >= min && n <= max;

export const mergeRanges = (ranges: [number, number][]) => {
  const sortedRanges = ranges.toSorted((a, b) => a[0] - b[0]);
  const result = [sortedRanges[0]];
  for (const range of sortedRanges.slice(1)) {
    const lastRange = result[result.length - 1];
    if (inRange(range[0], lastRange)) {
      lastRange[1] = Math.max(range[1], lastRange[1]);
    } else {
      result.push(range);
    }
  }
  return result;
};
