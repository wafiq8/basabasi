# basabasitrip.id

Website Basa Basi Trip — Next.js (static export) di GitHub Pages.

- **Tambah artikel:** lihat [PANDUAN-ARTIKEL.md](PANDUAN-ARTIKEL.md)
- **Aturan untuk agent AI:** lihat [CLAUDE.md](CLAUDE.md)
- **Ganti nomor WA / sosmed:** `lib/site.ts`
- **Ubah halaman landing:** `content/pages/{id,en}/*.html`

## Menjalankan di komputer/VPS

```bash
npm install
npm run dev      # preview di http://localhost:3000
npm run build    # hasil akhir di folder out/
```

## Deploy

Otomatis: setiap merge ke `main`, GitHub Actions build lalu terbitkan ke basabasitrip.id (`.github/workflows/deploy.yml`).
Setiap Pull Request dicek dulu (`cek-pr.yml`): artikel valid dan situs bisa di-build.
