/* sitemap.xml dibuat otomatis: halaman utama + semua artikel (ID & EN).
   Artikel baru otomatis masuk, tidak perlu edit file ini. */

import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { allArticles, articleUrl } from "@/lib/articles";

export const dynamic = "force-static";

// Tanggal terakhir halaman landing diubah. Ganti kalau isi halaman landing berubah.
const PAGES_UPDATED = "2026-12-04";

const PAGES: [string, string][] = [
  ["/", "/en/"],
  ["/labuan-bajo/", "/en/labuan-bajo/"],
  ["/karimunjawa/", "/en/karimunjawa/"],
  ["/artikel.html", "/en/artikel.html"],
  ["/cuaca/", "/en/weather/"],
];
const LEGAL: [string, string][] = [
  ["/syarat-ketentuan.html", "/en/syarat-ketentuan.html"],
  ["/kebijakan-privasi.html", "/en/kebijakan-privasi.html"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  const pair = (id: string, en: string, lastModified: string) => {
    const languages = { id: id, en: en };
    out.push({ url: id, lastModified, alternates: { languages } });
    out.push({ url: en, lastModified, alternates: { languages } });
  };

  for (const [id, en] of PAGES) pair(SITE_URL + id, SITE_URL + en, PAGES_UPDATED);

  const en = new Map(allArticles("en").map((a) => [a.key, a]));
  for (const a of allArticles("id")) {
    const b = en.get(a.key);
    const last = a.updated && a.updated.length === 10 ? a.updated : a.date;
    if (b) pair(articleUrl(a), articleUrl(b), last);
    else out.push({ url: articleUrl(a), lastModified: last });
  }

  for (const [id, en] of LEGAL) pair(SITE_URL + id, SITE_URL + en, PAGES_UPDATED);
  return out;
}
