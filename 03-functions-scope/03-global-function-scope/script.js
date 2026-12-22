const x = 100;

console.log(x, "in global");

function run() {
  console.log(window.innerHeight);
  console.log(x, "in function");
}

run();

function add() {
  const y = 50;
  console.log(y);
}

console.log(y);

add();
