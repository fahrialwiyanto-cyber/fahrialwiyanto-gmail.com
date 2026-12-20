function buatMatriksSegitigaBawah(matriksAwal) {
  const n = matriksAwal.length;

  return matriksAwal.map((baris, i) =>
    baris.map((nilai, j) => (i < j ? 0 : nilai))
  );
}

// Contoh menggunakan matriks 4x4 dari percakapan sebelumnya
const matriks = [
  [4, 3, 7, 2],
  [6, 1, 5, 0],
  [4, 7, 9, 3],
  [2, 2, 5, 6]
];

const segitigaBawah = buatMatriksSegitigaBawah(matriks);

console.log("Matriks Segitiga Bawah:");
console.table(segitigaBawah);
