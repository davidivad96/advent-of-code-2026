import { Coordinates, Input, LocationType } from ".";

const calculateCoordinates = (id: string, input: Input): Coordinates => {
  const locations = input[id];

  const atLocation = locations.find(
    (location) => location.type === LocationType.AT,
  );
  if (atLocation) return atLocation.coordinates;

  const fromLocation = locations.find(
    (location) => location.type === LocationType.FROM,
  );
  if (fromLocation) {
    const {
      reference,
      movement: { x, y },
    } = fromLocation;
    const [x0, y0] = calculateCoordinates(reference, input);
    return [x0 + x, y0 + y];
  }

  const betweenLocation = locations.find(
    (location) => location.type === LocationType.BETWEEN,
  );
  if (betweenLocation) {
    const { referenceA, referenceB } = betweenLocation;
    const [[xA, yA], [xB, yB]] = [
      calculateCoordinates(referenceA, input),
      calculateCoordinates(referenceB, input),
    ];
    return [(xA + xB) / 2, (yA + yB) / 2];
  }

  throw new Error(`Unable to calculate coordinates for ${id}`);
};

export const partOne = (input: Input) =>
  calculateCoordinates("SHOVEL", input).join(",");
