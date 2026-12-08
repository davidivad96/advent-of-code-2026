import { partOne } from "./partOne";
import { partTwo } from "./partTwo";

export type Input = {
  seed: string;
  pwd_start: number;
  pwd_length: number;
};

const preprocess = (text: string): Input => {
  const rows = text.split("\n");
  const [seed, pwd_start, pwd_length] = rows.map((row) => row.split(": ")[1]);
  return { seed, pwd_start: +pwd_start, pwd_length: +pwd_length };
};

export const runSolution = (text: string, isPartTwo: boolean) => {
  const input = preprocess(text);
  return isPartTwo ? partTwo(input) : partOne(input);
};
