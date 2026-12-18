
const equation = "(x**3)-x-1";
const derivative = "3*(x**2)-1";


const f = (x) => (x**3)-x-1;
const df = (x) => 3*(x**2)-1;

let x1 = 1;
let n = 10;

const tableValues = [];

for (let i = 1; i <= n; i++) {

  if (df(x1) === 0) {
    console.log("Derivative is zero!");
    break;
  }

  let x2 = x1 - f(x1) / df(x1);

  tableValues.push({
    iteration: i,
    xn: x1.toFixed(4),
    f_x: f(x2).toFixed(4),
    df_x: df(x2).toFixed(4),
    x: x2.toFixed(4),
  });

  if (f(x2) === 0) {
    console.log("Root found!!")
    break
  }

  x1 = x2;
}

console.table(tableValues);

console.log("Approximate Root:", x1);
