function mulaiServis(data, { kendaraanId, tanggal, keluhan }) {
  const k = data.kendaraan.find(x => x.id === kendaraanId);
  if (!k || !tanggal || !keluhan.trim()) throw new Error('Lengkapi data servis.');
  if (k.status === 'Sedang Servis') throw new Error('Kendaraan ini masih dalam proses servis.');
  const s = { id: 'S' + Date.now() + data.servis.length, kendaraanId, tanggal, keluhan: keluhan.trim(), status: 'Proses' };
  data.servis.push(s);
  k.status = 'Sedang Servis';
  return s;
}

function selesaikanServis(data, servisId, { tanggalSelesai, km }) {
  const s = data.servis.find(x => x.id === servisId);
  if (!s || s.status !== 'Proses') throw new Error('Servis aktif tidak ditemukan.');
  const k = data.kendaraan.find(x => x.id === s.kendaraanId);
  if (!(Number(km) >= k.km)) throw new Error('Kilometer tidak boleh lebih kecil dari sebelumnya.');
  if (tanggalSelesai < s.tanggal) throw new Error('Tanggal selesai mendahului tanggal masuk.');
  Object.assign(s, { status: 'Selesai', tanggalSelesai, km: Number(km) });
  k.km = Number(km);
  k.status = 'Tersedia';
}

if (window.App) App.modul.push(function () {
  const el = document.getElementById('servis');
  const d = App.data;
  const plat = id => aman(d.kendaraan.find(k => k.id === id).plat);
  el.innerHTML = `<h2>Pencatatan servis</h2>
  <form><select name="kendaraanId">${d.kendaraan.map(k => `<option value="${k.id}">${aman(k.plat)}</option>`).join('')}</select>
  <input name="tanggal" type="date" value="${hariIni()}" required><input name="keluhan" placeholder="Keluhan / pekerjaan" required>
  <button>Mulai servis</button></form>
  <table><tr><th>Kendaraan</th><th>Masuk</th><th>Pekerjaan</th><th>Status</th><th></th></tr>
  ${d.servis.map(s => `<tr><td>${plat(s.kendaraanId)}</td><td>${s.tanggal}</td><td>${aman(s.keluhan)}</td>
  <td>${s.status}${s.tanggalSelesai ? ' ' + s.tanggalSelesai : ''}</td>
  <td>${s.status === 'Proses' ? `<input type="number" placeholder="Km sekarang"><button data-id="${s.id}">Selesaikan</button>` : ''}</td></tr>`).join('')}</table>`;
  const form = el.querySelector('form');
  form.onsubmit = e => {
    e.preventDefault();
    App.jalankan(() => mulaiServis(d, Object.fromEntries(new FormData(form))), 'Servis dimulai.');
  };
  el.querySelectorAll('[data-id]').forEach(b => b.onclick = () =>
    App.jalankan(() => selesaikanServis(d, b.dataset.id, { tanggalSelesai: hariIni(), km: b.previousElementSibling.value }), 'Servis selesai.'));
});
