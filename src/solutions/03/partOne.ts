import { Input } from ".";

export const partOne = (input: Input) =>
  input.reduce((count, row, i) => {
    for (let j = 0; j < row.length; j++) {
      if (row[j] !== "#") continue;

      for (let k = j + 1; k < row.length; k++) {
        if (row[k] !== "#") continue;

        const bottom = input[i + k - j];

        if (bottom?.[j] === "#" && bottom?.[k] === "#") {
          count++;
        }
      }
    }

    return count;
  }, 0);
