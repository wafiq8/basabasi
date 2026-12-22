# basabasitrip.id — aturan untuk agent

Website Basa Basi Trip: open trip & sailing trip **Labuan Bajo** dan **Karimunjawa**, berbasis di Semarang. Next.js, di-export jadi HTML statis, deploy ke GitHub Pages lewat GitHub Actions setiap ada perubahan di `main`.

## Struktur

- `content/articles/<nama>/{id,en}.mdx`: artikel. Cara menulis ada di **`PANDUAN-ARTIKEL.md`**, wajib dibaca dulu.
- `content/pages/{id,en}/*.html`: halaman landing. Jangan diubah kecuali diminta.
- `lib/site.ts`: nomor WA, email, sosmed. `public/images/`: foto lokal.
- URL lama (`/detail-artikel-xxx.html`, `/labuan-bajo/`, `/en/...`) **tidak boleh berubah**.

## Tujuan artikel

Menarik orang yang sedang mencari info soal Labuan Bajo / Karimunjawa supaya datang ke situs ini, lalu tertarik ikut trip Basa Basi. Jadi setiap artikel harus **berguna buat calon traveler ke dua destinasi ini**. Cakupannya bebas, asal masih berkaitan: pulau, kuliner, budaya, transportasi, pesawat, kapal, cuaca, aturan, event, daerah sekitar (Flores, Jepara, Bali sebagai transit), dll.

### Kategori (`filter`)

| filter | isi |
|---|---|
| `kabar` | Berita & update terbaru: tiket/aturan TN Komodo, penutupan pulau, jadwal & gangguan kapal Jepara–Karimunjawa, cuaca/gelombang (BMKG), rute & promo maskapai ke Labuan Bajo/Semarang, event & festival |
| `destinasi` | Pulau, pantai, spot snorkeling/diving, desa, bukit, destinasi sekitar |
| `tips` | Transportasi, budget, packing, kesehatan (mabuk laut, dll.), foto, waktu terbaik, cara dapat tiket murah |
| `itinerary` | Rencana perjalanan per hari |
| `budaya` | Kuliner khas, adat, tradisi, oleh-oleh, bahasa lokal |

### Aturan artikel `kabar`

- Berita maksimal **14 hari terakhir**. Sumber wajib kredibel: situs resmi (BTNK/KLHK, Kemenpar, Pemda, BMKG, ASDP, maskapai) atau media nasional. Minimal 1 sumber resmi atau 2 media berbeda.
- **Jangan menyalin berita.** Tulis ulang, lalu tambah bagian "Apa artinya buat kamu yang mau ke sana": dampak praktis, tips, dan alternatif.
- Wajib isi `sources` di frontmatter. Kalau infonya punya batas waktu (promo, harga periode tertentu, penutupan sementara), isi `validUntil`.
- **Artikel hidup:** topik yang berulang (harga tiket TN Komodo, jadwal kapal ke Karimunjawa, penerbangan ke Labuan Bajo) cukup **satu artikel tetap yang di-update**, jangan bikin artikel baru tiap ada perubahan. Ubah isinya, `updated`, `validUntil`, dan `sources`.
- **Anti-ulang musiman (keputusan pemilik 22 Des 2026):** update artikel hidup musiman (Nataru, Lebaran, libur sekolah — diskon/stimulus tiket, kapal tambahan, posko, tarif jasa pelabuhan) **bukan** berita penting hanya karena baru terbit. **Dilarang** meng-update artikel hidup yang sama, atau tema musiman yang sama, pada **dua run berturut-turut**. Satu-satunya pengecualian: berita yang **berdampak langsung ke tamu** yang mau berangkat — penutupan rute/pulau (mis. Komodo/Padar ditutup, hanya Rinca yang boleh), cuaca/gelombang BMKG atau maklumat KSOP yang mengubah pelayaran, kapal batal/ditunda, aturan atau tarif TN Komodo yang resmi berubah dan berlaku, atau masalah keamanan. Diskon, stimulus, posko, dan kapal tambahan **bukan** pengecualian.
- Kalau tidak ada berita yang layak, **jangan memaksa**. Tulis artikel evergreen dari kategori lain. Evergreen **didahulukan** daripada update musiman yang berulang.

## Memilih topik (untuk run otomatis: 1 artikel per run)

**Riset wajib dua jalur, jangan berhenti di berita pertama yang ketemu:**

1. **Jalur berdampak tamu:** cari berita ≤ 14 hari yang mengubah rencana tamu yang mau berangkat: penutupan rute/pulau, cuaca/gelombang BMKG, maklumat KSOP, kapal batal/ditunda (Labuan Bajo maupun Jepara–Karimunjawa), aturan/tarif TN Komodo yang resmi berlaku, keamanan. Ini prioritas tertinggi.
2. **Jalur non-musiman:** cari berita ≤ 14 hari Labuan Bajo & Karimunjawa dengan kata kunci **tanpa** kata musiman (tanpa "Nataru", "Lebaran", "libur", "diskon", "stimulus") — mis. "Labuan Bajo", "Pulau Komodo", "Karimunjawa", "TN Komodo", "KSOP Labuan Bajo", "BMKG Labuan Bajo", "kapal Karimunjawa". Nilai kandidat non-musiman yang layak (survei wisatawan, sampah/lingkungan, event, infrastruktur, budaya, aturan baru, dll.) **sebelum** mempertimbangkan update musiman. Berita musiman boleh ikut dinilai, tapi tidak boleh jadi satu-satunya yang dinilai.
3. **Cek run sebelumnya sebelum memilih:** lihat PR artikel otomatis terakhir (branch `artikel/otomatis-*`; baca lewat WebFetch ke daftar PR repo) dan artikel `kabar` dengan `updated` paling baru di `content/articles/`. Kalau run sebelumnya meng-update artikel hidup / tema musiman yang sama, aturan anti-ulang musiman di atas berlaku: pilih topik lain, kecuali ada berita berdampak langsung ke tamu.
4. **Urutan prioritas memilih:**
   a. Berita berdampak langsung ke tamu (jalur 1) → artikel `kabar` baru atau update artikel hidup yang relevan.
   b. Berita non-musiman yang layak (jalur 2) → artikel `kabar` baru, atau update artikel hidup non-musiman yang relevan.
   c. Artikel evergreen dari kategori yang **paling sedikit** artikelnya.
   d. Update musiman berulang — hanya kalau a, b, dan c semuanya kosong **dan** bukan pengulangan run sebelumnya.
5. Ada artikel `kabar` yang `validUntil`-nya sudah lewat? → update atau tandai di PR. Ini tidak mengalahkan prioritas a–c, kecuali isinya berdampak langsung ke tamu.
6. Cek dulu semua folder di `content/articles/`. **Jangan menulis topik yang sudah ada.**
7. Pilih satu kata kunci utama yang realistis dicari orang Indonesia (mis. "harga tiket masuk pulau komodo 2027", "kuliner khas labuan bajo"). Pakai kata kunci itu di `title`, `description`, dan judul bagian pertama.
8. **Wajib catat penilaian topik** di `.artikel-pr.md` (run otomatis) / deskripsi PR, bagian "Penilaian topik": kandidat yang dinilai dari kedua jalur (judul berita, sumber, tanggal, dampak ke tamu), mana yang dipilih dan kenapa, mana yang ditolak dan kenapa — termasuk kalau kandidat non-musiman kosong, tulis kata kunci pencarian yang dipakai. PR tanpa bagian ini dianggap belum selesai.

## Aturan menulis

1. **Jangan pernah push ke `main`.** Perubahan selalu lewat Pull Request; pemilik yang review & merge.
2. Wajib **dua versi**: `id.mdx` dan `en.mdx`. Isinya setara, tapi versi EN ditulis natural untuk turis asing, bukan terjemahan kaku.
3. **Jangan mengarang fakta.** Angka, harga, jadwal, aturan harus ada sumbernya. Kalau ragu, tulis umum dan tandai "perlu dicek" di deskripsi PR.
4. **Jangan mengarang testimoni.** Jangan pakai `<Quote>` kecuali pemilik memberikan kutipannya.
5. Jangan menulis harga paket Basa Basi Trip. Arahkan ke WhatsApp lewat `cta`.
6. Foto: **yang terpenting foto harus menunjukkan hal yang dibahas.** Artikel soal kepala/mata komodo butuh close-up kepala komodo, bukan sembarang foto komodo. Artikel soal kuliner butuh foto makanannya, bukan foto pantai.
   1. Foto sendiri (`public/images/` atau link Cloudinary di `content/pages/`) dipakai **kalau benar-benar pas** dengan isi artikel. Kalau cuma "nyerempet" topiknya, jangan dipakai.
   2. Kalau foto sendiri tidak ada yang pas: boleh ambil foto dari sumber lain — Unsplash, Pexels, Wikimedia Commons, blog, situs kuliner, media sosial, situs operator/agen lain, dll. — **asal kredit sumbernya dicantumkan** di bawah foto. Isi `imageCredit` (hero) atau `credit` + `creditUrl` (`<Figure>`). Kredit ditulis apa adanya sesuai sumber aslinya (mis. "Kredit: Cookpad", "Kredit: X @DiJeparaAja", "Kredit: indonesiakaya.com").
   3. Pilih foto yang terlihat natural dan enak dipandang. Hindari foto yang canggung atau bisa disalahpahami (hewan sedang kawin/berkelahi, wajah orang jelas tanpa konteks, dll.).
   4. Jelaskan di deskripsi PR kenapa foto itu dipilih, plus sumbernya.
7. Gaya bahasa versi ID: hangat, santai, menyapa "kamu", nada tenang, emoji minim. Hindari klaim berlebihan ("terbaik di dunia", "wajib banget"). Panjang ±900–1.500 kata.
8. Wajib ada: `<Lead>`, 3–6 judul `##` dengan `[#id]`, FAQ 3–5 pertanyaan nyata, `related` 2–3 artikel yang ada, dan `cta` yang nyambung ke trip.
9. **Internal link** (penting untuk SEO): di badan artikel, sisipkan secara natural minimal **1 link ke halaman paket** (`/labuan-bajo/` atau `/karimunjawa/`, versi EN `/en/labuan-bajo/` dst.) dan **1–2 link ke artikel lain** yang relevan (`/detail-artikel-xxx.html`). Pakai format Markdown biasa: `[teks](/labuan-bajo/)`. Teks link harus deskriptif ("paket open trip Labuan Bajo"), bukan "klik di sini". Isi `destination` di frontmatter (`labuan-bajo` atau `karimunjawa`).
10. Nomor WA di `cta.link`: Labuan Bajo `62895634157789`, Karimunjawa `6285713541147`. Isi `?text=` dengan pesan sopan yang menyebut judul artikel.

## Sebelum selesai

```bash
npm run cek-artikel
npm run build
```
Dua-duanya harus lolos. Kalau ada error, perbaiki dulu.

Di deskripsi PR (atau file `.artikel-pr.md` di run otomatis) tulis: ringkasan artikel, **penilaian topik** (lihat "Memilih topik" poin 8), kata kunci target, daftar sumber + tanggal dicek, dan **bagian yang perlu dicek pemilik**.
