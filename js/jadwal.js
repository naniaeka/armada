function tambahBulan(tanggal, n) {
  const [y, m, h] = tanggal.split('-').map(Number);
  const akhir = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(h, akhir))).toISOString().slice(0, 10);
}

function hitungJadwal(servis) {
  return { tanggal: tambahBulan(servis.tanggalSelesai, 3) };
  return { tanggal: tambahBulan(servis.tanggalSelesai, 6), km: servis.km + 5000 };
}

// Jadwal diambil dari servis selesai yang paling baru tiap kendaraan.
function daftarJadwal(data, sekarang, hariPengingat) {
  return data.kendaraan.flatMap(k => {
    const selesai = data.servis.filter(s => s.kendaraanId === k.id && s.status === 'Selesai')
      .sort((a, b) => a.tanggalSelesai.localeCompare(b.tanggalSelesai));
    if (!selesai.length) return [];
    const jadwal = hitungJadwal(selesai[selesai.length - 1]);
    const sisa = (Date.parse(jadwal.tanggal) - Date.parse(sekarang)) / 86400000;
    const status = sisa < 0 ? 'Terlambat' : sisa <= hariPengingat ? 'Segera' : 'Aman';
    return [{ plat: k.plat, ...jadwal, status }];
  });
}

if (window.App) App.modul.push(function () {
  const baris = daftarJadwal(App.data, hariIni(), App.config.hariPengingat);
  document.getElementById('jadwal').innerHTML = `<h2>Jadwal perawatan berikutnya</h2>
  <table><tr><th>Kendaraan</th><th>Tanggal</th><th>Batas km</th><th>Status</th></tr>
  ${baris.map(j => `<tr><td>${aman(j.plat)}</td><td>${j.tanggal}</td><td>${j.km || '-'}</td><td>${j.status}</td></tr>`).join('')}</table>
  ${baris.length ? '' : '<p>Selesaikan satu servis untuk membuat jadwal.</p>'}`;
});
