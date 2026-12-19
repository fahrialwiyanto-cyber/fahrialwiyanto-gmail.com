
# Input bulan dan tahun
bulan = int(input("Masukkan nomor bulan: "))
tahun = int(input("Masukkan tahun: "))

# Menentukan jumlah hari
if bulan in [1, 3, 5, 7, 8, 10, 12]:
    hari = 31
elif bulan in [4, 6, 9, 11]:
    hari = 30
elif bulan == 2:
    if (tahun % 400 == 0) or (tahun % 4 == 0 and tahun % 100 != 0):
        hari = 29
    else:
        hari = 28
else:
    hari = 0

# Menampilkan hasil
if hari == 0:
    print("Nomor bulan tidak valid!")
else:
    print("Jumlah hari:", hari)
