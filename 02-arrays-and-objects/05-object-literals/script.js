let x;

const person = {
  name: "John doe",
  age: 30,
  isAdmin: true,
  address: {
    street: "123 main st",
    city: "Boston",
    state: "MA",
  },
  hobbies: ["music", "sports"],
};

x = person.name;
x = person["age"];
x = person.address.state;
x = person.hobbies[0];

person.name = "Jane Doe";

delete person.age;

person.hasChildren = true;

person.greet = function () {
  console.log(`Hello, my name is ${this.name}`);
};

person.greet();

x = person;

console.log(x);
