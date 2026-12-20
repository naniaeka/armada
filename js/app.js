var App = {
  modul: [],
  mulai() {
    const env = new URLSearchParams(location.search).get('env') || 'development';
    this.config = window.CONFIGS[env] || window.CONFIGS.development;
    document.getElementById('env').textContent = this.config.label;
    this.data = this.muat();
    this.render();
  },
  muat() {
    try {
      const simpanan = localStorage.getItem(this.config.storageKey);
      if (simpanan) return JSON.parse(simpanan);
    } catch (e) { console.error(e); }
    const contoh = this.config.dataContoh
      ? [{ id: 'K1', plat: 'W 1234 AB', nama: 'Toyota Hiace', km: 45000, status: 'Tersedia' }]
      : [];
    return { kendaraan: contoh, servis: [] };
  },
  // Menjalankan aksi, menyimpan data, lalu menggambar ulang halaman.
  jalankan(aksi, sukses) {
    const pesan = document.getElementById('pesan');
    try {
      aksi();
      localStorage.setItem(this.config.storageKey, JSON.stringify(this.data));
      pesan.textContent = sukses;
      if (this.config.debug) console.log(sukses, this.data);
      this.render();
    } catch (e) { pesan.textContent = e.message; }
  },
  render() { this.modul.forEach(gambar => gambar()); }
};

function aman(teks) {
  return String(teks).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
}
function hariIni() {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
