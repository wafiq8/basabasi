# basabasitrip.id — aturan untuk agent

Website Basa Basi Trip (open trip Labuan Bajo & Karimunjawa). Next.js, di-export jadi HTML statis, deploy ke GitHub Pages lewat GitHub Actions setiap ada perubahan di `main`.

## Struktur

- `content/articles/<nama>/{id,en}.mdx` — artikel. Cara menulis: **baca `PANDUAN-ARTIKEL.md` dulu**.
- `content/pages/{id,en}/*.html` — halaman landing (Home, Labuan Bajo, Karimunjawa, legal, kerangka halaman Artikel). HTML biasa; navbar & footer disisipkan otomatis.
- `components/Shell.tsx` — navbar & footer. `lib/site.ts` — nomor WA, email, sosmed.
- `public/` — foto, `style.css`, `article.css`, `site.js`, CNAME, robots.txt.
- URL lama (`/detail-artikel-xxx.html`, `/labuan-bajo/`, `/en/...`) **tidak boleh berubah** — sudah terindeks Google.

## Aturan menulis/mengubah artikel

1. **Jangan pernah push langsung ke `main`.** Selalu buat branch baru (`artikel/<nama>`) dan buka Pull Request. Pemilik yang review & merge.
2. Setiap artikel wajib ada **dua versi**: `id.mdx` dan `en.mdx`, isi setara.
3. **Jangan mengarang fakta.** Harga tiket, aturan TN Komodo, jadwal kapal, cuaca, jumlah peserta: tulis hanya kalau ada sumbernya, dan cantumkan sumber + tanggal cek di deskripsi PR. Kalau ragu, tulis umum atau tandai di PR sebagai "perlu dicek".
4. **Jangan mengarang testimoni / `<Quote>`.** Pakai kutipan hanya kalau pemilik memberikannya.
5. Harga paket Basa Basi Trip jangan ditulis di artikel kecuali diminta (harga berubah-ubah; arahkan ke WhatsApp lewat `cta`).
6. Foto: pakai yang sudah ada di `public/images/` atau link Cloudinary yang diberikan pemilik. Jangan mengambil foto dari internet.
7. Gaya bahasa: hangat, santai, menyapa "kamu" (versi ID); nada tenang, emoji minim. Hindari klaim berlebihan ("terbaik di dunia").
8. Nomor WA di `cta.link`: Labuan Bajo `62895634157789`, Karimunjawa `6285713541147`.

## Sebelum membuka PR

```bash
npm run cek-artikel
npm run build
```
Dua-duanya harus lolos. Di deskripsi PR tulis: ringkasan artikel, kata kunci target, sumber fakta, dan bagian yang perlu dicek pemilik.
