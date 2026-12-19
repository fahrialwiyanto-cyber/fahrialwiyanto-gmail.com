
print("Pilih jenis pembayaran!")
print("1. Tunai")
print("2. Kredit")

pembayaran = int(input("Masukkan kode jenis pembayaran yang dipilih = "))

print("\nPilih Tipe!")
print("1. Tipe 36")
print("2. Tipe 45")

tipe = int(input("Masukkan kode tipe rumah yang dipilih = "))

# Menentukan harga rumah
if tipe == 1:
    harga = 200000000  # Asumsi harga tipe 36
    nama_tipe = "tipe 36"
elif tipe == 2:
    harga = 300000000
    nama_tipe = "tipe 45"
else:
    print("Kode tipe rumah tidak valid!")
    exit()

# Menentukan jenis pembayaran
if pembayaran == 1:
    print("\nTipe rumah yang dipilih adalah", nama_tipe,
          "dengan pembayaran tunai")
    print("Harga pokok rumah = Rp", harga)

    biaya_admin = harga * 0.025
    total = harga + biaya_admin

    print("Biaya administrasi = Rp", int(biaya_admin))
    print("Total pembayaran = Rp", int(total))

elif pembayaran == 2:
    print("\nTipe rumah yang dipilih adalah", nama_tipe,
          "dengan pembayaran kredit")
    print("Harga pokok rumah = Rp", harga)

    uang_muka = int(input("Masukkan uang muka = Rp "))
    tahun = int(input("Masukkan jangka cicilan dalam tahun = "))

    if uang_muka < 0 or uang_muka >= harga or tahun <= 0:
        print("Input uang muka atau jangka cicilan tidak valid!")
        exit()

    # Menghitung kredit
    hutang = harga - uang_muka
    bulan = tahun * 12

    biaya_admin = harga * 0.025
    bunga = hutang * 0.01

    cicilan_pokok = hutang / bulan
    angsuran = cicilan_pokok + bunga

    total = uang_muka + biaya_admin + (angsuran * bulan)

    # Menampilkan detail pembayaran
    print("\nDetail Pembayaran")
    print("Biaya administrasi = Rp", int(biaya_admin))
    print("Bunga per bulan = Rp", int(bunga))
    print("Angsuran yang dibayar tiap bulan = Rp", int(angsuran))
    print("Total pembayaran = Rp", int(total))

else:
    print("Kode pembayaran tidak valid!")
