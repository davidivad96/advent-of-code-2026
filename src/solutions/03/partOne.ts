import { Input } from ".";

export const partOne = (input: Input) => {
  let counter = 0;
  for (const [i, row] of input.entries()) {
    for (let j = 0; j < row.length; j++) {
      if (row[j] === "#") {
        for (let k = j + 1; k < row.length; k++) {
          if (row[k] === "#") {
            const distance = k - j;
            if (
              input[i + distance]?.[j] === "#" &&
              input[i + distance]?.[k] == "#"
            )
              counter++;
          }
        }
      }
    }
  }
  return counter;
};
