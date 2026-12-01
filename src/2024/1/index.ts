import partOne from './1';
import partTwo from './2';
import input from './input.txt';

const inputArray = input.trim().split('\n');

// Separate the left and right lists
const [leftList, rightList] = inputArray
  .flatMap((line) => line.split(/\s+/))
  .reduce<[number[], number[]]>(
    ([left, right], num, index) => {
      (index % 2 === 0 ? left : right).push(parseInt(num, 10));
      return [left, right];
    },
    [[], []],
  );

const start = performance.now();

const one = partOne(leftList, rightList);

const lap = performance.now();

const two = partTwo(leftList, rightList);

const end = performance.now();

console.log(`🎄 Part One: ${one}`);
console.log(`🎄 Part Two: ${two}`);

console.log(`⏰ The script took ${end - start}ms to run.`);
console.log(`⏰ Part one took ${lap - start}ms to run.`);
console.log(`⏰ Part two took ${end - lap}ms to run.`);
