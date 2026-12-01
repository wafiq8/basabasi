import { LegacyView } from "@/components/PageParts";
import { readLegacyPage } from "./legacy";
import type { Lang } from "./site";
import { ArticleView } from "@/components/ArticleView";
import { allArticles, articlePath, articleUrl, destinationOf, formatDate, readTimeOf, type Article } from "./articles";
import { SITE_URL } from "./site";

/** Render halaman landing dari content/pages/{lang}/{name}.html */
export function legacyRoute(lang: Lang, name: string, path: string) {
  const page = readLegacyPage(lang, name);
  // Halaman paket Labuan Bajo & Karimunjawa: tambah blok artikel terbaru di bawahnya (internal link untuk SEO)
  if (name === "labuan-bajo" || name === "karimunjawa") {
    // Disisipkan tepat sebelum section CTA penutup, supaya CTA tetap jadi penutup halaman.
    const block = destinationArticlesHtml(lang, name);
    const i = page.main.lastIndexOf('<section class="cta-section"');
    const main = i >= 0 ? page.main.slice(0, i) + block + "\n" + page.main.slice(i) : page.main + block;
    return <LegacyView lang={lang} path={path} page={page} mainOverride={main} />;
  }
  // Home: bagian "Artikel Terbaru" diisi otomatis 3 artikel terbaru
  if (name === "home") {
    const main = page.main.replace(
      /(<div class="artikel-grid">)[^]*?(<\/div>\s*<div class="artikel-more">)/,
      (_m, open, close) => open + homeArticleCards(lang) + "\n  " + close
    );
    if (main === page.main) throw new Error("Tidak menemukan .artikel-grid di home.html");
    return <LegacyView lang={lang} path={path} page={page} mainOverride={main} />;
  }
  return <LegacyView lang={lang} path={path} page={page} />;
}

/** Kartu "Artikel Terbaru" di Home (markup sama dengan versi lama). */
function homeArticleCards(lang: Lang) {
  const arrow =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  return allArticles(lang)
    .slice(0, 3)
    .map(
      (a) => `
    <div class="artikel-card">
      <div class="artikel-card-img"><img src="${esc(a.image)}" alt="${esc(a.card?.alt ?? a.shortTitle ?? a.title)}" loading="lazy" width="400" height="200"></div>
      <div class="artikel-card-body">
        <div class="artikel-card-date">${formatDate(a.date, lang)}</div>
        <h3>${esc(a.card?.title ?? a.title)}</h3>
        <p>${esc(a.card?.excerpt ?? a.description)}</p>
        <a href="${articlePath(a)}" class="artikel-card-link">${lang === "en" ? "Read More" : "Baca Selengkapnya"}
          ${arrow}
        </a>
      </div>
    </div>`
    )
    .join("");
}

/** Blok "Baca juga" berisi 3 artikel terbaru untuk destinasi ini. */
function destinationArticlesHtml(lang: Lang, dest: "labuan-bajo" | "karimunjawa") {
  const list = allArticles(lang).filter((a) => destinationOf(a) === dest).slice(0, 3);
  if (!list.length) return "";
  const place = dest === "karimunjawa" ? "Karimunjawa" : "Labuan Bajo";
  const en = lang === "en";
  const cards = list
    .map(
      (a) => `
      <a class="lp-art-card" href="${articlePath(a)}">
        <div class="lp-art-img"><img src="${esc(a.image)}" alt="${esc(a.card?.alt ?? a.shortTitle ?? a.title)}" loading="lazy"></div>
        <div class="lp-art-body"><span class="lp-art-cat">${esc(a.category)}</span><h3>${esc(a.card?.title ?? a.title)}</h3></div>
      </a>`
    )
    .join("");
  return `
<section class="lp-articles">
  <style>
    .lp-articles{max-width:1100px;margin:0 auto;padding:70px 5% 30px}
    .lp-articles-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:26px}
    .lp-articles-head a{color:var(--orange);font-weight:600;font-size:14px}
    .lp-art-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
    .lp-art-card{display:block;background:#fff;border:1px solid #eee;border-radius:14px;overflow:hidden;transition:transform .2s,box-shadow .2s}
    .lp-art-card:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(0,0,0,.08)}
    .lp-art-img{height:170px;overflow:hidden}
    .lp-art-img img{width:100%;height:100%;object-fit:cover}
    .lp-art-body{padding:16px 18px 20px}
    .lp-art-cat{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--orange)}
    .lp-art-body h3{font-family:var(--display);font-size:16px;line-height:1.4;color:var(--dark);margin-top:6px}
    @media(max-width:800px){.lp-art-grid{grid-template-columns:1fr}}
  </style>
  <div class="lp-articles-head">
    <div><div class="section-eyebrow">${en ? "Travel guide" : "Panduan"}</div><h2 class="section-title">${en ? `Read before your ${place} trip` : `Baca dulu sebelum ke ${place}`}</h2></div>
    <a href="${en ? "/en/artikel.html" : "/artikel.html"}">${en ? "All articles →" : "Semua artikel →"}</a>
  </div>
  <div class="lp-art-grid">${cards}
  </div>
</section>`;
}


/** Halaman satu artikel. */
export async function articleRoute(lang: Lang, slug: string) {
  const a = allArticles(lang).find((x) => x.slug === slug);
  if (!a) throw new Error("Artikel tidak ditemukan: " + slug);
  return <ArticleView a={a} />;
}

export function articleParams(lang: Lang) {
  return allArticles(lang).map((a) => ({ slug: a.slug }));
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Kartu di halaman daftar artikel. Kartu ke-1 = besar (featured), kartu ke-4 = lebar (wide). */
function cardHtml(a: Article, i: number) {
  const min = a.lang === "en" ? "min read" : "menit baca";
  const layout = i === 0 ? " featured" : i === 3 ? " wide" : "";
  const excerpt = layout && a.card?.excerpt ? `<p class="card-excerpt">${esc(a.card.excerpt)}</p>` : "";
  return `
    <a class="article-card${layout}" href="${articlePath(a)}" data-cat="${esc(a.filter)}">
      <div class="card-img"><img src="${esc(a.image)}" alt="${esc(a.card?.alt ?? a.shortTitle ?? a.title)}" loading="lazy"></div>
      <span class="card-category">${esc(a.card?.category ?? a.category)}</span>
      <div class="card-ov"></div>
      <div class="card-body"><div class="card-meta"><span>${formatDate(a.date, a.lang)}</span><span class="dot"></span><span>${readTimeOf(a)} ${min}</span></div><h3 class="card-title">${esc(a.card?.title ?? a.title)}</h3>${excerpt}</div>
    </a>`;
}

/** Halaman daftar artikel: kerangka dari content/pages/{lang}/artikel.html, kartu dibuat otomatis. */
export function articleListRoute(lang: Lang) {
  const page = readLegacyPage(lang, "artikel");
  const cards = allArticles(lang).map(cardHtml).join("") + "\n  ";
  // JSON-LD ItemList (daftar artikel untuk Google) juga dibuat ulang otomatis
  const headHtml = page.headHtml.replace(/(<script type="application\/ld\+json">)([^]*?)(<\/script>)/, (all, open, json, close) => {
    const data = JSON.parse(json);
    const list = (data["@graph"] || []).find((n: any) => n["@type"] === "ItemList");
    if (!list) return all;
    list.itemListElement = allArticles(lang).map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: articleUrl(a),
      item: {
        "@type": "BlogPosting",
        headline: a.card?.title ?? a.title,
        description: a.description,
        image: a.image.startsWith("http") ? a.image : SITE_URL + a.image,
        url: articleUrl(a),
        author: { "@type": "Organization", name: "Basa Basi Trip" },
        publisher: { "@id": SITE_URL + "/#organization" },
      },
    }));
    return open + JSON.stringify(data, null, 2) + close;
  });
  const main = page.main.replace(/(<div class="articles-grid">)[^]*?(<\/div>\s*<\/section>)/, `$1${cards}$2`);
  if (main === page.main) throw new Error("Tidak menemukan .articles-grid di artikel.html");
  return <LegacyView lang={lang} path={lang === "en" ? "/en/artikel.html" : "/artikel.html"} page={{ ...page, headHtml }} mainOverride={main} />;
}
