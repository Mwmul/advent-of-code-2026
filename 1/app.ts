import numbers from "./data.ts";

const numberMap: Record<number, number> = {};

for (const num of numbers) {
  if (numberMap[num]) numberMap[num]++;
  if (!numberMap[num]) numberMap[num] = 1;
}

const numberTuples: [number, number][] = [];

for (const key in numberMap) {
  numberTuples.push([+key, numberMap[key]]);
}

const sortedTuples = numberTuples.toSorted((a, b) => b[1] - a[1]);

const mostCommonSum = sortedTuples
  .splice(0, 3)
  .reduce((acc, curr) => acc * curr[0], 1);

const leastCommonSum = sortedTuples
  .toReversed()
  .splice(0, 3)
  .reduce((acc, curr) => acc * curr[0], 1);

console.log({ mostCommonSum, leastCommonSum });
