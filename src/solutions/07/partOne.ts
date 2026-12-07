import { Coordinates, Input, LocationType } from ".";

export const calculateCoordinates = (id: string, input: Input): Coordinates => {
  const location = input[id];

  switch (location.type) {
    case LocationType.AT:
      return location.coordinates;
    case LocationType.FROM: {
      const {
        reference,
        movement: { x, y },
      } = location;
      const [x0, y0] = calculateCoordinates(reference, input);
      return [x0 + x, y0 + y];
    }
    case LocationType.BETWEEN: {
      const { referenceA, referenceB } = location;
      const [[xA, yA], [xB, yB]] = [
        calculateCoordinates(referenceA, input),
        calculateCoordinates(referenceB, input),
      ];
      return [(xA + xB) / 2, (yA + yB) / 2];
    }
    default:
      throw new Error(`Unable to calculate coordinates for ${id}`);
  }
};

export const partOne = (input: Input) =>
  calculateCoordinates("SHOVEL", input).join(",");
