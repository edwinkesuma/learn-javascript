// Falsy values:
// - false
// - 0
// - "" or '' (Empty string)
// - null
// - undefined
// - NaN

const x = NaN;

if (x) {
  console.log("This is truthy");
} else {
  console.log("This is falsy");
}

console.log(Boolean(x));

// Truthy and falsy caveats
const children = 2;

if (!isNaN(children)) {
  console.log(`You have ${children} children`);
} else {
  console.log("Please enter number of children");
}

//Checking for empty arrays
const post = [];

if (post.length > 0) {
  console.log("List posts");
} else {
  console.log("No posts");
}

//Checking empty object
const users = {};

if (Object.keys(users).length > 0) {
  console.log("List user");
} else {
  console.log("No user");
}

//Loose Equality
console.log(false == 0);
console.log("" == 0);
console.log(null == undefined);
