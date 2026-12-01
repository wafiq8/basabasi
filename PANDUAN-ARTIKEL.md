# Panduan Menambah Artikel

Satu artikel = **satu folder** di `content/articles/`, isinya dua file:

```
content/articles/pulau-kanawa/
├── id.mdx   ← versi Indonesia
└── en.mdx   ← versi Inggris
```

Halaman artikel, kartu di halaman Artikel, sitemap, tombol bahasa ID/EN, meta SEO, dan JSON-LD **semua dibuat otomatis**. Tidak perlu menyentuh file lain.

## Template

```mdx
---
slug: "detail-artikel-pulau-kanawa-id"     # nama URL → basabasitrip.id/detail-artikel-pulau-kanawa-id.html
title: "Pulau Kanawa: Laguna Jernih yang Sering Terlewat"
description: "Ringkasan 1–2 kalimat untuk Google (maks. ±160 karakter)."
date: "2026-12-05"                          # tanggal terbit (TTTT-BB-HH)
category: "Destinasi"                       # label yang tampil di artikel
filter: "destinasi"                         # tombol filter: kabar | destinasi | tips | itinerary | budaya
image: "/images/kanawa.jpg"                 # foto hero (taruh file di public/images/) atau link Cloudinary
emoji: "🏝️"
card:
  excerpt: "Teks pendek untuk kartu besar di halaman Artikel."
faq:
  - q: "Pertanyaan?"
    a: "Jawaban."
related:
  - key: "padar-island"                     # nama folder artikel lain
  - key: "manta-point"
cta:
  title: "Mau ke Pulau Kanawa?"
  text: "Kanawa ada di rute sailing trip kami. Tanya jadwal terdekat."
  button: "Booking Sailing Trip →"
  link: "https://wa.me/62895634157789?text=Halo%20kak%2C%20saya%20baru%20baca%20artikel%20Pulau%20Kanawa"
---

<Lead>Paragraf pembuka yang menarik pembaca.</Lead>

Paragraf biasa. Pakai **tebal** dan *miring* seperti biasa. Link ke halaman lain: [paket open trip Labuan Bajo](/labuan-bajo/) atau [artikel Pulau Padar](/detail-artikel-padar-island-id.html).

## Judul Bagian [#nama-bagian]

Setiap judul `##` wajib diakhiri `[#id]` — ini dipakai daftar isi otomatis.

- Poin daftar otomatis bergaya centang oranye
- Poin kedua

<Callout title="Tips">Isi tips dalam satu baris.</Callout>

<Figure src="/images/kanawa.jpg" alt="Deskripsi foto" caption="Keterangan foto." />

{/* foto dari Unsplash/Pexels/Wikimedia wajib pakai credit */}
<Figure src="https://images.unsplash.com/photo-xxx?w=1200&q=80" alt="..." caption="..." credit="Foto: Nama / Unsplash" creditUrl="https://unsplash.com/photos/xxx" />

<Quote cite="— Nama, kota · paket 3H2M, Mei 2026">"Kutipan testimoni asli."</Quote>

<KeyBox title="Poin Penting">
<Key label="Jarak">±15 km dari Labuan Bajo</Key>
<Key label="Waktu terbaik">April–Oktober</Key>
</KeyBox>
```

Versi `en.mdx` sama persis strukturnya, tinggal diterjemahkan. `slug` versi EN tanpa `-id`, mis. `detail-artikel-pulau-kanawa`.

## Komponen lain (opsional)

**Jadwal per jam** (artikel itinerary):
```mdx
<Schedule>
<Step time="05.30">Check-in di pelabuhan.</Step>
<Step time="08.30">Tiba di **Pulau Padar**.</Step>
</Schedule>
```

**Boleh vs jangan:**
```mdx
<DosDonts>
<Do title="Yang Boleh">

- Poin

</Do>
<Dont title="Yang Jangan">

- Poin

</Dont>
</DosDonts>
```

**Kartu checklist:**
```mdx
<PackList>
<PackCard title="👕 Pakaian">

- Baju renang
- Topi

</PackCard>
</PackList>
```

## Kolom opsional di frontmatter

| Kolom | Fungsi |
|---|---|
| `updated` | Tanggal diperbarui (`2026-06` atau `2026-06-15`), tampil "Diperbarui Juni 2026" |
| `readTime` | Menit baca. Kosong = dihitung otomatis |
| `seoTitle` | Judul tab/Google. Kosong = `judul | Basa Basi Trip` |
| `shortTitle` | Judul pendek di breadcrumb |
| `socialTitle`, `socialDescription` | Judul & deskripsi saat dibagikan ke WA/FB |
| `card.title`, `card.alt`, `card.category` | Teks khusus untuk kartu di halaman Artikel |
| `toc` | Daftar isi manual (kalau label ingin beda dari judul bagian) |
| `draft: true` | Artikel disembunyikan (tidak ikut terbit) |
| `sources` | Daftar sumber, tampil di akhir artikel. **Wajib untuk filter `kabar`.** Format: `- { name: "BMKG", url: "https://..." }` |
| `destination` | `labuan-bajo` atau `karimunjawa`. Menentukan link "Lihat detail paket" di bawah CTA dan di halaman paket mana artikel ini muncul. Kosong = ditebak dari nomor WA di `cta` |
| `imageCredit` | Wajib kalau foto hero dari Unsplash/Pexels/Wikimedia. Format: `{ name: "Nama Fotografer", source: "Unsplash", url: "https://unsplash.com/photos/...", license: "Unsplash License" }`. Tampil kecil di pojok foto hero |
| `validUntil` | Batas berlaku info (`2026-12-31`). Di atas artikel muncul catatan "berlaku sampai…", dan otomatis berubah jadi peringatan setelah lewat tanggalnya |

## Urutan di halaman Artikel

Diurutkan dari tanggal terbaru. Kartu **pertama** otomatis jadi kartu besar (pakai `card.excerpt`), kartu **keempat** jadi kartu lebar.

## Cek sebelum kirim

```bash
npm run cek-artikel   # cek kolom wajib, foto, artikel terkait
npm run build         # pastikan situs bisa di-build
```
