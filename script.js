// Menunggu hingga seluruh dokumen HTML dimuat sebelum menjalankan script
document.addEventListener('DOMContentLoaded', function() {

    // 1. Pilih elemen HTML yang kita butuhkan
    const inputNamaDepan = document.getElementById('namaDepan');
    const inputNamaBelakang = document.getElementById('namaBelakang');
    const tombolKirim = document.getElementById('tombolKirim');

    // 2. Tambahkan 'event listener' (pendengar acara) pada tombol
    // Ini akan menjalankan fungsi di dalamnya ketika tombol di-klik
    tombolKirim.addEventListener('click', function() {
        
        // 3. Ambil nilai (value) dari setiap input
        const namaDepan = inputNamaDepan.value;
        const namaBelakang = inputNamaBelakang.value;

        // 4. Buat string nama lengkap
        // Kita menggunakan template literal (backticks ``) agar lebih mudah
        const namaLengkap = `Nama Lengkap : ${namaDepan} ${namaBelakang}`;

        // 5. Tampilkan hasilnya di console
        console.log(namaLengkap);
    });

});