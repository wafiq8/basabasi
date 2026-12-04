# Basa Basi Trip — PRODUCT.md

Dokumen ini menjelaskan produk di balik `basabasitrip.id`: siapa penggunanya, apa yang mereka mau, dan apa arti "berhasil" buat situs ini. Baca bersama `DESIGN.md` (sistem visual) dan `CLAUDE.md` (aturan agent). Sumber fakta: `lib/site.ts`, `content/pages/`, `components/` (main, 4 Des 2026).

## Produk

Website **Basa Basi Trip** — operator open trip & sailing trip **Labuan Bajo** dan **Karimunjawa**, berbasis di **Semarang, Indonesia**. Next.js, di-export jadi HTML statis, deploy ke GitHub Pages setiap merge ke `main`. Bahasa: Indonesia + Inggris (ID/EN setara, bukan terjemahan mesin).

Situs ini **bukan toko online**: tidak ada keranjang, checkout, atau pembayaran di situs. Penjualan terjadi lewat **chat WhatsApp** — situs bertugas meyakinkan, memberi harga + itinerary, lalu mengantar pengunjung ke WA. (Alur checkout → invoice ada di spreadsheet terpisah, bukan di situs.)

## Pengguna

**Calon traveler Indonesia yang sedang memutuskan ikut open trip.** Mayoritas membuka situs dari **HP/tablet**, sering dengan koneksi lambat, dan **sensitif harga** — harga adalah informasi pertama yang mereka cari, bukan yang terakhir. Versi EN melayani turis asing dengan kebutuhan yang sama.

Perilaku yang diasumsikan (dari cara situs ini dibangun, bukan dari analitik):

1. Datang dari pencarian (Google/IG) dengan satu pertanyaan: *berapa harganya, dan ke mana saja?*
2. Membandingkan 2–3 operator sebelum memutuskan.
3. Memutuskan lewat chat, bukan lewat tombol beli — mereka mau tanya jadwal, ketersediaan, dan detail dulu.

## Tujuan pengguna (alur utama)

```
Percaya operator → cek harga + itinerary → chat WA
```

1. **Percaya** — halaman meyakinkan bahwa ini operator sungguhan: foto asli, testimoni, angka (traveler, ulasan), kontak jelas (2 admin WA + email + lokasi Semarang).
2. **Cek harga + itinerary** — harga paket dan rute per hari harus terlihat tanpa bertanya. Harga di atas lipatan (strip harga hero); itinerary per hari di accordion "Trip Experience"; jawaban singkat + tabel fakta + FAQ di halaman uang.
3. **Chat WA** — satu ketukan ke admin yang tepat (Labuan Bajo atau Karimunjawa), dengan pesan awal yang sudah menyebut paketnya.

Alur masuk: home → halaman uang (Bajo/Karimunjawa) → paket → WA; atau artikel → halaman paket → WA. Artikel ada untuk menarik pencari info (Labuan Bajo/Karimunjawa), lalu mengarahkan mereka ke trip.

## Halaman kunci

| Halaman | Peran |
|---|---|
| Home (`/`, `/en/`) | Gerbang: dua destinasi + harga mulai + artikel terbaru + CTA |
| `/labuan-bajo/`, `/en/labuan-bajo/` | Halaman uang #1: paket One Day 1,35JT / 2D1N 2,75JT / 3D2N 2,8JT |
| `/karimunjawa/`, `/en/karimunjawa/` | Halaman uang #2: paket 2D1N 850K / 3D2N 1.290K |
| `/artikel.html` + `content/articles/*` | Artikel (ID+EN): destinasi, tips, itinerary, kabar — semua mengarah ke trip |
| `/syarat-ketentuan`, `/kebijakan-privasi` | Kepercayaan & legal |

Harga paket di atas adalah **harga terbit** — satu sumber kebenarannya `PRICES` di `lib/site.ts`; halaman paket menulis harga yang sama di HTML. Jangan menulis harga paket di artikel (aturan `CLAUDE.md`); arahkan ke WA lewat `cta`.

## Kontak (satu sumber kebenaran: `lib/site.ts`)

- Admin Labuan Bajo: **+62 895-6341-57789** (`62895634157789`)
- Admin Karimunjawa: **+62 857-1354-1147** (`6285713541147`)
- Tombol WA mengambang: langsung ke `wa.me/62895634157789` (bukan Linktree)
- Email: `basabasitrip@gmail.com` · Lokasi: Semarang, Indonesia
- Sosial: Instagram, TikTok, Facebook, Threads — `@basabasitrip`

## Angka klaim

Angka di situs berasal dari `STATS` di `lib/site.ts` (satu sumber kebenaran): **1.200+ traveler, 300+ trip, rating 5.0 dari 61 ulasan, sejak 2019, 27 pulau (Karimunjawa), 353 spesies**. Catatan jujur: **kebenaran angka-angka ini belum dikonfirmasi pemilik** (per 4 Des 2026). Jangan mengutipnya sebagai fakta terverifikasi di luar situs, dan jangan mengubah nilainya kecuali atas instruksi pemilik.

## Kendala yang membentuk desain

- **Mayoritas HP/tablet** — layout mobile-first; target sentuh cukup besar; tidak ada hover sebagai satu-satunya cara mengakses info.
- **Koneksi lambat** — foto dioptimasi; tanpa framework CSS/JS berat; tanpa library animasi (styling tulisan tangan).
- **Sensitif harga** — harga selalu di atas lipatan; tidak ada harga yang disembunyikan di balik klik.
- **Keputusan lewat chat** — setiap halaman uang berakhir di WA; tombol WA mengambang selalu terlihat.
- **Dua bahasa** — ID dan EN harus setara isinya; perbaikan di satu bahasa wajib dicerminkan ke bahasa lainnya.

## Definisi sukses

Situs berhasil bila pengunjung, dalam **kurang dari 1 menit tanpa bertanya**, bisa menjawab: *berapa harganya, ke mana saja, dan bagaimana cara bookingnya* — lalu chat WA masuk dengan konteks paket yang jelas. Gagal bila: harga tidak terlihat, itinerary artikel dan halaman uang berbeda, atau pengunjung harus bertanya hal yang sebenarnya sudah ada di halaman.

## Yang BUKAN tujuan situs

- Bukan katalog umum / blog lepas — setiap artikel harus berguna buat calon traveler ke Labuan Bajo/Karimunjawa dan mengarah ke trip.
- Bukan tempat transaksi — tidak ada pembayaran, keranjang, atau akun pengguna.
- Bukan portofolio desain — tampilan mengikuti brand dan pola yang sudah ada (lihat `DESIGN.md`), bukan tren terbaru.

## Keputusan pemilik yang masih menggantung (4 Des 2026)

- Tombol hero home masih mengarah ke **Linktree** (`linktr.ee/basabasitrip`, 4× di home) — belum diputuskan apakah tetap atau langsung ke WA seperti tombol WA mengambang.
- Kebenaran angka klaim (1.200+, 300+, 61 ulasan) — belum dikonfirmasi.
- **Kanawa**: muncul di kartu paket 3D2N halaman uang tapi tidak di timeline itinerary-nya — belum diputuskan masuk rute atau keluar dari kartu.
