function tambahKendaraan(data, { plat, nama, km }) {
  plat = plat.trim().toUpperCase();
  if (!plat || !nama.trim() || !(Number(km) >= 0)) throw new Error('Lengkapi data kendaraan.');
  if (data.kendaraan.some(k => k.plat === plat)) throw new Error('Nomor polisi sudah terdaftar.');
  const baru = { id: 'K' + Date.now(), plat, nama: nama.trim(), km: Number(km), status: 'Tersedia' };
  data.kendaraan.push(baru);
  return baru;
}

// Status tidak bisa diubah manual: hanya proses servis yang mengubahnya.
function ubahKendaraan(data, id, { nama, km }) {
  const k = data.kendaraan.find(x => x.id === id);
  if (!k) throw new Error('Kendaraan tidak ditemukan.');
  if (!nama.trim() || !(Number(km) >= k.km)) throw new Error('Nama wajib diisi dan km tidak boleh turun.');
  k.nama = nama.trim();
  k.km = Number(km);
}

if (window.App) App.modul.push(function () {
  const el = document.getElementById('kendaraan');
  el.innerHTML = `<h2>Data kendaraan</h2>
  <form><input name="plat" placeholder="Nomor polisi" required><input name="nama" placeholder="Nama kendaraan" required>
  <input name="km" type="number" min="0" placeholder="Kilometer" required><button>Tambah kendaraan</button></form>
  <table><tr><th>Nomor polisi</th><th>Nama</th><th>Km</th><th>Status</th><th></th></tr>
  ${App.data.kendaraan.map(k => `<tr><td>${aman(k.plat)}</td><td>${aman(k.nama)}</td><td>${k.km}</td><td>${k.status}</td>
  <td><button data-id="${k.id}">Ubah</button></td></tr>`).join('')}</table>`;
  const form = el.querySelector('form');
  let idUbah = null;
  form.onsubmit = e => {
    e.preventDefault();
    const isi = Object.fromEntries(new FormData(form));
    App.jalankan(() => idUbah ? ubahKendaraan(App.data, idUbah, isi) : tambahKendaraan(App.data, isi), 'Data kendaraan disimpan.');
  };
  el.querySelectorAll('[data-id]').forEach(b => b.onclick = () => {
    const k = App.data.kendaraan.find(x => x.id === b.dataset.id);
    idUbah = k.id;
    form.plat.value = k.plat; form.plat.disabled = true;
    form.nama.value = k.nama; form.km.value = k.km;
    form.querySelector('button').textContent = 'Simpan perubahan';
  });
});
