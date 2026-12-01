export default function partOne(inputArray: string[]): number {
  const occurances: Map<string, number> = new Map();
  inputArray.forEach((id) => {
    const count = occurances.get(id) ?? 0;
    occurances.set(id, count + 1);
  });

  const occuranceArray = Array.from(occurances);
  occuranceArray.sort((a, b) => {
    return b[1] - a[1];
  });

  const topThree = occuranceArray.slice(0, 3);
  return topThree.reduce((prev, curr) => prev * parseInt(curr[0]), 1);
}
