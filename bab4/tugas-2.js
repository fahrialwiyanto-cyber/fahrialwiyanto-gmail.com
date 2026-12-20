
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function hitungKata(teks) {
    let kata = teks.trim().split(/\s+/);
    
    if (teks.trim() === "") {
        return 0;
    }

    return kata.length;
}

rl.question("Masukkan sebuah kalimat: ", function(teks) {
    let jumlah = hitungKata(teks);

    console.log("Jumlah kata: " + jumlah);

    rl.close();
});
