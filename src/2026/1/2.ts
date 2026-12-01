export default function partTwo(inputArray: string[]): number {
  const occurances: Map<string, number> = new Map();
  inputArray.forEach((id) => {
    const count = occurances.get(id) ?? 0;
    occurances.set(id, count + 1);
  });

  const occuranceArray = Array.from(occurances);
  occuranceArray.sort((a, b) => {
    return a[1] - b[1];
  });

  const bottomThree = occuranceArray.slice(0, 3);
  return bottomThree.reduce((prev, curr) => prev * parseInt(curr[0]), 1);
}
