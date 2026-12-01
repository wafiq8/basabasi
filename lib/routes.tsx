import { LegacyView } from "@/components/PageParts";
import { readLegacyPage } from "./legacy";
import type { Lang } from "./site";
import { ArticleView } from "@/components/ArticleView";
import { allArticles, articlePath, articleUrl, formatDate, readTimeOf, type Article } from "./articles";
import { SITE_URL } from "./site";

/** Render halaman landing dari content/pages/{lang}/{name}.html */
export function legacyRoute(lang: Lang, name: string, path: string) {
  const page = readLegacyPage(lang, name);
  return <LegacyView lang={lang} path={path} page={page} />;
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
