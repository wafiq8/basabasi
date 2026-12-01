/* Tampilan halaman detail artikel. Isi artikel datang dari file .mdx;
   hero, daftar isi, FAQ, tombol share, CTA, artikel terkait, dan SEO
   (meta tag + JSON-LD) dibuat otomatis dari frontmatter. */

import { Header, Footer } from "./Shell";
import { renderMdx } from "./mdx";
import { ShareWa, ShareFb, ShareX, ShareTg, ShareTh, ShareCopy } from "./icons";
import { SITE_URL } from "@/lib/site";
import {
  type Article,
  articlePath,
  articleUrl,
  destinationOf,
  formatDate,
  loadArticle,
  readTimeOf,
  tocOf,
  translationOf,
} from "@/lib/articles";

const T = {
  id: {
    home: "/", list: "/artikel.html", listName: "Artikel", toc: "Daftar Isi", tocAria: "Daftar isi",
    faq: "Pertanyaan yang Sering Diajukan", share: "Bagikan artikel ini", shareTo: "Bagikan ke ",
    copy: "Salin link", copied: "Link tersalin!", related: "Artikel Terkait", min: "menit baca",
    updated: "Diperbarui", locale: "id_ID", inLang: "id-ID", sources: "Sumber",
    validNote: "Info di artikel ini berlaku sampai {d}. Harga, jadwal, dan aturan bisa berubah, jadi konfirmasi lagi ke admin kami sebelum berangkat.",
    expiredNote: "Info di artikel ini berlaku sampai {d} dan mungkin sudah tidak berlaku. Cek kabar terbaru atau tanya admin kami.",
  },
  en: {
    home: "/en/", list: "/en/artikel.html", listName: "Articles", toc: "Table of Contents", tocAria: "Table of contents",
    faq: "Frequently Asked Questions", share: "Share this article", shareTo: "Share to ",
    copy: "Copy link", copied: "Link copied!", related: "Related Articles", min: "min read",
    updated: "Updated", locale: "en_US", inLang: "en-US", sources: "Sources",
    validNote: "The information in this article is valid until {d}. Prices, schedules, and rules can change, so please confirm with our team before you go.",
    expiredNote: "The information in this article was valid until {d} and may be outdated. Check our latest news or ask our team.",
  },
};

const abs = (u: string) => (u.startsWith("http") ? u : SITE_URL + u);

function SeoHead({ a, pair }: { a: Article; pair: Article | null }) {
  const url = articleUrl(a);
  const id = a.lang === "id" ? a : pair;
  const en = a.lang === "en" ? a : pair;
  const socialTitle = a.socialTitle ?? a.title;
  const socialDesc = a.socialDescription ?? a.description;
  return (
    <>
      <title>{a.seoTitle ?? `${a.title} | Basa Basi Trip`}</title>
      <meta name="description" content={a.description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />
      {id && <link rel="alternate" hrefLang="id" href={articleUrl(id)} />}
      {en && <link rel="alternate" hrefLang="en" href={articleUrl(en)} />}
      <link rel="alternate" hrefLang="x-default" href={articleUrl(id ?? a)} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={socialDesc} />
      <meta property="og:image" content={abs(a.image)} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Basa Basi Trip" />
      <meta property="og:locale" content={T[a.lang].locale} />
      <meta property="article:published_time" content={a.date} />
      <meta property="article:section" content={a.category} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={socialTitle} />
      <meta name="twitter:description" content={a.twitterDescription ?? socialDesc} />
      <meta name="twitter:image" content={abs(a.image)} />
      <link rel="stylesheet" href="/article.css" precedence="default" />
    </>
  );
}

function jsonLd(a: Article) {
  const url = articleUrl(a);
  const t = T[a.lang];
  const graph: any[] = [
    { "@type": "Organization", "@id": SITE_URL + "/#organization", name: "Basa Basi Trip", url: SITE_URL + "/", logo: SITE_URL + "/images/logo.png" },
    {
      "@type": "BlogPosting",
      headline: a.title,
      description: a.schemaDescription ?? a.description,
      image: abs(a.image),
      datePublished: a.date,
      dateModified: a.updated ?? a.date,
      inLanguage: t.inLang,
      articleSection: a.category,
      author: { "@type": "Organization", name: "Basa Basi Trip", "@id": SITE_URL + "/#organization" },
      publisher: { "@id": SITE_URL + "/#organization" },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + t.home },
        { "@type": "ListItem", position: 2, name: t.listName, item: SITE_URL + t.list },
        { "@type": "ListItem", position: 3, name: a.shortTitle ?? a.title, item: url },
      ],
    },
  ];
  if (a.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function Share({ a }: { a: Article }) {
  const t = T[a.lang];
  const url = encodeURIComponent(articleUrl(a));
  const text = encodeURIComponent(a.socialTitle ?? a.title);
  const plainUrl = articleUrl(a);
  return (
    <div className="share">
      <span className="share-label">{t.share}</span>
      <div className="share-icons">
        <a className="share-icon wa" href={`https://wa.me/?text=${text}%20${url}`} target="_blank" rel="noopener" aria-label={t.shareTo + "WhatsApp"}><ShareWa /></a>
        <a className="share-icon fb" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener" aria-label={t.shareTo + "Facebook"}><ShareFb /></a>
        <a className="share-icon x" href={`https://twitter.com/intent/tweet?text=${text}&url=${url}`} target="_blank" rel="noopener" aria-label={t.shareTo + "X"}><ShareX /></a>
        <a className="share-icon tg" href={`https://t.me/share/url?url=${url}&text=${text}`} target="_blank" rel="noopener" aria-label={t.shareTo + "Telegram"}><ShareTg /></a>
        <a className="share-icon th" href={`https://www.threads.net/intent/post?text=${text}%20${url}`} target="_blank" rel="noopener" aria-label={t.shareTo + "Threads"}><ShareTh /></a>
        <a className="share-icon copy" href="#" data-copy={plainUrl} data-copied={t.copied} aria-label={t.copy}><ShareCopy /></a>
      </div>
    </div>
  );
}

function RelatedCards({ a }: { a: Article }) {
  const items = (a.related ?? [])
    .map((r) => ({ r, target: loadArticle(r.key, a.lang) }))
    .filter((x) => x.target && !x.target.draft);
  if (!items.length) return null;
  return (
    <div className="related">
      <h3>{T[a.lang].related}</h3>
      <div className="related-grid">
        {items.map(({ r, target }) => (
          <a key={r.key} className="rel-card" href={articlePath(target!)}>
            <div className="rel-thumb"><img src={target!.image} alt={r.alt ?? target!.shortTitle ?? target!.title} loading="lazy" /></div>
            <div className="rel-body"><span className="rel-cat">{target!.category}</span><h4>{r.title ?? target!.socialTitle ?? target!.title}</h4></div>
          </a>
        ))}
      </div>
    </div>
  );
}

// JS halaman artikel: progress bar baca, daftar isi aktif, FAQ buka-tutup, salin link.
const ARTICLE_JS = `(function(){
  var prog=document.getElementById('readingProgress');
  var secs=document.querySelectorAll('.article-content h2[id]');
  var links=document.querySelectorAll('.toc a');
  window.addEventListener('scroll',function(){
    var h=document.documentElement; var sc=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;
    if(prog) prog.style.width=sc+'%';
    var cur=''; secs.forEach(function(s){ if(s.getBoundingClientRect().top<140) cur=s.id; });
    links.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href')==='#'+cur); });
  });
  links.forEach(function(a){ a.addEventListener('click',function(e){ var t=document.querySelector(this.getAttribute('href')); if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); } }); });
  document.querySelectorAll('.faq-q').forEach(function(q){ q.addEventListener('click',function(){ var it=this.parentElement,a=this.nextElementSibling,open=it.classList.contains('open'); document.querySelectorAll('.faq-item').forEach(function(i){ i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight=null; }); if(!open){ it.classList.add('open'); a.style.maxHeight=a.scrollHeight+'px'; } }); });
  var vn=document.querySelector('.valid-note');
  if(vn){ vn.classList.toggle('expired', new Date()>new Date(vn.getAttribute('data-until')+'T23:59:59+07:00')); }
  document.querySelectorAll('[data-copy]').forEach(function(b){ b.addEventListener('click',function(e){ e.preventDefault(); if(navigator.clipboard){ navigator.clipboard.writeText(b.getAttribute('data-copy')); b.setAttribute('aria-label',b.getAttribute('data-copied')); } }); });
})();`;

export async function ArticleView({ a }: { a: Article }) {
  const t = T[a.lang];
  const pair = translationOf(a);
  const path = articlePath(a);
  const idHref = a.lang === "id" ? path : pair ? articlePath(pair) : "/artikel.html";
  const enHref = a.lang === "en" ? path : pair ? articlePath(pair) : "/en/artikel.html";
  const toc = tocOf(a);
  const content = await renderMdx(a.body);

  return (
    <>
      <SeoHead a={a} pair={pair} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(a) }} />
      <div className="reading-progress" id="readingProgress"></div>

      <Header lang={a.lang} path={path} idHref={idHref} enHref={enHref} />

      <section className="article-hero">
        <div className="article-hero-bg" style={{ backgroundImage: `url('${a.image}')` }}></div>
        <div className="article-hero-grad"></div>
        {a.imageCredit ? (
          <a className="hero-credit" href={a.imageCredit.url} target="_blank" rel="noopener nofollow">
            {(a.lang === "en" ? "Photo: " : "Foto: ") + a.imageCredit.name + " / " + a.imageCredit.source}
          </a>
        ) : null}
        <div className="article-hero-inner">
          <span className="article-hero-cat">{a.category}</span>
          <h1>{a.title}</h1>
          <div className="article-hero-meta">
            <div className="article-hero-avatar">{a.emoji}</div>
            <span>Basa Basi Trip Team</span><span className="sep"></span>
            <span>{formatDate(a.date, a.lang)}</span><span className="sep"></span>
            {a.updated ? (<><span>{t.updated} {formatDate(a.updated.slice(0, 7), a.lang)}</span><span className="sep"></span></>) : null}
            <span>{readTimeOf(a)} {t.min}</span>
          </div>
        </div>
      </section>

      <nav className="crumb" aria-label="Breadcrumb">
        <a href={t.home}>Home</a> › <a href={t.list}>{t.listName}</a> › <span>{a.shortTitle ?? a.title}</span>
      </nav>

      <div className="article-layout">
        <nav className="toc" id="toc" aria-label={t.tocAria}>
          <div className="toc-label">{t.toc}</div>
          {toc.map((x, i) => (
            <a key={x.id} href={"#" + x.id} className={i === 0 ? "active" : undefined}>{x.label}</a>
          ))}
        </nav>

        <article className="article-content">
          {a.validUntil ? (
            <div
              className={"valid-note" + (new Date() > new Date(a.validUntil + "T23:59:59+07:00") ? " expired" : "")}
              data-until={a.validUntil}
            >
              <span className="vn-valid">{t.validNote.replace("{d}", formatDate(a.validUntil, a.lang))}</span>
              <span className="vn-expired">{t.expiredNote.replace("{d}", formatDate(a.validUntil, a.lang))}</span>
            </div>
          ) : null}
          {content}

          {a.faq?.length ? (
            <div className="faq" id="faq">
              <h2>{t.faq}</h2>
              {a.faq.map((f, i) => (
                <div className="faq-item" key={i}>
                  <button className="faq-q" type="button">{f.q}<span className="pm">+</span></button>
                  <div className="faq-a"><p>{f.a}</p></div>
                </div>
              ))}
            </div>
          ) : null}

          {a.sources?.length ? (
            <div className="sources">
              <h4>{t.sources}</h4>
              <ul>
                {a.sources.map((src) => (
                  <li key={src.url}><a href={src.url} target="_blank" rel="noopener nofollow">{src.name}</a></li>
                ))}
              </ul>
            </div>
          ) : null}

          <Share a={a} />

          <div className="article-cta">
            <div className="article-cta-text">
              <h3>{a.cta.title}</h3>
              <p>{a.cta.text}</p>
            </div>
            <a href={a.cta.link} className="article-cta-btn" target="_blank" rel="noopener">{a.cta.button}</a>
          </div>
          <p className="pkg-link">
            <a href={(a.lang === "en" ? "/en/" : "/") + destinationOf(a) + "/"}>
              {a.lang === "en"
                ? `See our ${destinationOf(a) === "karimunjawa" ? "Karimunjawa" : "Labuan Bajo"} trip packages →`
                : `Lihat detail paket open trip ${destinationOf(a) === "karimunjawa" ? "Karimunjawa" : "Labuan Bajo"} →`}
            </a>
          </p>
        </article>
      </div>

      <RelatedCards a={a} />

      <Footer lang={a.lang} />
      <script dangerouslySetInnerHTML={{ __html: ARTICLE_JS }} />
    </>
  );
}
