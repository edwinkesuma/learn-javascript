// Param default value
function registerUser(user = "Bob") {
  return user + "registered";
}

console.log(registerUser());

function sum(...numbers) {
  return numbers;
}

console.log(sum(1, 2, 3));

function loginUser(user) {
  return `The user ${user.name} with the id of ${user.id} is logged out.`;
}

const user = {
  id: 1,
  name: "John",
};

loginUser(user);
