/* ============================================================
   KONFIGURASI SITUS — EDIT DI SINI SAJA
   Nomor WA, email, sosmed, dan teks yang dipakai di navbar/footer
   semua halaman.
   ============================================================ */

export const SITE_URL = "https://basabasitrip.id";
export const GA_ID = "G-VV6MFPKWE4";

export const BBT = {
  // Dua admin / dua nomor WhatsApp (tanpa tanda + atau spasi, awali 62)
  waBajo: "62895634157789", // Admin Labuan Bajo
  waBajoText: "+62 895-6341-57789",
  waKarimun: "6285713541147", // Admin Karimunjawa
  waKarimunText: "+62 857-1354-1147",
  // Tombol WA mengambang (langsung ke WhatsApp, tanpa Linktree)
  floatLink: "https://wa.me/62895634157789?text=Halo%20kak%2C%20saya%20mau%20tanya%20trip.",
  email: "basabasitrip@gmail.com",
  lokasi: "Semarang, Indonesia",
  social: {
    instagram: "https://www.instagram.com/basabasitrip",
    tiktok: "https://www.tiktok.com/@basabasitrip",
    facebook: "https://www.facebook.com/basabasitrip",
    threads: "https://www.threads.com/@basabasitrip",
  },
  tahun: 2026,
};
/** Angka klaim situs — SATU sumber kebenaran. Nilai persis seperti yang live saat ini; ubah di sini saja. */
export const STATS = {
  travelers: "1.200+",
  trips: "300+",
  rating: "5.0",
  reviews: 61,
  since: 2019,
  islands: 27,
  species: 353,
};

/** Harga paket terbit (dipakai llms.txt; halaman paket menulis harga yang sama di HTML). */
export const PRICES = {
  bajo: [
    { name: "One Day Trip", label: "1,35JT", idr: 1350000 },
    { name: "2D1N", label: "2,75JT", idr: 2750000 },
    { name: "3D2N", label: "2,8JT", idr: 2800000 },
  ],
  karimunjawa: [
    { name: "2D1N", label: "850K", idr: 850000 },
    { name: "3D2N", label: "1.290K", idr: 1290000 },
  ],
};


export type Lang = "id" | "en";

export function labels(lang: Lang) {
  const isEN = lang === "en";
  return {
    home: "Home",
    dest: isEN ? "Destinations" : "Destinasi",
    art: isEN ? "Articles" : "Artikel",
    cuaca: isEN ? "Weather & Waves" : "Cuaca & Gelombang",
    menu: "Menu",
    kontak: isEN ? "Contact" : "Kontak",
    tooltip: isEN ? "Anything we can help with? 👋" : "Ada yang bisa kami bantu? 👋",
    brand: isEN
      ? `Marine travel agency based in Semarang, Indonesia. Open trips to Labuan Bajo & Karimunjawa since ${STATS.since}.`
      : `Agen perjalanan wisata bahari berbasis di Semarang, Indonesia. Open trip Labuan Bajo & Karimunjawa sejak ${STATS.since}.`,
    terms: isEN ? "Terms & Conditions" : "Syarat & Ketentuan",
    privacy: isEN ? "Privacy Policy" : "Kebijakan Privasi",
    openMenu: isEN ? "Open menu" : "Buka menu",
  };
}

export function navLinks(lang: Lang) {
  const P = lang === "en" ? "/en" : "";
  return {
    home: P + "/",
    dest: P + "/#destinasi",
    art: P + "/artikel.html",
    cuaca: lang === "en" ? "/en/weather/" : "/cuaca/",
    bajo: P + "/labuan-bajo/",
    kari: P + "/karimunjawa/",
    terms: P + "/syarat-ketentuan.html",
    privacy: P + "/kebijakan-privasi.html",
  };
}

/** Ubah URL absolut (https://basabasitrip.id/...) jadi path relatif root. */
export function toPath(u: string): string {
  try {
    const x = new URL(u, SITE_URL);
    return x.pathname + x.search + x.hash;
  } catch {
    return u;
  }
}
