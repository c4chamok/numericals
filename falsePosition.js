// User-defined equation
const equation = "18*x**2 - 21*x - 12";
// const equation = "x**3-x-2";
// const equation = "x**2-x-2";
// const equation = "x**2-4*x-10";



// Convert to function
const f = (x) => 18*x**2 - 21*x - 12;

// Initial values
let a = -1;
let b = 0;
let n = 10;

const tableValues = [];

if (f(a) * f(b) >= 0) {
    console.log("Invalid initial values!");
} else {
    // console.log("Iteration | a | b | f(a) | f(b) | c | f(c) | Sign");
    for (let i = 1; i <= n; i++) {
        let c = (a*f(b)-b*f(a))/(f(b)-f(a));

        tableValues.push({
            iteration: i,
            a: a.toFixed(4),
            b: b.toFixed(4),
            "f(a)": f(a).toFixed(4),
            "f(b)": f(b).toFixed(4),
            c: c.toFixed(4),
            "f(c)": f(c).toFixed(4)
        });

        if (f(c) === 0) break;

        if (f(a) * f(c) < 0) {
            b = c;
        } else {
            a = c;
        }
    }
    console.table(tableValues);
}


process.exit(0);