# Basa Basi Trip — DESIGN.md

Sistem desain `basabasitrip.id` sebagaimana **yang sudah live** — diekstrak dari CSS dan komponen repo, bukan dirancang ulang. Baca bersama `PRODUCT.md` (produk & pengguna) dan `CLAUDE.md` (aturan agent).

**Aturan membaca dokumen ini:** sebelum membangun atau mengubah UI apa pun, baca file ini. Bila ada yang bertentangan antara dokumen ini dan CSS, **CSS yang menang** — lalu perbaiki dokumen ini. (Usulan: tambahkan baris ini ke `CLAUDE.md` supaya agent artikel juga membacanya.)

**Sumber token:** `public/style.css` (shell: dipakai semua halaman), `public/article.css` (halaman artikel), blok `<style>` di `content/pages/id/*.html` (CSS khusus halaman uang), `components/Shell.tsx` + `components/PageParts.tsx` (navbar, footer, font), `lib/site.ts` (kontak, harga, angka klaim). Diekstrak dari `main` 4 Des 2026 (head `1db16a75`).

## ⚠️ Selisih brand — baca dulu

Catatan lama menyebut warna brand **oranye #F19901 dan biru #3EB5EF** (warna file logo pinisi). **Keduanya TIDAK ADA di CSS situs mana pun** — tidak di `style.css`, `article.css`, maupun `<style>` halaman uang. Yang benar-benar dipakai situs:

- Oranye situs: **`#E8652A`** (`--orange`), terang `#f5a96b` (`--orange-light`), hover `#d4561e`.
- **Tidak ada token biru sama sekali** di situs.
- Latar situs **bukan hitam**: `body` `#faf9f7` (putih hangat); gelap (`#1a1a1a` → `#0e0e0e`) hanya untuk footer, section CTA, dan accordion itinerary.

Jadi: `#F19901` / `#3EB5EF` adalah warna **file logo**, bukan token situs. Jangan memakainya sebagai warna UI. Bila pemilik memutuskan menyelaraskan logo dan situs, itu keputusan rebrand terpisah — bukan urusan dokumen ini.

## Token

### Warna

| Token | Nilai | Pakai |
|---|---|---|
| `--orange` | `#E8652A` | Aksi utama: tombol primer, link, aksen, badge, ikon aktif |
| `--orange` hover | `#d4561e` | Hover tombol primer & CTA artikel |
| `--orange-light` | `#f5a96b` | Aksen terang: eyebrow hero, harga `.pc-now`, avatar |
| `--dark` | `#1a1a1a` | Teks utama; latar footer/CTA/accordion |
| `--mid` | `#555` | Teks sekunder |
| `--light` | `#888` | Teks tersier, breadcrumb, label kecil |
| `--bg` | `#faf9f7` | Latar body & kartu netral |
| `--white` | `#ffffff` | Kartu, section terang |
| `--ink` | `#2b2b2b` | Teks isi artikel (`article.css`) |
| WA green | `#25D366` (hover `#1eb959`) | Semua tombol/ikon WhatsApp |
| Emas bintang | `#f4a623` | Bintang testimoni (`.testi-stars`) |
| `theme-color` | `#E8652A` | Warna chrome browser — token brand oranye (disamakan Fase 2 dari `#0e7490`) |
| Netral garis | `#eee`, `#e8e4de`, `#f0f0f0`, `#ece6df`, `#f3efe9` | Border & pemisah (nada hangat, bukan abu dingin) |
| Tint oranye | `#fff4ee`, `#fff7f2`, `#fdf4ee` | Latar lembut: callout, FAQ terbuka, checklist |

### Tipografi

Font dimuat dari Google Fonts (`PageParts.tsx`): **Outfit 400–800** (display) + **Inter 300–700** (body). Tidak ada font lain.

| Pemakaian | Aturan |
|---|---|
| Hero H1 (halaman uang) | `Outfit`, `clamp(38px, 6vw, 72px)`, 800, `line-height: 1.08`, `letter-spacing: -0.01em`, putih, `margin-bottom: 22px` |
| Hero H1 (artikel) | `Outfit`, `clamp(27px, 4.6vw, 52px)`, 800, `1.13`, putih, `max-width: 880px` |
| Judul section | `Outfit`, `clamp(28px, 4vw, 42px)`, 700, `1.18` |
| H2 artikel | `Outfit`, `clamp(23px, 2.6vw, 30px)`, 700, `1.25`, margin `48px 0 18px` |
| H3 artikel | `Outfit`, 21px, 700 |
| Isi artikel | `Inter`, 17px, `line-height: 1.85`, `#2b2b2b`, paragraf `text-align: justify` |
| Subtitle section | 15px, `#555`, `1.7`, `max-width: 520px`, `margin-bottom: 52px` |
| Eyebrow | 11.5px, 600, `letter-spacing: 0.12em`, uppercase, oranye (`0.14em` di hero) |
| Tombol | 14px, 600, `letter-spacing: 0.02em` |
| Harga `.pc-now` | `Outfit`, 30px, 800, oranye-terang, `line-height: 1` |

Khusus: **Outfit tidak punya italic** — `<em>` di judul dibuat tegak (`font-style: normal`, `style.css`). Jangan memaksa italic pada Outfit.

### Spacing & layout

- Tinggi navbar `--nav-h: 68px`; hero `margin-top: 68px`, tinggi `calc(100vh - 68px)`, `min-height: 520px` (dan `100svh` di aturan kedua).
- Section: `padding: 88px 5%` (mobile ≤640px: `60px 5%`); CTA section `100px 5%` (mobile 72px).
- Lebar maks konten: **1100px** (footer, grid paket), **1060px** (artikel), **860px** (tabel fakta), **760px** (isi hero), **520px** (subtitle section).
- Grid paket: 3 kolom, gap 28px → 1 kolom (maks 440px) di mobile.
- Grid artikel: `230px 1fr`, gap 56px (TOC hilang ≤900px).
- Grid terkait: 2 kolom, gap 22px → 1 kolom ≤900px.

### Radius

Tombol 3px · tombol CTA artikel 6px · kartu paket 4px · kartu testimoni 4px · kartu destinasi 4px · kartu destinasi beranda 4px · figure/callout/kotak 12px · keybox/kartu terkait 14px · CTA artikel 16px · badge paket & pill bahasa 20px · pill promo 40px · semua elemen bundar (tombol WA, avatar, sosial) 50%.

### Shadow

- Navbar saat scroll: `0 2px 20px rgba(0,0,0,.08)`
- Tombol WA: `0 4px 24px rgba(37,211,102,.4)` · tooltip WA: `0 4px 20px rgba(0,0,0,.12)`
- Pill promo: `0 8px 26px rgba(0,0,0,.32)` · sidebar: `-4px 0 30px rgba(0,0,0,.12)`
- Kartu paket unggulan: `0 8px 40px rgba(232,101,42,.12)` · kartu terkait (hover): `0 12px 34px rgba(0,0,0,.09)`

### Motion

- Transisi standar: `0.2s` (tombol, menu, link), `0.25s` (WA, footer), `0.3s` (kartu, overlay sidebar), `0.35s` (sidebar `cubic-bezier(0.4,0,0.2,1)`, accordion/FAQ `max-height`).
- Hero: konten `fadeUp 0.9s ease 0.2s both` (dari `translateY(28px)`); latar hero artikel `heroZoom 12s ease-out` (dari `scale(1.06)`).
- Scroll reveal: `.reveal` (`opacity: 0`, `translateY(24px)`, `0.6s ease`) → `.show`.
- Promo pill: `ppcardin` (dari `scale(.9) translateY(10px)`) + `pppulse` (denyut `box-shadow` oranye).
- **`prefers-reduced-motion: reduce` dihormati** (`style.css` + halaman uang): semua animasi/transisi jadi `0.01ms`, `scroll-behavior: auto`.

### Breakpoint

Shell: **1024px, 640px** · artikel: **900px, 560px** · halaman uang: **1024px, 860px, 640px, 560px, 380px**. Checklist memakai 375 / 768 / 1024 / 1440px (lihat bawah).

## Komponen

### Shell (semua halaman — `components/Shell.tsx`, `public/style.css`)

- **Navbar**: fixed, tinggi 68px, `padding: 0 5%`, latar `rgba(250,249,247,0.92)` + `blur(12px)`, border bawah `1px rgba(0,0,0,0.07)`; logo `height: 36px`; menu 13.5px/500, gap 28px, aktif = oranye; sakelar bahasa pill (`ID`/`EN`, aktif = oranye). Mobile ≤640px: menu disembunyikan, hamburger tampil.
- **Sidebar mobile**: lebar 260px, geser dari kanan (`right: -280px → 0`), overlay `rgba(0,0,0,0.45)`, tautan 15px/500 `padding: 16px 0` + garis `#f0f0f0`.
- **Footer**: gradien `180deg #1a1a1a → #141414 45% → #0e0e0e`, `padding: 76px 5% 36px`; grid `2fr 1fr 1fr 1.2fr`, gap 48px, maks 1100px; logo footer putih (`filter: brightness(0) invert(1)`, 32px); judul kolom 12px/700/`0.1em` uppercase `#aaa`; tautan 13px `#555` (hover oranye-terang); ikon sosial lingkaran 44px putih; tombol WA per admin (`border rgba(255,255,255,0.10)`, radius 12px, ikon hijau 36px, hover border `#25D366`).
- **Tombol WA mengambang**: fixed `bottom: 28px; right: 28px` (mobile 20px), `z-index: 99`; tombol 56px lingkaran `#25D366` (ikon 28px putih); tooltip putih 13px/500, radius 3px, muncul saat hover (`opacity 0 → 1`, `translateX(8px → 0)`); tautan langsung `wa.me` (bukan Linktree) — `BBT.floatLink` di `lib/site.ts`.

### Tombol

- `.btn-primary`: oranye, teks putih, `padding: 15px 28px`, radius 3px, 14px/600, hover `#d4561e` + naik 1px.
- `.btn-secondary`: kaca (`rgba(255,255,255,0.12)` + `blur(6px)`), border `1.5px rgba(255,255,255,0.35)`, teks putih.
- Semua tombol memakai ikon SVG (`components/icons.tsx`), bukan emoji.

### Hero (halaman uang — `<style>` di `content/pages/id/*.html`)

- Latar foto penuh + overlay gradien `135deg rgba(0,0,0,0.62) → 0.3 → 0.1`; isi maks 760px, `padding: 80px 6% 10%`.
- Eyebrow 11.5px/600/`0.14em` uppercase oranye-terang; H1 ikut aturan hero di atas; subtitle putih; `.hero-actions` (gap 14px, wrap): primer "Booking Trip Sekarang" (langsung `wa.me` + pesan paket) + sekunder "Lihat Paket Trip".
- **Strip harga hero** (`.hero-price`, `style.css`): `margin-top: 22px`, `clamp(15px, 1.7vw, 17px)`, 700, putih — contoh: "One Day 1,35JT · 2D1N 2,75JT · 3D2N 2,8JT" (Bajo), "Mulai 850K · Labuan Bajo 1,35JT · Karimunjawa 850K" (home).
- Indikator scroll: kanan bawah, 11px/500/`0.1em` uppercase putih 50%, disembunyikan di mobile.
- **Pill promo** (`.promo-pill`): fixed kiri bawah (`left: 24px; bottom: 24px`, mobile tengah bawah), `z-index: 1200`, latar gelap, teks putih, radius 40px, `padding: 11px 16px 11px 14px`, bayangan gelap — isi saat ini "Promo Hari Ini" dengan ikon api SVG (Fase 2).

### Kartu paket (`.paket-grid` / `.paket-card`)

- Grid maks 1100px, 3 kolom, gap 28px; kartu `padding: 36px 32px`, transisi bayangan/transform `0.3s`.
- `.paket-card.featured`: border oranye + bayangan oranye `0 8px 40px rgba(232,101,42,.12)`; `.paket-badge` ("Favorit Traveler"): absolut `top: -14px` tengah, oranye, putih, 11px/700/`0.08em` uppercase, `padding: 5px 16px`, radius 20px.
- Harga: `.pc-now` (Outfit 30px/800 oranye-terang) + `.pc-old` (13px `#8a8278`, coret).
- ✅ **Drift kartu — SELESAI di Fase 2 (PR design-fase2-rapikan):** kartu Karimunjawa disamakan ke pilot Editorial Hangat (putih polos `#fff`, `border: 1px solid #eee`, radius **4px**; gradien oranye + radius 14px dihapus, termasuk override foto 14px). Kartu destinasi disamakan ke **4px** (dulu Bajo 6px, Karimunjawa 10px — dua aturan `.dest-card` yang saling menimpa); kartu destinasi beranda (`.dest-card-link`) dari 16px ke **4px**.

### Tabel fakta (`.fact-table`)

Maks 860px, rata tengah, `border-top: 1px solid #e8e4de`; baris flex gap 24px, `padding: 15px 4px`, `border-bottom: 1px solid #e8e4de` (mobile: kolom, gap 2px). Dipakai di "Apa Itu …" + kotak "Biaya & Tiket".

### Accordion itinerary ("Trip Experience")

Section gelap (`--dark`): item `border-bottom: 1px solid rgba(255,255,255,0.1)`; header tombol `padding: 22px 0`, `Outfit` 18px/700, teks `rgba(255,255,255,0.85)`; langkah (`.acc-step`) berisi jam + judul + deskripsi. Jadwal per hari di sini adalah **sumber kebenaran rute** — artikel wajib mengikutinya (lihat aturan taste 5).

### FAQ

- Halaman uang: item `border-bottom: 1px solid #e8e4de` (section terang).
- Artikel (`article.css`): pertanyaan 16px/500 `padding: 20px 0`, tombol `+` lingkaran 26px `#fff4ee` → terbuka jadi oranye dan berputar 45°; jawaban `max-height` transisi `.35s ease`, 14.5px/`1.7` `#555`.

### Kepercayaan & testimoni

- `.trust-item`: flex, gap 18px, `padding: 0 32px`, pemisah kanan `1px solid #eee` (mobile: pemisah bawah, `padding: 16px 0`).
- `.testi-card`: putih, `border: 1px solid #eee`, radius 4px, `padding: 32px 28px`; bintang `#f4a623` 14px, gap 3px.

### CTA penutup (`.cta-section`)

Latar `--dark`, `padding: 100px 5%` (mobile 72px), teks rata tengah. Satu CTA primer per tampilan.

### Komponen artikel (`public/article.css`)

- **Hero artikel**: tinggi 76vh (min 500px; mobile 62vh/min 420px), `margin-top: 68px`; latar `scale(1.08)` → `heroZoom 12s`; gradien `to top rgba(0,0,0,.86) → .35 → .12`; kategori pill oranye 11px/700/`0.08em` uppercase `padding: 6px 14px` radius 20px; meta 13.5px putih 85%; avatar 38px lingkaran oranye-terang; kredit foto 11px putih 75% di kanan bawah.
- **Progress baca**: garis 3px oranye di atas, `z-index: 2000`.
- **Layout**: maks 1060px, grid TOC 230px + isi, gap 56px; TOC sticky (`top: nav-h + 20px`), tautan 13px `#555` + garis kiri 2px `#eee`, aktif oranye.
- **Isi**: lihat tabel tipografi; `.lead` 19px/`1.8` `#3a3a3a`; pullquote border kiri 4px oranye, 22px italic; figure radius 12px + caption 13px abu italic rata tengah.
- **Callout**: latar `#fff7f2`, border `#fbe3d4`, radius 12px, `padding: 22px 24px`, ikon 38px radius 10px oranye.
- **Jadwal** (`.schedule`): jam 56px (mobile 48px), 13px/600 oranye rata kanan; aksi 15px/`1.6`.
- **Kotak kunci** (`.keybox`): latar `--bg`, border `#ece6df`, radius 14px, `padding: 28px 30px`; definisi grid `170px 1fr`, 14px.
- **Share**: ikon lingkaran 40px (mobile 34px), border `1.5px #e8e8e8`; hover naik 2px + warna merek (WA `#25D366`, FB `#1877F2`, X `#000`, TG `#26A5E4`, salin oranye).
- **CTA artikel**: gradien `135deg #1f1f1f → #111`, radius 16px, `padding: 38px`; judul 22px putih; tombol oranye `padding: 15px 28px` radius 6px.
- **Terkait**: kartu border `#eee` radius 14px, thumb 130px; hover bayangan + naik 3px.
- **Kotak boleh/jangan** (`.dosdonts`): "boleh" `#f0f9f4`/`#1a7a4e`, "jangan" `#fdf2f2`/`#c0392b`, radius 12px.
- **Catatan berlaku** (`.valid-note`): info `#0e7490`/`#ecfeff`/`#a5f3fc`; kedaluwarsa `#9a3412`/`#fff7ed`/`#fed7aa`.
- **Tautan paket** (`.pkg-link`): rata kanan, 14px, oranye 600.

## Pola halaman uang

Urutan section (ID; EN mencerminkan ID — diverifikasi di PR #29/#31):

**Labuan Bajo** — Hero (+ strip harga) → Apa Itu + tabel fakta → Pilihan Paket → Petualangan Tak Terlupakan → Destinasi Favorit → Itinerary (accordion) → Biaya & Tiket TN Komodo → Special Trip Flores → Fasilitas Trip → Pengalaman Mereka (testimoni) → Perjalanan Dimulai dari Kepercayaan (trust) → FAQ → CTA penutup.

**Karimunjawa** — Hero (+ strip harga) → Apa Itu + tabel fakta → Dua Pilihan, Dua Vibe → Lebih Dekat, Sama-sama Stunning → Spot Terbaik → Rute Perjalanan → Itinerary 3D2N (accordion) → Fasilitas Trip → Pengalaman Mereka → Perjalanan yang Worth di-Post → FAQ → CTA penutup.

Perhatikan: kedua halaman uang **tidak punya urutan section yang sama** (Bajo punya "Biaya & Tiket" + "Special Trip", Karimunjawa punya "Rute Perjalanan"). Itu kondisi saat ini, bukan pola yang diputuskan — penyelarasan pola masuk daftar Fase 2, bukan diubah di sini.

**Pola umum (Hero-Centric + Social Proof, gaya UUPM):** hero dengan harga di atas lipatan → jawaban singkat + fakta → paket → bukti (destinasi, itinerary, testimoni, trust) → FAQ → CTA. CTA diulang: hero, kartu paket, CTA penutup, tombol WA mengambang.

## Anti-pattern (yang TIDAK boleh)

Diadaptasi dari pola UUPM + Impeccable, disesuaikan ke situs ini:

- **Tanpa gradien ungu/pink AI** — gradien yang dipakai hanya gelap (`#1a1a1a → #0e0e0e`, footer/CTA) dan hitam transparan (overlay hero).
- **Tanpa emoji sebagai ikon — pakai SVG** (`components/icons.tsx`). ✅ Pelanggaran lama sudah diperbaiki di Fase 2: ⭐ badge "Favorit Traveler" sudah SVG sejak PR #33/#35; 🔥 pill "Promo Hari Ini" diganti SVG api; ikon trust (🌍⛵⭐ / 🏝️🐠⭐), kartu nilai (🛡️🌿❤️), dan fakta special trip (📍⏱⛰🚤) diganti SVG di PR design-fase2-rapikan. Yang sengaja dibiarkan: ★ teks di `.testi-stars` (glif teks, bukan emoji — token emas `#f4a623`), emoji avatar testimoni, dan emoji di isi teks kartu Karimunjawa.
- **Tanpa warna neon terang** dan tanpa animasi kasar; transisi maks `0.35s`, easing `ease`/`ease-out`, kecuali `heroZoom` 12s yang memang lambat.
- **Tanpa warna di luar token** — jangan menambah hex baru tanpa menambahkannya ke tabel token di atas. Khusus: jangan memakai `#F19901`/`#3EB5EF` (warna file logo) sebagai warna UI.
- **Satu CTA primer per tampilan** — jangan menumpuk dua tombol oranye berdampingan.
- **Tanpa teks sebagai gambar** — harga, judul, dan CTA selalu teks HTML (bukan gambar), supaya bisa dicari dan dibaca mesin pencari.
- **Jangan menyembunyikan harga** di balik klik/accordion — harga paket selalu terlihat (strip hero + kartu paket).
- **Jangan memakai italic pada Outfit** (tidak ada glyph italic — CSS sudah memaksa tegak).

## Aturan taste (pelajaran 4 Des 2026)

Format learn-taste Emil Kowalski: aturan + alasan + tanggal/kutipan pemilik. Semua aturan ini lahir dari koreksi nyata Wafiq, bukan dari teori.

### 1. H1 hero maks 5–6 kata / 2 baris
- **Aturan:** H1 hero (`.hero h1`, `clamp(38px, 6vw, 72px)`, 800, `1.08`) berisi maks 5–6 kata dan maks 2 baris. Frasa penjelas pindah ke subtitle.
- **Alasan:** font display sebesar itu membuat H1 9 kata tampil raksasa dan mendominasi hero sampai pengunjung bingung "web apa ini".
  <!-- 2026-12-04: Wafiq, "H1 baru beranda OVER — 9 kata render raksasa, dominasi hero, kesan 'web apa ini'" (PR #25 → #26) -->

### 2. "Labuan Bajo" tidak boleh pecah baris di H1 hero
- **Aturan:** di semua H1 hero (home, Bajo — ID+EN), tulis `Labuan&nbsp;Bajo` (non-breaking space) supaya "Labuan Bajo" selalu satu unit baris.
- **Alasan:** H1 "Open Trip Labuan / Bajo" pecah di tablet dan terbaca putus.
  <!-- 2026-12-04: Wafiq, "Labuan Bajo jd 1 baris, ga misah" (PR #27) -->

### 3. Harga harus di atas lipatan
- **Aturan:** setiap halaman uang dan home menampilkan strip harga di hero (`.hero-price`): Bajo "One Day 1,35JT · 2D1N 2,75JT · 3D2N 2,8JT"; Karimunjawa dan home menampilkan harga mulai ("Mulai 850K"). Tidak ada halaman uang tanpa harga terlihat sebelum scroll.
- **Alasan:** homepage pernah tanpa harga sama sekali di body; pengunjung sensitif harga tidak boleh disuruh scroll untuk tahu harga.
  <!-- 2026-12-04: temuan audit SEO roast Phase 1 + perbaikan PR #25 -->

### 4. Label harga feri tidak boleh tertukar
- **Aturan:** **Siginjai 200–300K PP** (pulang-pergi); **Express Bahari 200–300K sekali jalan**. Tulis labelnya ("PP" / "sekali jalan") di samping angka, di daftar rute maupun prosa — jangan pernah menulis angka tanpa label.
- **Alasan:** PR #29 menulis Siginjai "~100K PP" dan Express "~200–300K PP" — keduanya salah label dan sempat live.
  <!-- 2026-12-04: Wafiq, "Feri siginjai 200-300k PP" (PR #30) -->

### 5. Rute artikel harus sama dengan accordion halaman uang
- **Aturan:** jadwal per hari di artikel itinerary mengikuti **accordion "Trip Experience" halaman uang** — jam, urutan, dan nama stop sama persis. Artikel tidak boleh punya jadwal sendiri. Bila accordion berubah, artikel ikut berubah (PR terpisah).
- **Alasan:** artikel itinerary-3d2n menaruh Padar Hari 1 (08:30), halaman uang Hari 2 (04:30 sunrise) — bentrok dan membingungkan calon traveler.
  <!-- 2026-12-04: Wafiq, "Padar hari kedua" (PR #31) -->

## Pre-delivery checklist (tiap PR yang menyentuh UI)

Diadaptasi dari checklist UUPM v2.0 + aturan di atas. Centang sebelum minta review:

- [ ] Tanpa emoji sebagai ikon (pakai SVG dari `components/icons.tsx`)
- [ ] `cursor-pointer` di semua elemen yang bisa diklik
- [ ] Kontras teks min **4.5:1** (teks normal), 3:1 (teks besar/komponen)
- [ ] Focus state terlihat untuk navigasi keyboard
- [ ] `prefers-reduced-motion` dihormati (tidak ada animasi yang mengabaikannya)
- [ ] Teks, chip, dan badge mengalir tanpa terpotong atau label rusak
- [ ] Responsif: **375px, 768px, 1024px, 1440px** (termasuk tablet — perangkat pemilik)
- [ ] H1 hero maks 5–6 kata / 2 baris; "Labuan Bajo" pakai `&nbsp;`
- [ ] Harga terlihat di atas lipatan (strip hero ada dan benar)
- [ ] Label harga feri benar (Siginjai PP, Express sekali jalan) bila halaman menyinggung feri
- [ ] Rute artikel sama dengan accordion halaman uang (bila menyentuh itinerary)
- [ ] ID dan EN setara (isi, harga, jadwal)
- [ ] Tidak ada hex/warna baru di luar tabel token (atau token ditambahkan ke dokumen ini)
- [ ] `npm run cek-artikel && npm run build` lolos (gerbang CI yang sudah ada)

## Daftar Fase 2 (temuan saat mendokumentasikan — TIDAK diperbaiki di sini)

Ditemukan sambil menulis dokumen ini; dicatat supaya tidak hilang, diperbaiki lewat PR kecil di Fase 2/3:

1. ~~Kartu paket tidak konsisten: Bajo putih polos radius 4px vs Karimunjawa gradien oranye radius 14px. Kartu destinasi: Bajo 6px vs Karimunjawa 10px.~~ — **SELESAI di Fase 2 (PR design-fase2-rapikan)**: semua kartu 4px, kartu Kari ikut pilot (putih/#eee).
2. Urutan section kedua halaman uang berbeda (Bajo: Biaya & Tiket + Special Trip; Karimunjawa: Rute Perjalanan).
3. ~~Emoji sebagai ikon: ⭐ badge "Favorit Traveler", 🔥 pill "Promo Hari Ini" — ganti SVG.~~ — **SELESAI di Fase 2 (PR design-fase2-rapikan)**: ⭐ badge sudah SVG sejak PR #33/#35; 🔥 pill + ikon trust/nilai/special-facts diganti SVG.
4. ~~`theme-color: #0e7490` (teal) di `PageParts.tsx` tidak berhubungan dengan token brand mana pun — cek maksudnya.~~ — **SELESAI di Fase 2 (PR design-fase2-rapikan)**: semua `theme-color` disamakan ke token brand `#E8652A` (meta di semua halaman HTML + `PageParts.tsx` + `site.webmanifest`).
5. Angka klaim (`STATS` di `lib/site.ts`) belum terverifikasi kebenarannya oleh pemilik.
6. Tombol hero home masih ke Linktree (keputusan pemilik menggantung — lihat `PRODUCT.md`).
7. Kanawa ada di kartu paket 3D2N tapi tidak di timeline itinerary.

