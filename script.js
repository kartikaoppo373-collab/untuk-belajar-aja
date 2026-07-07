/*
====================================
TUGAS LU: Selesaikan aplikasi EXPENSE TRACKER ini!
Gak usah banyak alesan, kerjain satu-satu TODO-nya.
Kalau lu beneran paham array, object, event, sama DOM, ini mah gampang.
====================================
*/

// Array penyimpanan data pengeluaran
const dataPengeluaran = [];

// Ambil elemen HTML yang dibutuhin
const form = document.getElementById('formPengeluaran');
const tableBody = document.getElementById('tableBody');
const totalTransaksiEl = document.getElementById('totalTransaksi');
const totalRupiahEl = document.getElementById('totalRupiah');

/*
====================================
FORMAT TANGGAL
====================================
*/
function formatTanggal(tanggal) {
    // TODO 1: Buat array nama bulan kayak di file lama lu
     const namaBulan = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    // TODO 2: Bikin object Date dari parameter 'tanggal'
    const dateObj = new Date(tanggal);

    // TODO 3: Return string dengan format "DD Bulan YYYY" (Contoh: 25 Agustus 2026)
    const tanggalHari = dateObj.getDate();
    const bulan = namaBulan[dateObj.getMonth()];
    const tahun = dateObj.getFullYear();
   
    return `${tanggalHari} ${bulan} ${tahun}`;
}

/*
====================================
EVENT SUBMIT FORM
====================================
*/
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // TODO 4: Ambil semua value dari input (namaBarang, kategori, nominal, tanggal). Jangan lupa pakai .trim()!
    const namaBarang = document.getElementById('namaBarang').value.trim();
    const kategori = document.getElementById('kategori').value.trim();
    const nominal = document.getElementById('nominal').value.trim();
    const tanggal = document.getElementById('tanggal').value.trim();

    // TODO 5: Validasi, pastikan GAK ADA field yang kosong. Kalau kosong, keluarin alert dan return!
    if (!namaBarang || !kategori || !nominal || !tanggal) {
        alert('semua field nya harus diisi, tidak boleh ada yg kosong!');
        return;
    }
    // TODO 6: Validasi, pastikan 'nominal' itu ANGKA. Kalau bukan, keluarin alert dan return!
    if (isNaN(nominal)) {
        alert('Nominal harus angka!');
        return;
    }
    // TODO 7: Bikin object baru isinya data yang udah lu ambil. Pastikan nominal tipenya Number, bukan String!
    const dataBaru = {
        namaBarang: namaBarang,
        kategori: kategori,
        nominal: parseFloat(nominal),
        tanggal: tanggal
    }
    // TODO 8: Push object baru lu itu ke dalam array dataPengeluaran
    dataPengeluaran.push(dataBaru);

    // TODO 9: Panggil function renderTable() buat update UI
    renderTable();
    // TODO 10: Reset form biar inputannya kosong lagi
    form.reset();
});

/*
====================================
MENAMPILKAN DATA KE TABEL
====================================
*/
function renderTable() {
    // TODO 11: Kosongin dulu isi tableBody (.innerHTML = '') biar gak numpuk pas di-render ulang
    tableBody.innerHTML = '';
    // Variabel buat ngitung total duit yang keluar
    let totalRupiah = 0;

    // TODO 12: Lakukan perulangan (forEach) pada array dataPengeluaran
    dataPengeluaran.forEach(function(data, index) {
        // TODO 13: Tambahin nominal dari data ke variabel totalRupiah
        totalRupiah += data.nominal;

        // TODO 14: Bikin elemen <tr> baru pakai document.createElement
        const tr = document.createElement('tr');

        // TODO 15: Isi .innerHTML dari <tr> itu dengan <td> yang nampilin: No, Nama Barang, Kategori, Nominal (format Rupiah), Tanggal (panggil function formatTanggal), dan Tombol Hapus (kasih event onclick="hapusData(${index})")
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${data.namaBarang}</td>
            <td>${data.kategori}</td>
            <td>${data.nominal.toLocaleString('id-ID')}</td>
            <td>${formatTanggal(data.tanggal)}</td>

            <td><button onclick="hapusData(${index})" style="cursor:pointer; color:red;">Hapus</button></td>
        `;

        // TODO 16: Append <tr> yang udah lu buat ke dalam tableBody
        tableBody.appendChild(tr);
    });

    // TODO 17: Update text pada totalTransaksiEl sesuai jumlah data di array
    if (totalTransaksiEl) {
        totalTransaksiEl.innerText = dataPengeluaran.length;
    }
    // TODO 18: Update text pada totalRupiahEl pakai totalRupiah yang udah dihitung. Tambahin "Rp " dan pakai toLocaleString('id-ID')
    if (totalRupiahEl) {
    totalRupiahEl.innerText = 'Rp ' + totalRupiah.toLocaleString('id-ID');
}
}

/*
====================================
HAPUS DATA
====================================
*/
function hapusData(index) {
    // TODO 19: Bikin konfirmasi pakai confirm("Yakin lu mau hapus data ini?"). Kalau user pilih OK (true):
    const yakin = confirm('Anda yakin mau hapus data ini?')
        // TODO 20: Hapus 1 data dari array dataPengeluaran pakai splice() berdasarkan index-nya
        if(yakin) {
            dataPengeluaran.splice(index, 1);
            renderTable();
        }
        // TODO 21: Panggil renderTable() buat update tabelnya

}