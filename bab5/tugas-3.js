
function info_mahasiswa(data) {
    for (let [key, value] of Object.entries(data)) {
        console.log(key + " = " + value);
    }
}

info_mahasiswa({
    nama: "Indah",
    nim: 12345,
    prodi: "Informatika"
});
