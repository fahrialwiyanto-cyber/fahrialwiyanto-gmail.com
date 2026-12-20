const matriks = [
  [4, 3, 7, 2],
  [6, 1, 5, 0],
  [4, 7, 9, 3],
  [2, 2, 5, 6]
];

// 1. Simpan baris terakhir
const barisTerakhir = matriks[matriks.length - 1];

// 2. Geser baris dari bawah ke atas agar tidak tertimpa
for (let i = matriks.length - 1; i > 0; i--) {
  matriks[i] = matriks[i - 1];
}

// 3. Pindahkan baris terakhir ke baris pertama
matriks[0] = barisTerakhir;

console.log("Matriks akhir:");
console.table(matriks);
