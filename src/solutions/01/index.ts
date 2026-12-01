import { partOne } from "./partOne";
import { partTwo } from "./partTwo";

export type Input = number[];

const preprocess = (text: string): Input =>
  text.split("\n").map((line) => +line);

export const runSolution = (text: string, isPartTwo: boolean) => {
  const input = preprocess(text);
  return isPartTwo ? partTwo(input) : partOne(input);
};
