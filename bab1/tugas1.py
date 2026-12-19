
# Input data
waktu_standar = int(input("Waktu standar per soal (detik): "))
jumlah_sulit = int(input("Jumlah soal sulit: "))
jumlah_mudah = int(input("Jumlah soal mudah: "))

# Menghitung waktu pengerjaan
waktu_sulit = jumlah_sulit * 30
waktu_mudah = jumlah_mudah * 10

total_waktu = (waktu_standar * (jumlah_sulit + jumlah_mudah)) + waktu_sulit + waktu_mudah

# Menampilkan hasil
print("Total waktu pengerjaan:", total_waktu, "detik")
