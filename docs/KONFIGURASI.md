# Konfigurasi
Pilih lewat URL: `index.html` (development), `?env=testing`, `?env=production`.

| Pengaturan | Development | Testing | Production |
|---|---|---|---|
| storageKey | kendaraan_dev | kendaraan_test | kendaraan_prod |
| debug (log konsol) | ya | ya | tidak |
| dataContoh | ya | ya | tidak |
| hariPengingat | 30 | 14 | 7 |

## Riwayat perubahan
- Versi awal: tiga konfigurasi dibuat terpisah. Tidak ada password atau API key.

## .gitignore
Mengecualikan file .env, konfigurasi lokal, log, berkas sistem/editor, dan node_modules.
