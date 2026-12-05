/* Membaca halaman HTML di content/pages/{id,en}/*.html.
   Halaman landing (Home, Labuan Bajo, Karimunjawa, legal, daftar artikel)
   tetap ditulis sebagai HTML biasa supaya tampilannya persis sama dengan
   versi lama. Next.js mengambil:
     - <head>: title, meta, link canonical/hreflang, JSON-LD, <style>
     - <body>: isi halaman, lalu menyisipkan navbar & footer bersama.
   Font, style.css, favicon, manifest, dan GA4 diatur di layout, bukan di sini. */

import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import { STATS, type Lang } from "./site";
import { toPath } from "./site";

export type HeadTag =
  | { tag: "title"; text: string }
  | { tag: "meta"; attrs: Record<string, string> }
  | { tag: "link"; attrs: Record<string, string> };

export type LegacyPage = {
  head: HeadTag[];
  /** <style> & JSON-LD dari <head>, dirender di awal <body>. */
  headHtml: string;
  /** Isi body sebelum navbar (jarang dipakai). */
  before: string;
  /** Isi utama halaman (antara navbar dan footer). */
  main: string;
  /** Setelah footer: biasanya <script> khusus halaman. */
  after: string;
  extraNav: string | null;
  idHref: string;
  enHref: string;
};

const DIR = path.join(process.cwd(), "content", "pages");

// Tag <head> yang sudah diurus layout -> dilewati.
const SKIP_LINK_REL = new Set(["stylesheet", "preconnect", "icon", "manifest"]);
const SKIP_META_NAME = new Set(["viewport", "theme-color"]);

const STAT_TOKENS: [string, (lang: Lang) => string][] = [
  ["{{STATS_TRAVELERS}}", (lang) => (lang === "en" ? "1,200+" : STATS.travelers)],
  ["{{STATS_TRIPS}}", () => STATS.trips],
  ["{{STATS_RATING}}", () => STATS.rating],
  ["{{STATS_REVIEWS}}", () => String(STATS.reviews)],
  ["{{STATS_MAPS_URL}}", () => STATS.mapsUrl],
  ["{{STATS_SINCE}}", () => String(STATS.since)],
  ["{{STATS_ISLANDS}}", () => String(STATS.islands)],
  ["{{STATS_SPECIES}}", () => String(STATS.species)],
];

function applyStatsTokens(html: string, lang: Lang): string {
  let out = html;
  for (const [token, value] of STAT_TOKENS) out = out.split(token).join(value(lang));
  return out;
}

export function readLegacyPage(lang: Lang, name: string): LegacyPage {
  const file = path.join(DIR, lang, name + ".html");
  const html = fs.readFileSync(file, "utf8");
  return parseLegacyHtml(applyStatsTokens(html, lang));
}

export function parseLegacyHtml(html: string): LegacyPage {
  const $ = cheerio.load(html, { decodeEntities: false } as any);

  const head: HeadTag[] = [];
  let headHtml = "";
  $("head")
    .children()
    .each((_, el) => {
      const $el = $(el);
      const name = (el as any).tagName?.toLowerCase();
      if (name === "title") head.push({ tag: "title", text: $el.text() });
      else if (name === "meta") {
        const a = { ...(el as any).attribs };
        if (a.charset || SKIP_META_NAME.has(a.name)) return;
        head.push({ tag: "meta", attrs: a });
      } else if (name === "link") {
        const a = { ...(el as any).attribs };
        if (SKIP_LINK_REL.has(a.rel)) return;
        head.push({ tag: "link", attrs: a });
      } else if (name === "style") {
        headHtml += $.html(el) + "\n";
      } else if (name === "script") {
        // JSON-LD dipertahankan; script GA4 dilewati (sudah di layout).
        if ($el.attr("type") === "application/ld+json") headHtml += $.html(el) + "\n";
      }
    });

  // Link tombol bahasa diambil dari hreflang (sama seperti script.js lama).
  const alt = (l: string) => head.find((t) => t.tag === "link" && t.attrs.rel === "alternate" && t.attrs.hreflang === l) as any;
  const idHref = alt("id") ? toPath(alt("id").attrs.href) : "/";
  const enHref = alt("en") ? toPath(alt("en").attrs.href) : "/en/";

  const bodyHtml = $("body").html() || "";
  const extraNav = $("#site-header").attr("data-extra-nav") || null;

  // Potong body di placeholder navbar & footer.
  const hRe = /<div id="site-header"[^>]*><\/div>/;
  const fRe = /<div id="site-footer"[^>]*><\/div>/;
  const hm = bodyHtml.match(hRe);
  const fm = bodyHtml.match(fRe);
  if (!hm || !fm) throw new Error("Halaman tidak punya placeholder #site-header / #site-footer");
  const hEnd = (hm.index ?? 0) + hm[0].length;
  const fStart = fm.index ?? 0;

  const strip = (s: string) =>
    s
      // script.js lama sudah diganti /site.js di layout
      .replace(/<script src="\/script\.js"[^>]*><\/script>/g, "")
      .replace(/<!--[^]*?-->/g, (c) => (/(PONDASI BERSAMA|disuntik)/.test(c) ? "" : c));

  return {
    head,
    headHtml,
    before: strip(bodyHtml.slice(0, hm.index)),
    main: strip(bodyHtml.slice(hEnd, fStart)),
    after: strip(bodyHtml.slice(fStart + fm[0].length)),
    extraNav,
    idHref,
    enHref,
  };
}
