import { Input, Operation, OperationType } from ".";

const MAX_LENGTH = 3;

function* genCombinations(
  operations: Operation[],
  n: number,
  current: Operation[] = [],
): Generator<Operation[]> {
  if (current.length === n) {
    yield current;
    return;
  }

  for (const operation of operations) {
    yield* genCombinations(operations, n, [...current, operation]);
  }
}

const apply = (current: number, operation: Operation): number => {
  switch (operation.type) {
    case OperationType.APPEND: {
      return +`${current || ""}${operation.number}`;
    }
    case OperationType.MULTIPLY: {
      return +current * operation.number;
    }
    case OperationType.DIVIDE: {
      return Math.floor(+current / operation.number);
    }
    case OperationType.REPLACE: {
      return +current
        .toString()
        .replaceAll(operation.numberA.toString(), operation.numberB.toString());
    }
    case OperationType.OCT: {
      return +current.toString(8);
    }
    case OperationType.BKSP: {
      return +current.toString().slice(0, -1);
    }
    default:
      return current;
  }
};

const applyAll = (operations: Operation[]) => {
  let result = 0;

  for (const operation of operations) {
    result = apply(result, operation);
  }

  return result;
};

export const partOne = (input: Input) => {
  const results = new Set<number>();
  let sum = 0;

  for (let i = 1; i <= MAX_LENGTH; i++) {
    for (const combination of genCombinations(input, i)) {
      const result = applyAll(combination);

      if (!results.has(result)) {
        results.add(result);
        sum += result;
      }
    }
  }

  return sum;
};
