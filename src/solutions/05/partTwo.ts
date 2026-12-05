import { Input, Operation } from ".";
import { apply } from "./partOne";

const MAX_VALUE = 9999;

export const applySafe = (value: number, operation: Operation): number => {
  const result = apply(value, operation);

  return result <= MAX_VALUE ? result : value;
};

export const partTwo = (input: Input) => {
  const states = new Set<number>([0]);

  for (const current of states) {
    for (const operation of input) {
      const newState = applySafe(current, operation);

      if (!states.has(newState)) {
        states.add(newState);
      }
    }
  }

  return [...states].reduce((sum, val) => sum + val, 0);
};
