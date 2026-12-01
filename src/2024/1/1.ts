export default function partOne(
  leftList: number[],
  rightList: number[],
): number {
  const sortedLeft = leftList.toSorted((a, b) => a - b);
  const sortedRight = rightList.toSorted((a, b) => a - b);
  return sortedLeft.reduce(
    (acc, curr, index) => acc + Math.abs(curr - sortedRight[index]),
    0,
  );
}
