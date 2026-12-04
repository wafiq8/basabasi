# MEMORI-AGEN.md — otak agent artikel basabasitrip.id

File ini DIBACA di awal setiap tugas dan DIPERBARUI di akhir setiap tugas.
Kalau ada keputusan, koreksi, atau preferensi baru dari pemilik (Wafiq), tulis di sini
sebelum tugas selesai — supaya run berikutnya tidak mengulang kesalahan yang sama.
Jangan hapus baris lama. Kalau ada yang berubah, tulis entri baru bertanggal di bawah
entri lama dan tandai yang lama "diganti oleh ...".

## Keputusan pemilik (masih berlaku)
- Artikel BARU TERBIT setelah pemilik merge PR. Jangan pernah push ke `main`.
- Foto hero: yang khas > yang generik. (Contoh 4 Des 2026: hero artikel kuliner dipilih se'i,
  khas Labuan Bajo — bukan kopi, karena kopi terlalu mainstream.)
- Foto harus menunjukkan hal yang dibahas, bukan sekadar "nyerempet" topik.
- Foto berlisensi saja: Unsplash, Pexels, Wikimedia Commons (boleh komersial: CC0, CC BY,
  CC BY-SA — BUKAN NC/ND). DILARANG foto dari situs berita, Instagram, blog, situs
  operator/agen lain, atau Google Images. Kredit tidak sama dengan izin.
- Jangan menulis harga paket Basa Basi Trip di artikel. Arahkan ke WhatsApp lewat `cta`.
- Jangan mengarang fakta atau testimoni. Kalau ragu, tulis umum dan tandai "perlu dicek" di deskripsi PR.

## Koreksi yang pernah diberikan (jangan diulang)
- 3 Des 2026 — "Satgas" pengawasan harga di Labuan Bajo itu BENAR dan terverifikasi
  (ANTARA, 19 Jun 2024). Jangan di-flag sebagai klaim meragukan lagi.
- 3 Des 2026 — Kasus "getok harga" Okt 2025: kesimpulan Disnaker = TIDAK ada getok harga
  (harga sesuai menu, ditimbang di depan pedagang, disepakati sebelum dimasak).
  Kalau menulis kasus ini, sertakan klarifikasi itu + atribusi "menurut pedagang"
  untuk klaim yang berasal dari pedagang.
- 3 Des 2026 — Foto hero artikel kuliner diganti 2 kali: foto Unsplash Vietnam (salah negara)
  → Ikan Bakar 3 (S Kartika) → Se'i Babi 3 (Gunawan Kartapranata, CC BY-SA 4.0).
  Pelajaran: cek asal dan isi foto sebelum dipakai.
- 3 Des 2026 — Artikel kuliner sudah memakai foto "Se'i Babi 1" sebagai figure di bagian se'i;
  hero memakai "Se'i Babi 3" (foto berbeda, satu porsi lengkap) — bukan duplikat.
- 3 Des 2026 — Artikel terjadwal Senin & Kamis 06:43 WIB + cadangan 09:37 & 13:23 WIB.
  GitHub tidak menjamin jadwal (run 3 Des 07:17 WIB tidak dieksekusi sama sekali).

- 4 Des 2026 — Artikel "Ke Karimunjawa Naik Pesawat" (folder pesawat-karimunjawa) ditulis dari chat
  atas permintaan pemilik. Ini artikel HIDUP untuk topik penerbangan ke Karimunjawa: kalau ada
  kabar rute/jadwal/harga Susi Air baru, UPDATE artikel ini, jangan bikin artikel baru.
  Tarif yang dipakai masih tarif peluncuran Juli 2025; jadwal dari listing Traveloka 2026.

## Preferensi pemilik
- Bahasa ID: hangat, santai, menyapa "kamu", emoji minim.
- Setiap PR: ringkasan, kata kunci target, daftar sumber + tanggal dicek,
  dan bagian yang perlu dicek pemilik.

## Status sistem (dicek 4 Des 2026)
- CI "Cek PR" TIDAK pernah jalan: semua run berstatus "awaiting approval from a maintainer"
  (setting approval repo nge-gate PR dari bot). Karena itu `npm run cek-artikel` +
  `npm run build` WAJIB dijalankan di dalam job sebelum PR dibuka — jangan mengandalkan CI.
- Artikel yang sudah ada (per 4 Des 2026, 9 folder — cek `content/articles/` sebelum menulis
  topik baru, jangan duplikat): green-season, itinerary-3d2n, karimunjawa,
  kuliner-labuan-bajo, manta-point, mata-ketiga-komodo, packing-list, padar-island, waerebo.
- 4 Des 2026 — Input `prompt:` di `claude.yml` MERUSAK alur @claude: action pindah ke
  agent mode (isi issue tidak dikirim ke Claude, kerja di `main`, step PR selalu skip).
  Brief tetap harus lewat `--append-system-prompt` di `claude_args`, JANGAN lewat `prompt:`.
  (Ditemukan dari `src/modes/detector.ts` di claude-code-action.)
- 4 Des 2026 — GitHub App (Claude maupun Muse) TIDAK bisa push file `.github/workflows/`
  (tidak punya izin `workflows`). Patch workflow harus diterapkan manual oleh pemilik repo
  lewat web editor GitHub. Agent cukup menuliskan patch-nya di balasan/PR.

## Cara kerja (diulang tiap tugas)
1. Baca CLAUDE.md, PANDUAN-ARTIKEL.md, dan file ini.
2. Kerjakan tugas. Foto: buka halaman fotonya, pastikan lisensi + kecocokan isi.
3. Jalankan `npm run cek-artikel` lalu `npm run build`. Perbaiki sampai lolos.
4. Buka Pull Request (judul + ringkasan + sumber + bagian perlu dicek).
5. Perbarui file ini dengan pelajaran/keputusan baru dari tugas ini.
