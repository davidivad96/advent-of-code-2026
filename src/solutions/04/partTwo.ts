import { Input } from ".";

const calculate = (barcode: string) => {
  const N = barcode.length;

  for (let i = 1; i < N; i++) {
    const current = new Array(i).fill("?");
    let valid = true;

    for (let j = 0; j < barcode.length; j++) {
      const color = barcode[j];

      if (color === "?") continue;

      const index = j % i;

      if (current[index] !== "?" && current[index] !== color) {
        valid = false;
        break;
      }

      current[index] = color;
    }

    if (valid) return i;
  }

  return N;
};

export const partTwo = (input: Input) => calculate(input.join(""));
