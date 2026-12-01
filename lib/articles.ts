/* Memuat artikel dari content/articles/<nama-artikel>/{id,en}.mdx
   Satu folder = satu artikel, berisi versi Indonesia (id.mdx) dan Inggris (en.mdx). */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Lang } from "./site";
import { SITE_URL, BBT } from "./site";

export type Faq = { q: string; a: string };
export type Related = { key: string; title?: string; alt?: string };

export type ArticleMeta = {
  /** Nama folder artikel (sama untuk ID & EN). */
  key: string;
  lang: Lang;
  /** Nama file URL tanpa .html, mis. "detail-artikel-padar-island-id". */
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  /** Kategori untuk tombol filter di halaman daftar artikel. */
  filter: string;
  image: string;
  emoji: string;
  seoTitle?: string;
  socialTitle?: string;
  socialDescription?: string;
  twitterDescription?: string;
  schemaDescription?: string;
  shortTitle?: string;
  updated?: string;
  readTime?: number;
  card?: { title?: string; excerpt?: string; alt?: string; category?: string };
  toc?: { id: string; label: string }[];
  faq?: Faq[];
  related?: Related[];
  cta: { title: string; text: string; button: string; link: string };
  draft?: boolean;
  /** Untuk info yang bisa kedaluwarsa (promo, harga, aturan): tanggal terakhir info berlaku. */
  validUntil?: string;
  /** Sumber fakta (wajib untuk artikel kabar): [{ name, url }] */
  sources?: { name: string; url: string }[];
  /** Kredit foto hero kalau fotonya dari Unsplash/Pexels/Wikimedia. */
  imageCredit?: Credit;
  /** Destinasi utama artikel (untuk link ke halaman paket). Kosong = ditebak dari nomor WA di cta. */
  destination?: "labuan-bajo" | "karimunjawa";
};

export type Credit = { name: string; source: string; url: string; license: string };

export type Article = ArticleMeta & { body: string };

const DIR = path.join(process.cwd(), "content", "articles");

function toDateString(v: unknown): string | undefined {
  if (!v) return undefined;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v);
}

export function loadArticle(key: string, lang: Lang): Article | null {
  const file = path.join(DIR, key, lang + ".mdx");
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const a = {
    ...data,
    key,
    lang,
    date: toDateString(data.date),
    updated: toDateString(data.updated),
    validUntil: toDateString(data.validUntil),
    body: content,
  } as Article;
  const required = ["slug", "title", "description", "date", "category", "filter", "image", "emoji", "cta"] as const;
  for (const k of required) if (!a[k]) throw new Error(`Artikel ${key}/${lang}.mdx: kolom "${k}" wajib diisi`);
  return a;
}

/** Semua artikel satu bahasa, terbaru di atas. Artikel draft: true tidak ditampilkan. */
export function allArticles(lang: Lang): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((k) => fs.statSync(path.join(DIR, k)).isDirectory())
    .map((k) => loadArticle(k, lang))
    .filter((a): a is Article => !!a && !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** Destinasi artikel: dari kolom destination, atau dari nomor WA admin di cta. */
export function destinationOf(a: ArticleMeta): "labuan-bajo" | "karimunjawa" {
  if (a.destination) return a.destination;
  return a.cta?.link?.includes(BBT.waKarimun) ? "karimunjawa" : "labuan-bajo";
}

export function articlePath(a: { lang: Lang; slug: string }) {
  return (a.lang === "en" ? "/en/" : "/") + a.slug + ".html";
}

export function articleUrl(a: { lang: Lang; slug: string }) {
  return SITE_URL + articlePath(a);
}

/** Pasangan bahasa lain dari artikel yang sama (kalau ada). */
export function translationOf(a: Article): Article | null {
  return loadArticle(a.key, a.lang === "id" ? "en" : "id");
}

/** Estimasi waktu baca (menit) kalau readTime tidak diisi. */
export function readTimeOf(a: Article): number {
  if (a.readTime) return a.readTime;
  const words = a.body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Daftar isi otomatis dari judul "## Judul [#id]" kalau toc tidak diisi. */
export function tocOf(a: Article): { id: string; label: string }[] {
  if (a.toc?.length) return a.toc;
  const items: { id: string; label: string }[] = [];
  for (const m of a.body.matchAll(/^## (.+?) \[#([\w-]+)\]\s*$/gm)) items.push({ id: m[2], label: m[1].replace(/[*_`]/g, "") });
  if (a.faq?.length) items.push({ id: "faq", label: "FAQ" });
  return items;
}

const BULAN_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const MONTH_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2025-06-12" -> "12 Juni 2025" / "June 12, 2025". "2026-06" -> "Juni 2026". */
export function formatDate(d: string, lang: Lang): string {
  const [y, m, day] = d.split("-").map((x) => parseInt(x, 10));
  const month = (lang === "en" ? MONTH_EN : BULAN_ID)[m - 1];
  if (!day) return `${month} ${y}`;
  return lang === "en" ? `${month} ${day}, ${y}` : `${day} ${month} ${y}`;
}
