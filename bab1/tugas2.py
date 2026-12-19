
# Input luas kebun
Y = float(input("Masukkan luas kebun (ha): "))

# Menghitung kebutuhan pupuk
kandang = 1500 * Y
urea = 200 * Y
tsp = 80 * Y
kcl = 50 * Y

# Menghitung biaya pupuk
biaya_kandang = kandang * 2000
biaya_urea = urea * 9500
biaya_tsp = tsp * 13000
biaya_kcl = kcl * 14500

# Menghitung total biaya
total_biaya = biaya_kandang + biaya_urea + biaya_tsp + biaya_kcl

# Menampilkan hasil
print("\n=== KEBUTUHAN PUPUK ===")
print("Pupuk kandang:", kandang, "kg")
print("Pupuk Urea:", urea, "kg")
print("Pupuk TSP:", tsp, "kg")
print("Pupuk KCL:", kcl, "kg")

print("\n=== TOTAL BIAYA ===")
print("Rp", format(total_biaya, ",.0f"))
