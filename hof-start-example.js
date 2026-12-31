// HOF = Higher Order Functions

// a, b = numbers
// operation = פעולה/פונקציה

// a = 2
// b = 3
// operation = Math.pow
const calculate = (a, b, operation) => {
    // const now = new Date();
    // const result = operation(a, b);
    // console.log(new Date() - now);
    // return result;

    for (let i = 1; i <= a; i++) {
        console.log(operation(i, b));
    }
};

// console.log(calculate(6, 3, Math.max));

// pow(1, 3)
// pow(2, 3)


// console.log(calculate(6, 3, Math.max)); // Math.max(6, 3) = 6
console.log(calculate(2, 3, Math.pow)); // Math.pow(2, 3) = 8


const num = 2;
function add1(x, y) {
    return x + y;
}
const add2 = (x, y) => x + y;
console.log(calculate(num, 3, add1)); // add1(2, 3) = 5
console.log(calculate(num, 3, add2)); // add2(2, 3) = 5
console.log(calculate(2, 3, (x, y) => x + y)); // כנ"ל