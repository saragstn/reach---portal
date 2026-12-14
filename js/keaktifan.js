// js/keaktifan.js

// 1. Fungsi menampilkan data ke tabel
function tampilkanDataStatus() {
  const tabelBody = document.getElementById('tabelStatus');
  if (!tabelBody) return; 

  let daftarKegiatan = JSON.parse(localStorage.getItem('poinKeaktifan'));
  
  if (!daftarKegiatan) {
    daftarKegiatan = []; // Sekarang otomatis kosong secara default
    localStorage.setItem('poinKeaktifan', JSON.stringify(daftarKegiatan));
  }

  tabelBody.innerHTML = "";

  daftarKegiatan.forEach(item => {
    if (item.nama && item.nama.trim() !== "") {
      const row = `
        <tr>
          <td class="p-2 text-dark fw-bold">${item.nama}</td>
          <td class="p-2 text-center"><span class="badge ${item.badge}">${item.status}</span></td>
        </tr>
      `;
      tabelBody.innerHTML += row;
    }
  });
}

// 2. Fungsi menangkap submit form (Metode e.target - Jauh Lebih Stabil)
function inisialisasiForm() {
  const form = document.getElementById('formKeaktifan');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop halaman refresh

    // MENCARI INPUT LANGSUNG DARI DALAM FORM YANG SEDANG DI-SUBMIT
    // Cara ini bypass error getElementById jika dokumen belum siap
    const elemenInput = e.target.querySelector('#namaKegiatan');
    
    if (!elemenInput) {
      alert("Error: Elemen input id='namaKegiatan' tidak ditemukan di dalam Form!");
      return;
    }

    const inputNama = elemenInput.value.trim();
    
    // Validasi isi teks
    if (!inputNama || inputNama === "") {
      alert('Gagal: Teks nama kegiatan tidak terbaca atau kosong!');
      return;
    }

    let daftarKegiatan = JSON.parse(localStorage.getItem('poinKeaktifan')) || [];

    // Validasi Duplikat
    const apakahDuplikat = daftarKegiatan.some(item => {
      return item.nama && item.nama.toLowerCase() === inputNama.toLowerCase();
    });

    if (apakahDuplikat) {
      alert(`Gagal! Kegiatan "${inputNama}" sudah ada di dalam daftar.`);
      return;
    }

    // Buat objek data baru
    const dataBaru = {
      nama: inputNama,
      status: "Pending",
      badge: "bg-warning text-dark"
    };

    daftarKegiatan.unshift(dataBaru);
    localStorage.setItem('poinKeaktifan', JSON.stringify(daftarKegiatan));

    tampilkanDataStatus(); // Render ulang tabel
    form.reset(); // Kosongkan form kembali
    
    alert('Sukses! Data ajuan poin keaktifan berhasil ditambahkan ke tabel.');
  });
}

// Jalankan fungsi secara aman setelah dokumen HTML siap
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    tampilkanDataStatus();
    inisialisasiForm();
  });
} else {
  tampilkanDataStatus();
  inisialisasiForm();
}