const matriks = [
  [4, 3, 7, 2],
  [6, 1, 5, 0],
  [4, 7, 9, 3],
  [2, 2, 5, 6]
];

function ambilDiagonal(matriksAwal) {
  const n = matriksAwal.length;
  const diagonalUtama = [];
  const diagonalSekunder = [];

  for (let i = 0; i < n; i++) {
    diagonalUtama.push(matriksAwal[i][i]);
    diagonalSekunder.push(matriksAwal[i][n - 1 - i]);
  }

  return { diagonalUtama, diagonalSekunder };
}

const { diagonalUtama, diagonalSekunder } = ambilDiagonal(matriks);

console.log("Diagonal Utama   :", diagonalUtama);
console.log("Diagonal Sekunder:", diagonalSekunder);
