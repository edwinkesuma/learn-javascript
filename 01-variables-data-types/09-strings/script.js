let x;

const name = "John";
const age = 30;

x = "Hello, my name is " + name + " and I am " + age + " years old";

// Template Literals
x = `Hello, my name is ${name} and I am ${age} years old`;

// Properties and Method
const s = "Hello world";

x = s.length;

// Access value by key
x = s[0];

x = s.__proto__;

x = s.toUpperCase();
x = s.toLowerCase();

x = s.charAt(0);

x = s.indexOf("H");

x = s.substring(0, 4);

x = s.slice(-11, -6);

x = "    Hello world  ";
x = s.trim();

x = s.replace("world", "John");

x = s.includes("Hello");

x = s.valueOf();

console.log(x);
