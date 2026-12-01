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
  // Tombol WA mengambang (boleh linktree)
  floatLink: "https://linktr.ee/basabasitrip",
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

export type Lang = "id" | "en";

export function labels(lang: Lang) {
  const isEN = lang === "en";
  return {
    home: "Home",
    dest: isEN ? "Destinations" : "Destinasi",
    art: isEN ? "Articles" : "Artikel",
    menu: "Menu",
    kontak: isEN ? "Contact" : "Kontak",
    tooltip: isEN ? "Anything we can help with? 👋" : "Ada yang bisa kami bantu? 👋",
    brand: isEN
      ? "Marine travel agency based in Semarang, Indonesia. Open trips to Labuan Bajo & Karimunjawa since 2019."
      : "Agen perjalanan wisata bahari berbasis di Semarang, Indonesia. Open trip Labuan Bajo & Karimunjawa sejak 2019.",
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
