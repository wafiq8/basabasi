import type { HeadTag } from "@/lib/legacy";
import type { Lang } from "@/lib/site";
import { GA_ID } from "@/lib/site";
import { Header, Footer, parseExtraNav } from "./Shell";

const ATTR_MAP: Record<string, string> = {
  hreflang: "hrefLang",
  crossorigin: "crossOrigin",
  "http-equiv": "httpEquiv",
};

function toProps(attrs: Record<string, string>) {
  const o: Record<string, string> = {};
  for (const [k, v] of Object.entries(attrs)) o[ATTR_MAP[k] ?? k] = v;
  return o;
}

/** Tag <head> per halaman. React 19 otomatis memindahkan title/meta/link ke <head>. */
export function HeadTags({ tags }: { tags: HeadTag[] }) {
  return (
    <>
      {tags.map((t, i) => {
        if (t.tag === "title") return <title key={i}>{t.text}</title>;
        if (t.tag === "meta") return <meta key={i} {...toProps(t.attrs)} />;
        return <link key={i} {...toProps(t.attrs)} />;
      })}
    </>
  );
}

/** Potongan HTML mentah (dipakai halaman landing lama). display:contents = tidak menambah kotak di layout. */
export function Raw({ html }: { html: string }) {
  if (!html.trim()) return null;
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Kerangka <html> bersama untuk versi ID dan EN. */
export function HtmlShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        <meta name="theme-color" content="#E8652A" />
        <link rel="icon" type="image/png" href="/images/favicon.png?v=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300..700;1,14..32,400..600&family=Outfit:wght@400..800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/style.css" />
        <link rel="manifest" href="/site.webmanifest" />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
          }}
        />
      </head>
      <body>
        {children}
        <script src="/site.js" defer></script>
      </body>
    </html>
  );
}

/** Halaman landing dari content/pages/*.html dengan navbar & footer bersama. */
export function LegacyView({
  lang,
  path,
  page,
  mainOverride,
}: {
  lang: Lang;
  path: string;
  page: import("@/lib/legacy").LegacyPage;
  mainOverride?: string;
}) {
  return (
    <>
      <HeadTags tags={page.head} />
      <Raw html={page.headHtml} />
      <Raw html={page.before} />
      <Header lang={lang} path={path} idHref={page.idHref} enHref={page.enHref} extraNav={parseExtraNav(page.extraNav)} />
      <Raw html={mainOverride ?? page.main} />
      <Footer lang={lang} />
      <Raw html={page.after} />
    </>
  );
}

