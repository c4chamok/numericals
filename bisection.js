

const f = (x) => {
    return 18 * x ** 2 - 21 * x - 12;
}


// Initial values
let a = 1;
let b = 2;
let n = 10;

let tableValues = [];

if (f(a) * f(b) >= 0) {
    console.log("Invalid initial values!");
} else {
    for (let i = 1; i <= n; i++) {
        let c = (a + b) / 2;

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
    console.log("Root:", tableValues[tableValues.length - 1].c);
}

process.exit(0);

