import { partOne } from "./partOne";
import { partTwo } from "./partTwo";

export enum LocationType {
  AT = "at",
  FROM = "from",
  BETWEEN = "between",
}

export type Coordinates = [number, number];

export type Location =
  | {
      type: LocationType.AT;
      coordinates: Coordinates;
    }
  | {
      type: LocationType.FROM;
      reference: string;
      movement: { x: number; y: number };
    }
  | {
      type: LocationType.BETWEEN;
      referenceA: string;
      referenceB: string;
    };

export type Input = Record<string, Location[]>;

const preprocess = (text: string): Input => {
  const result: Input = {};

  const rows = text.split("\n");
  rows.forEach((row) => {
    let match = row.match(/([A-Z]+) is at (\d+),(\d+)/);
    if (match) {
      const [, id, x, y] = match;
      result[id] = [
        ...(result[id] || []),
        {
          type: LocationType.AT,
          coordinates: [+x, +y],
        },
      ];
    }
    match = row.match(/([A-Z]+) is ([\+|\-]\d+),([\+|\-]\d+) from ([A-Z]+)/);
    if (match) {
      const [, id, x, y, reference] = match;
      result[id] = [
        ...(result[id] || []),
        {
          type: LocationType.FROM,
          reference,
          movement: { x: +x, y: +y },
        },
      ];
    }
    match = row.match(/([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/);
    if (match) {
      const [, id, referenceA, referenceB] = match;
      result[id] = [
        ...(result[id] || []),
        {
          type: LocationType.BETWEEN,
          referenceA,
          referenceB,
        },
      ];
    }
  });

  return result;
};

export const runSolution = (text: string, isPartTwo: boolean) => {
  const input = preprocess(text);
  return isPartTwo ? partTwo(input) : partOne(input);
};
