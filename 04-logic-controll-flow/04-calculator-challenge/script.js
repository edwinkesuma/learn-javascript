const calculator = (num1, num2, operator) => {
  if (operator === "+") {
    return num1 + num2;
  } else if (operator === "-") {
    return num1 - num2;
  } else if (operator === "*") {
    return num1 * num2;
  } else if (operator === "/") {
    return num1 / num2;
  } else {
    return "Error";
  }
};

calculator(5, 2, "+"); // returns 7
calculator(5, 2, "-"); // returns 3
calculator(5, 2, "*"); // returns 10
calculator(5, 2, "/"); // returns 2.5
calculator(5, 2, "&"); // returns an error message
