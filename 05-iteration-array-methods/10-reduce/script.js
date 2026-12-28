const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const sum = numbers.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
);

console.log(sum);
