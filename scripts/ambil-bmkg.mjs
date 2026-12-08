// Ambil prakiraan cuaca resmi BMKG (3 hari, per 3 jam) untuk Labuan Bajo & Karimunjawa,
// lalu simpan ringkasannya ke public/data/bmkg-cuaca.json supaya ikut ter-deploy.
// Dijalankan di workflow deploy (tiap push ke main + terjadwal 2x sehari).
//
// Sumber: https://data.bmkg.go.id/prakiraan-cuaca/ — wajib mencantumkan BMKG sebagai sumber.
// Batas akses BMKG: 60 request/menit/IP; skrip ini cuma 2 request per jalan.
//
// Skrip ini TIDAK PERNAH bikin build gagal: kalau BMKG tidak bisa diakses, destinasi
// itu ditulis null dan halaman /cuaca/ mencoba ambil langsung dari browser pengunjung
// (lihat public/cuaca.js), atau blok BMKG disembunyikan.
import fs from "node:fs";
import path from "node:path";

// Kode wilayah tingkat IV (Kepmendagri No. 100.1.1-6117 Tahun 2022).
// Ganti di sini DAN di DESTS_BMKG pada public/cuaca.js kalau mau titik lain.
export const LOKASI = {
  bajo: "53.15.05.1025", // Kel. Labuan Bajo, Kec. Komodo, Kab. Manggarai Barat
  kari: "33.20.10.2001", // Desa Karimunjawa, Kec. Karimunjawa, Kab. Jepara
};

const OUT = path.join("public", "data", "bmkg-cuaca.json");
const API = "https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=";

// Ringkas respons BMKG: buang field yang tidak dipakai (ikon eksternal, dll.).
// Logika yang sama ada di normalizeBmkg() pada public/cuaca.js — jaga tetap sejalan.
export function ringkas(json) {
  const blok = json && json.data && json.data[0];
  if (!blok || !Array.isArray(blok.cuaca)) throw new Error("format data BMKG tidak dikenali");
  const lok = blok.lokasi || json.lokasi || {};
  const slots = [];
  let analysis = null;
  for (const hari of blok.cuaca) {
    for (const s of hari || []) {
      if (!s || !s.utc_datetime || !s.local_datetime) continue;
      if (!analysis && s.analysis_date) analysis = s.analysis_date;
      slots.push({
        utc: s.utc_datetime,
        local: s.local_datetime,
        t: s.t ?? null,
        hu: s.hu ?? null,
        code: s.weather ?? null,
        desc: s.weather_desc || "",
        desc_en: s.weather_desc_en || "",
        ws: s.ws ?? null,
        wd: s.wd || "",
      });
    }
  }
  if (!slots.length) throw new Error("data BMKG kosong");
  return {
    adm4: lok.adm4 || null,
    desa: lok.desa || null,
    kotkab: lok.kotkab || null,
    analysis_date: analysis,
    slots,
  };
}

async function ambil(adm4) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(API + adm4, {
      signal: ctrl.signal,
      headers: { Accept: "application/json", "User-Agent": "basabasitrip.id (cuaca)" },
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return ringkas(await r.json());
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const hasil = { generated: new Date().toISOString(), source: "BMKG", dest: {} };
  for (const [key, adm4] of Object.entries(LOKASI)) {
    try {
      hasil.dest[key] = await ambil(adm4);
      console.log(`[bmkg] ${key} (${adm4}): ${hasil.dest[key].slots.length} slot, analisis ${hasil.dest[key].analysis_date}`);
    } catch (e) {
      hasil.dest[key] = null;
      console.warn(`[bmkg] ${key} (${adm4}) GAGAL: ${e.message} — blok BMKG akan coba ambil langsung dari browser.`);
    }
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(hasil));
  console.log(`[bmkg] ditulis ke ${OUT}`);
}

// Jalan hanya kalau dipanggil langsung (bukan di-import).
if (import.meta.url === `file://${path.resolve(process.argv[1] || "")}`) {
  main().catch((e) => {
    console.warn("[bmkg] error tak terduga, dilewati:", e.message);
  });
}
