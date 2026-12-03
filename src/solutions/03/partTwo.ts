import { Input } from ".";

export const partTwo = (input: Input) =>
  input.reduce((count, row, i) => {
    for (let j = 0; j < row.length; j++) {
      if (row[j] !== "#") continue;

      for (let k = i; k < input.length; k++) {
        for (let l = j + 1; l < row.length; l++) {
          if (input[k][l] !== "#") continue;

          const distanceH = l - j;
          const distanceV = k - i;

          if (
            input[k + distanceH]?.[l - distanceV] === "#" &&
            input[i + distanceH]?.[j - distanceV] === "#"
          ) {
            count++;
          }
        }
      }
    }

    return count;
  }, 0);
