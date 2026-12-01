// Cek semua artikel sebelum dikirim: `npm run cek-artikel`
// Memastikan kolom wajib terisi, versi ID & EN lengkap, foto ada, dan artikel terkait valid.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR = "content/articles";
const WAJIB = ["slug", "title", "description", "date", "category", "filter", "image", "emoji", "cta"];
const FILTER = ["kabar", "destinasi", "tips", "itinerary", "budaya"];
const masalah = [];
// Foto dari luar hanya boleh dari sumber berlisensi bebas (atau Cloudinary milik sendiri).
const HOST_BEBAS = ["images.unsplash.com", "images.pexels.com", "upload.wikimedia.org"];
const HOST_SENDIRI = ["res.cloudinary.com"];
const host = (u) => { try { return new URL(u).hostname; } catch { return ""; } };
const slugs = new Map();
const keys = fs.readdirSync(DIR).filter((k) => fs.statSync(path.join(DIR, k)).isDirectory());

for (const key of keys) {
  if (!/^[a-z0-9-]+$/.test(key)) masalah.push(`${key}: nama folder hanya boleh huruf kecil, angka, dan tanda -`);
  for (const lang of ["id", "en"]) {
    const file = path.join(DIR, key, lang + ".mdx");
    if (!fs.existsSync(file)) { masalah.push(`${key}: belum ada ${lang}.mdx (versi ID dan EN wajib ada dua-duanya)`); continue; }
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    const f = `${key}/${lang}.mdx`;
    for (const k of WAJIB) if (!data[k]) masalah.push(`${f}: kolom "${k}" kosong`);
    if (data.slug) {
      const want = lang === "id" ? /^detail-artikel-[a-z0-9-]+$/ : /^detail-artikel-[a-z0-9-]+$/;
      if (!want.test(data.slug)) masalah.push(`${f}: slug harus diawali "detail-artikel-" dan huruf kecil/angka/-`);
      const id = lang + ":" + data.slug;
      if (slugs.has(id)) masalah.push(`${f}: slug "${data.slug}" sudah dipakai ${slugs.get(id)}`);
      slugs.set(id, f);
    }
    if (data.filter && !FILTER.includes(data.filter)) masalah.push(`${f}: filter harus salah satu dari ${FILTER.join(", ")}`);
    if (data.image && data.image.startsWith("/") && !fs.existsSync(path.join("public", data.image))) masalah.push(`${f}: foto ${data.image} tidak ada di public/`);
    for (const r of data.related || []) if (!keys.includes(r.key)) masalah.push(`${f}: artikel terkait "${r.key}" tidak ditemukan`);
    if (data.filter === "kabar" && !data.sources?.length) masalah.push(`${f}: artikel kabar wajib punya daftar sources (link berita/sumber resmi)`);
    if (data.validUntil && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.validUntil instanceof Date ? data.validUntil.toISOString().slice(0, 10) : data.validUntil))) masalah.push(`${f}: validUntil harus format TTTT-BB-HH`);
    if (data.image && /^https?:/.test(data.image)) {
      const h = host(data.image);
      if (HOST_BEBAS.includes(h)) {
        const c = data.imageCredit;
        if (!c || !c.name || !c.source || !c.url || !c.license) masalah.push(`${f}: foto hero dari ${h} wajib ada imageCredit (name, source, url, license)`);
        else if (/\bNC\b|non-?commercial|\bND\b|no-?deriv/i.test(c.license)) masalah.push(`${f}: lisensi foto "${c.license}" tidak boleh dipakai (NC/ND)`);
      } else if (!HOST_SENDIRI.includes(h)) masalah.push(`${f}: foto hero dari ${h} tidak diizinkan. Pakai foto sendiri, Unsplash, Pexels, atau Wikimedia Commons`);
    }
    for (const m of content.matchAll(/<Figure\b[^>]*>/g)) {
      const tag = m[0];
      const src = tag.match(/src="([^"]+)"/)?.[1] || "";
      if (!/^https?:/.test(src)) continue;
      const h = host(src);
      if (HOST_BEBAS.includes(h) && !/credit=/.test(tag)) masalah.push(`${f}: <Figure> dari ${h} wajib ada credit="..." dan creditUrl="..."`);
      if (!HOST_BEBAS.includes(h) && !HOST_SENDIRI.includes(h)) masalah.push(`${f}: <Figure> dari ${h} tidak diizinkan`);
    }
    if (data.cta && !(data.cta.title && data.cta.text && data.cta.button && data.cta.link)) masalah.push(`${f}: cta wajib berisi title, text, button, link`);
    if (data.description && data.description.length > 170) masalah.push(`${f}: description ${data.description.length} karakter (idealnya ≤ 160)`);
    for (const m of content.matchAll(/^## .+$/gm)) if (!/\[#[\w-]+\]\s*$/.test(m[0])) masalah.push(`${f}: judul "${m[0]}" belum punya id, tambahkan [#id] di akhir`);
    for (const m of content.matchAll(/src="(\/[^"]+)"/g)) if (!fs.existsSync(path.join("public", m[1]))) masalah.push(`${f}: foto ${m[1]} tidak ada di public/`);
  }
}

if (masalah.length) {
  console.log(`❌ Ada ${masalah.length} masalah:\n- ` + masalah.join("\n- "));
  process.exit(1);
}
console.log(`✅ ${keys.length} artikel OK`);
