
const fs = require("fs");
const path = require("path");

// Membaca file nilai.csv
const namaFile = path.join(__dirname, "nilai.csv");
const data = fs.readFileSync(namaFile, "utf8");

// Memisahkan data menjadi beberapa baris
const baris = data.trim().split(/\r?\n/);

// Mengambil data mahasiswa tanpa header
console.log("Daftar Mahasiswa dengan Nilai di Atas 75:");
console.log("-----------------------------------------");

for (let i = 1; i < baris.length; i++) {
    const kolom = baris[i].split(",");

    const nama = kolom[0];
    const nilai = Number(kolom[1]);

    if (nilai > 75) {
        console.log("Nama: " + nama + " | Nilai: " + nilai);
    }
}