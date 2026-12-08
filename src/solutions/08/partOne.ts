import { Input } from ".";

export const reverse = (str: string) => [...str].reverse().join("");

export const partOne = ({ seed, pwd_start, pwd_length }: Input) => {
  let extendedSeed = seed;
  let i = 0;
  while (extendedSeed.length < pwd_start + pwd_length) {
    extendedSeed += reverse(extendedSeed.slice(i, i * 2 + 1));
    i++;
  }
  return extendedSeed.slice(pwd_start - 1, pwd_start + pwd_length - 1);
};
