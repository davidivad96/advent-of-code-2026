import { partOne } from "./partOne";
import { partTwo } from "./partTwo";

export type Input = string[];

const preprocess = (text: string): Input => text.split("\n");

export const runSolution = (text: string, isPartTwo: boolean) => {
  const input = preprocess(text);
  return isPartTwo ? partTwo(input) : partOne(input);
};
