// Part 1 Test

function getSum(numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }

  return total;
}

function getAverage(numbers) {
  let total = getSum(numbers);
  let average = total / numbers.length;

  return average;
}

function getStringsLongerThan(words, number) {
  let longerWords = [];

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > number) {
      longerWords.push(words[i]);
    }
  }

  return longerWords;
}

function printNumbers(n) {
  if (n === 0) {
    return;
  }

  printNumbers(n - 1);
  console.log(n);
}

console.log("1. Sum:", getSum([10, 20, 30]));
console.log("2. Average:", getAverage([10, 20, 30]));
console.log(
  "3. Strings Longer Than 3:",
  getStringsLongerThan(["say", "hello", "in", "the", "morning"], 3)
);

console.log("4. Recursion:");
printNumbers(5);


