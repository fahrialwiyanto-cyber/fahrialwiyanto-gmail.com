
function faktorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * faktorial(n - 1);
    }
}

const n = 5;

console.log("Faktorial dari " + n + " adalah " + faktorial(n));
