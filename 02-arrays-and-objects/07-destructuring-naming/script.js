const firstName = "John";
const lastName = "Doe";
const age = 34;

const person = {
  firstName,
  lastName,
  age,
};

const todo = {
  id: 1,
  title: "Take out trash",
  user: {
    name: "John",
  },
};

const { id, title, user } = todo;

const numbers = [23, 67, 33, 49];

const [first, second, ...rest] = numbers;

console.log(first, second, rest);
