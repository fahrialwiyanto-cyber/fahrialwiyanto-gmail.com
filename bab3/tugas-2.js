const matriks = [
  [4, 3, 7, 2],
  [6, 1, 5, 0],
  [4, 7, 9, 3],
  [2, 2, 5, 6]
];

function tambahBarisDanKolom(matriksAwal) {
  const jumlahBaris = matriksAwal.length;
  const jumlahKolom = matriksAwal[0].length;

  // Siapkan matriks hasil berukuran (jumlahBaris + 1) x (jumlahKolom + 1)
  const hasil = Array.from({ length: jumlahBaris + 1 }, () =>
    Array(jumlahKolom + 1).fill(0)
  );

  let totalKeseluruhan = 0;

  for (let i = 0; i < jumlahBaris; i++) {
    let jumlahBarisIni = 0;

    for (let j = 0; j < jumlahKolom; j++) {
      const nilai = matriksAwal[i][j];
      hasil[i][j] = nilai;

      jumlahBarisIni += nilai;
      hasil[jumlahBaris][j] += nilai; // akumulasi jumlah kolom di baris paling bawah
    }

    hasil[i][jumlahKolom] = jumlahBarisIni; // jumlah baris di kolom paling kanan
    totalKeseluruhan += jumlahBarisIni;
  }

  // Pojok kanan bawah: total seluruh elemen matriks
  hasil[jumlahBaris][jumlahKolom] = totalKeseluruhan;

  return hasil;
}

const matriksHasil = tambahBarisDanKolom(matriks);

console.log("Matriks dengan jumlah baris & kolom:");
console.table(matriksHasil);
