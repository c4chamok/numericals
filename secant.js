
const f = (x) => 18 * x ** 2 - 21 * x - 12;

let x1 = 1;
let x2 = 2;
let n = 10;

const tableValues = [];

for (let i = 1; i <= n; i++) {

  if (f(x2) - f(x1) === 0) {
    console.log("Division by zero!");
    break;
  }

  let x3 = x2 - (f(x2) * (x2 - x1)) / (f(x2) - f(x1));

  tableValues.push({
    iteration: i,
    x1: x1.toFixed(4),
    x2: x2.toFixed(4),
    f_x1: f(x1).toFixed(4),
    f_x2: f(x2).toFixed(4),
    x3: x3.toFixed(4),
    f_x3: f(x3).toFixed(4),
  });

  if (f(x3) === 0) {
    console.log("Root found");
    break;
  }

  x1 = x2;
  x2 = x3;
}

console.table(tableValues)

console.log("Approximate Root:", x2);
