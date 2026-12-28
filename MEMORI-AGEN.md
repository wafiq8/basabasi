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
- Anti-ulang musiman (22 Des 2026): jangan update artikel hidup / tema musiman yang sama dua run
  berturut-turut, kecuali berita berdampak langsung ke tamu (penutupan rute/pulau, cuaca/KSOP,
  kapal batal, aturan TN Komodo berlaku, keamanan). Wajib nilai berita non-musiman dulu dan catat
  "Penilaian topik" di PR. Detail lengkap di CLAUDE.md bagian "Memilih topik".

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
- 4 Des 2026 — Hero artikel pesawat-karimunjawa diganti atas permintaan pemilik: dari foto pulau
  (`/images/karimunjawa.jpg`, cuma "nyerempet") → "Susi Air Cessna 208 Grand Caravan; @BPN 2014"
  (PK-REN via Flickr, Wikimedia Commons, CC BY-SA 2.0; difoto di Balikpapan, bukan Karimunjawa).
  Cadangan kalau mau foto lokasi: "Dewadaru Airport Karimun Jawa.JPG" (Midori, CC BY 3.0, foto 2011).
  Dua foto Susi Air lain dari koleksi Aldo Bidini DITOLAK: lisensi GFDL 1.2 saja (tidak praktis).
  Pelajaran: artikel transportasi butuh foto kendaraannya; untuk Bandara Dewadaru cari di Commons.
- 4 Des 2026 — Di job @claude, `curl` dan perintah Bash dengan `&&`/`|` butuh approval (diblokir).
  Foto tidak bisa diunduh untuk dilihat; verifikasi lewat halaman Commons (WebFetch) saja.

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
  (Per 10 Des 2026 di main juga ada: diskon-tiket-labuan-bajo-nataru, itinerary-karimunjawa-3d2n,
  kuliner-karimunjawa, labuan-bajo-musim-hujan, pesawat-karimunjawa. Selalu cek `ls content/articles/`.)
- 4 Des 2026 — Input `prompt:` di `claude.yml` MERUSAK alur @claude: action pindah ke
  agent mode (isi issue tidak dikirim ke Claude, kerja di `main`, step PR selalu skip).
  Brief tetap harus lewat `--append-system-prompt` di `claude_args`, JANGAN lewat `prompt:`.
  (Ditemukan dari `src/modes/detector.ts` di claude-code-action.)
- 4 Des 2026 — GitHub App (Claude maupun Muse) TIDAK bisa push file `.github/workflows/`
  (tidak punya izin `workflows`). Patch workflow harus diterapkan manual oleh pemilik repo
  lewat web editor GitHub. Agent cukup menuliskan patch-nya di balasan/PR.

- 4 Des 2026 — Ada workflow `pantau-berita.yml`: tiap pagi (06:11 WIB, cadangan 10:47) cek Google News
  (kata kunci di `scripts/pantau-berita.mjs`), Claude menilai relevansi, hasilnya issue berlabel
  `berita`. Kalau dipanggil dari issue berlabel `berita` dengan "tulis no. X": tulis artikel dari
  berita nomor X di issue itu (buka sumber aslinya, cek fakta, ikuti aturan artikel `kabar`).
  Kalau beritanya sebaiknya meng-update artikel hidup yang sudah ada, update artikel itu.
- 4 Des 2026 — Contoh penilaian pemilik: berita KSOP soal cuaca/pelayaran musim hujan = relevan tinggi;
  berita promosi pemerintah ke wisatawan China + QRIS = lemah untuk calon peserta trip.
- 4 Des 2026 — Artikel hidup baru: `labuan-bajo-musim-hujan` (kabar) = cuaca, maklumat KSOP, dan
  penutupan pelayaran Labuan Bajo. Berita KSOP/BMKG/penutupan Komodo-Padar berikutnya → UPDATE artikel
  ini (timeline, `updated`, `validUntil`, `sources`), jangan bikin artikel baru.
- 5 Des 2026 — Artikel `diskon-tiket-labuan-bajo-nataru` (kabar, validUntil 2027-01-10) ditulis dari issue #40
  no. 1. Ini artikel HIDUP untuk diskon/stimulus tiket pesawat & Pelni ke Labuan Bajo: diskon musim
  libur berikutnya (Lebaran, libur sekolah, Nataru 2027/2028) → UPDATE artikel ini, jangan bikin baru.
  (Artikel penipuan-trip-labuan-bajo dari issue #40 no. 5 ada di branch claude/issue-40-20261205-0420,
  belum tentu sudah di-merge.)
- 5 Des 2026 — CARA MELIHAT FOTO yang berhasil: WebFetch langsung ke URL gambar (upload.wikimedia.org,
  pakai thumb 960px). WebFetch menyimpan file biner ke `tool-results/…jpg`, lalu buka file itu dengan
  Read. Gambarnya terlihat. Pakai cara ini untuk memastikan isi foto, karena `curl` tetap diblokir.
- 5 Des 2026 — Hindari foto dengan angka/teks besar yang bisa disalahpahami di artikel promo/diskon
  (contoh: livery Wings Air "50" ditolak untuk artikel diskon, karena bisa terbaca "diskon 50%").
- 5 Des 2026 — Link Google News di issue `berita` sering tidak bisa dibuka (halaman kosong). Kalau artikel
  aslinya tidak ketemu, pakai sumber nasional yang setara dan sebutkan di PR.
- 5 Des 2026 — `cek-artikel` menolak description > 160 karakter. Versi EN paling sering kepanjangan.
- 8 Des 2026 — Issue #48: PENGECUALIAN dari pemilik untuk artikel `kuliner-karimunjawa`: 5 foto makanan
  pihak ketiga (tradisikuliner.com, labirutour.com, indonesiakaya.com, ahlanindonesia.com) dipakai
  dengan kredit sumber di bawah foto — jangan diganti foto lain. Ini keputusan khusus untuk issue itu;
  aturan umum (Unsplash/Pexels/Commons saja) tetap berlaku untuk tugas lain kecuali pemilik bilang lain.
- 8 Des 2026 — Di job @claude, menyimpan file biner ke `public/images/` TIDAK BISA: `curl`, `cp`, dan
  `node -e` semuanya diblokir (allowedTools hanya `npm run cek-artikel`, `npm run build`, `ls *`);
  file hasil WebFetch di `tool-results/` dianggap "sensitive" dan tidak bisa disalin. Kalau tugas minta
  unduh foto ke repo: kerjakan MDX-nya, lalu minta pemilik upload file ke branch, ATAU minta pemilik
  menambah `Bash(curl *)` di `--allowedTools` `claude.yml` (harus manual, App tidak bisa edit workflow).
  Karena `cek-artikel` gagal (foto belum ada), step "Buka Pull Request" ikut tidak jalan.

- 10 Des 2026 — Issue #68: pemilik minta tema diganti ke "berita terbaru" dan PR #67 (one-day-trip-labuan-bajo,
  otomatis) DI-SKIP dulu — jangan dilanjutkan kecuali pemilik minta. Ditulis artikel `liburan-nataru-labuan-bajo`
  (kabar, validUntil 2027-01-10): sampah jelang Nataru (ANTARA 10 Des), status usulan tarif TN Komodo, kuota SiOra,
  Pelni Makassar. Pembaruan Nataru berikutnya yang bersifat umum → UPDATE artikel ini, bukan bikin baru.
- 10 Des 2026 — Usulan kenaikan tarif TN Komodo (FGD BTNK 10 Nov 2026; WNA Rp250rb→350rb, WNI 50rb→75rb/75rb→100rb,
  diving 25rb→75rb) BELUM berlaku per 10 Des 2026. Kalau tarif resmi keluar: kandidat artikel hidup "harga tiket
  masuk TN Komodo" (belum ada di repo), dan update bagian tarif di `liburan-nataru-labuan-bajo`.
- 10 Des 2026 — Angka kuota harian TN Komodo Sep–Des 2026 tidak konsisten (CNN: judul "dibatasi 500", isi "minimal 500").
  Jangan tulis angka itu tanpa sumber resmi BTNK. mediaindonesia.com dan mediakompeten.co.id sering 403 lewat WebFetch.
- 10 Des 2026 — `gh issue view` / `gh pr view` butuh approval (diblokir). Baca issue/PR lewat WebFetch ke github.com.
- 20 Des 2026 — Artikel hidup baru: `cuaca-kapal-karimunjawa` (kabar) = peringatan gelombang BMKG dan
  penundaan kapal Jepara–Karimunjawa (Siginjai, Express Bahari). Berita gelombang/kapal Karimunjawa
  berikutnya → UPDATE artikel ini (bagian BMKG, timeline, `updated`, `validUntil`, `sources`).
- 20 Des 2026 — PR #82: pemilik minta kalimat penutup di akhir artikel `cuaca-kapal-karimunjawa` yang mengajak
  pembaca cek update di basabasitrip.id. Situs PUNYA halaman cuaca: `/cuaca/` (EN `/en/weather/`,
  `content/pages/{id,en}/cuaca|weather.html`, data BMKG + Open-Meteo lewat `public/cuaca.js`, prakiraan 14 hari).
  Penutup artikel menautkan ke halaman itu. Artikel soal cuaca/gelombang/musim → link ke `/cuaca/` juga bagus untuk internal link.

- 22 Des 2026 — Pemilik mengeluh judul PR agent "begitu terus" (Nataru lagi, Nataru lagi):
  dari 6 PR artikel terakhir 4 soal Nataru, 2 terakhir sama-sama update artikel Nataru lama
  (#78, #85), padahal berita non-Nataru yang layak ada (survei BPOLBF 17 Des soal sampah/biaya,
  sampah kapal wisata 9–10 Des, gempa terasa di Labuan Bajo 18 Des) dan tidak diambil.
  Penyebabnya: aturan "berita 14 hari dulu" + catatan 10 Des di file ini ("pembaruan Nataru
  berikutnya → UPDATE artikel ini") membuat saringan condong ke Nataru terus.
  Keputusan pemilik: aturan di CLAUDE.md diubah — riset wajib dua jalur (berdampak tamu +
  non-musiman tanpa kata musiman), dilarang update artikel hidup/tema musiman yang sama dua
  run berturut-turut kecuali berdampak langsung ke tamu, evergreen didahulukan daripada update
  musiman berulang, dan "Penilaian topik" wajib dicatat di PR. Catatan 10 Des soal update
  Nataru **diganti/dibatasi oleh aturan ini**: update artikel `liburan-nataru-labuan-bajo`
  berikutnya hanya boleh kalau bukan pengulangan run sebelumnya atau ada dampak langsung ke tamu.

- 5 Des 2026 — Issue #40 (berita no. 5) → artikel `tips` baru `penipuan-trip-labuan-bajo` (penipuan
  booking kapal + tips memilih travel agent, atas permintaan pemilik). Dibuat `tips`, bukan `kabar`, karena
  kasusnya > 14 hari dan pemicunya opini Kompasiana. Kasus travel bodong berikutnya → UPDATE artikel ini.
- 5 Des 2026 — Link Google News (`news.google.com/rss/articles/...`) TIDAK bisa di-resolve lewat WebFetch,
  dan artikel Kompasiana sulit ditemukan lewat pencarian. Cari berita yang sama di media kredibel lain.
  Halaman detik.com kadang timeout; coba sekali lagi, kalau tetap gagal tandai "perlu dicek" di PR.
- 5 Des 2026 — Link internal di en.mdx WAJIB pakai prefix `/en/` (mis. `/en/detail-artikel-itinerary-3d2n.html`).
  Slug EN tanpa `-id`. Build tidak error kalau link salah, jadi cek manual.
- 5 Des 2026 — Di job @claude, `cd repo && npm run ...` lolos, tapi `;`, `sed -i`, dan `npm --prefix` diblokir.
  Jalankan satu perintah per panggilan dengan pola `cd /home/runner/work/basabasi/basabasi && <cmd>`.
- 5 Des 2026 — Jangan menulis klaim legalitas Basa Basi Trip (NIB/ASITA) tanpa data dari pemilik.
  Sudah ditanyakan di PR #40. Kalau pemilik memberi datanya, catat di sini.
- Artikel yang ada per 5 Des 2026 (12 folder): + labuan-bajo-musim-hujan, pesawat-karimunjawa, penipuan-trip-labuan-bajo.

## Cara kerja (diulang tiap tugas)
1. Baca CLAUDE.md, PANDUAN-ARTIKEL.md, dan file ini.
2. Kerjakan tugas. Foto: buka halaman fotonya, pastikan lisensi + kecocokan isi.
3. Jalankan `npm run cek-artikel` lalu `npm run build`. Perbaiki sampai lolos.
4. Buka Pull Request (judul + ringkasan + sumber + bagian perlu dicek).
5. Perbarui file ini dengan pelajaran/keputusan baru dari tugas ini.
