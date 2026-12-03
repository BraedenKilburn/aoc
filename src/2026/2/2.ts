import distanceTraveled from './1.ts';

// If you go backwards starting at 'r' in the roygbv string,
// that is the order for the longest distance traveled
const ORDER = 'rvbgyo';

export default function partTwo(inputArray: string[]): number {
  inputArray.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  return distanceTraveled(inputArray);
}
