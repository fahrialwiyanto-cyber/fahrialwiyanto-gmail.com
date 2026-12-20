
const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const namaFile = "data. txt";

rl.question("Masukkan nomor baris yang ingin dihapus: ", function(nomor) {

    let data = fs.readFileSync(namaFile, "utf8");
    let baris = data.split(/\r?\n/);
    let nomorBaris = parseInt(nomor);

    if (isNaN(nomorBaris) || nomorBaris < 1 || nomorBaris > baris.length) {
        console.log("Nomor baris tidak valid!");
    } else {
        baris.splice(nomorBaris - 1, 1);

        fs.writeFileSync(namaFile, baris.join("\n"));

        console.log("Baris ke-" + nomorBaris + " berhasil dihapus!");
        console.log("File data.txt berhasil diperbarui.");
    }

    rl.close();
});
