
function operasi(a, b) {
    return {
        penjumlahan: a + b,
        pengurangan: a - b,
        perkalian: a * b
    };
}

let hasil = operasi(10, 5);

console.log("Penjumlahan =", hasil.penjumlahan);
console.log("Pengurangan =", hasil.pengurangan);
console.log("Perkalian =", hasil.perkalian);
