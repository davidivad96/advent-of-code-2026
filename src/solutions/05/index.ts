import { partOne } from "./partOne";
import { partTwo } from "./partTwo";

export enum OperationType {
  APPEND = "append",
  MULTIPLY = "multiply",
  DIVIDE = "divide",
  REPLACE = "replace",
  OCT = "oct",
  BKSP = "bksp",
}

export type OperationZero = {
  type: OperationType;
};
export type OperationOne = {
  type: OperationType;
  number: number;
};
export type OperationTwo = {
  type: OperationType;
  numberA: number;
  numberB: number;
};

export type Operation = OperationZero | OperationOne | OperationTwo;

export type Input = Operation[];

const preprocess = (text: string): Input => {
  const rawOperations = text.split(" ");
  const operations: Operation[] = [];

  for (const rawOperation of rawOperations) {
    if (rawOperation.match(/\[bksp\]/))
      operations.push({ type: OperationType.BKSP });
    if (rawOperation.match(/\[oct\]/))
      operations.push({ type: OperationType.OCT });
    let result = rawOperation.match(/\[(\d)\]/);
    if (result) {
      operations.push({ type: OperationType.APPEND, number: +result[1] });
    }
    result = rawOperation.match(/\[\*(\d)\]/);
    if (result) {
      operations.push({ type: OperationType.MULTIPLY, number: +result[1] });
    }
    result = rawOperation.match(/\[\/(\d)\]/);
    if (result) {
      operations.push({ type: OperationType.DIVIDE, number: +result[1] });
    }
    result = rawOperation.match(/\[(\d)->(\d)\]/);
    if (result) {
      operations.push({
        type: OperationType.REPLACE,
        numberA: +result[1],
        numberB: +result[2],
      });
    }
  }

  return operations;
};

export const runSolution = (text: string, isPartTwo: boolean) => {
  const input = preprocess(text);
  return isPartTwo ? partTwo(input) : partOne(input);
};
