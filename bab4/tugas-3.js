
const fs = require("fs");

const namaFile = "data.txt";
const nomorBaris = 3;

// Membaca isi file
let data = fs.readFileSync(namaFile, "utf8");

// Memisahkan isi file menjadi beberapa baris
let baris = data.split(/\r?\n/);

// Menghapus baris ke-3
baris.splice(nomorBaris - 1, 1);

// Menulis ulang file
fs.writeFileSync(namaFile, baris.join("\n"));

console.log("Baris ke-" + nomorBaris + " berhasil dihapus!");
