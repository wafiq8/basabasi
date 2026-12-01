/* Komponen yang bisa dipakai di dalam file artikel (.mdx).
   Contoh pemakaian lengkap ada di PANDUAN-ARTIKEL.md. */

import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { BulbIcon, CheckIcon } from "./icons";

type C = { children?: React.ReactNode };

/** Paragraf pembuka besar di awal artikel. */
export const Lead = ({ children }: C) => <p className="lead">{children}</p>;

/** Kutipan testimoni. */
export const Quote = ({ children, cite }: C & { cite?: string }) => (
  <div className="pullquote"><p>{children}</p>{cite ? <cite>{cite}</cite> : null}</div>
);

/** Foto dengan keterangan. */
export const Figure = ({
  src, alt, caption, credit, creditUrl,
}: { src: string; alt: string; caption?: string; credit?: string; creditUrl?: string }) => (
  <figure className="article-figure">
    <img src={src} alt={alt} loading="lazy" />
    {caption || credit ? (
      <figcaption>
        {caption}
        {credit ? (
          <span className="photo-credit">
            {caption ? " · " : ""}{creditUrl ? <a href={creditUrl} target="_blank" rel="noopener nofollow">{credit}</a> : credit}
          </span>
        ) : null}
      </figcaption>
    ) : null}
  </figure>
);

/** Kotak tips berikon lampu. */
export const Callout = ({ title, children }: C & { title: string }) => (
  <div className="callout">
    <div className="ic"><BulbIcon /></div>
    <div><h4>{title}</h4><p>{children}</p></div>
  </div>
);

/** Kotak "Poin Penting" berisi pasangan label–isi (<Key>). */
export const KeyBox = ({ title, children }: C & { title: string }) => (
  <div className="keybox">
    <h4><CheckIcon />{title}</h4>
    <dl>{children}</dl>
  </div>
);
export const Key = ({ label, children }: C & { label: string }) => (
  <><dt>{label}</dt><dd>{children}</dd></>
);

/** Jadwal per jam (dipakai artikel itinerary). */
export const Schedule = ({ children }: C) => <ul className="schedule">{children}</ul>;
export const Step = ({ time, children }: C & { time: string }) => (
  <li><span className="time">{time}</span><span className="act">{children}</span></li>
);

/** Dua kotak hijau/merah: boleh vs jangan. */
export const DosDonts = ({ children }: C) => <div className="dosdonts">{children}</div>;
export const Do = ({ title, children }: C & { title: string }) => (
  <div className="dd-box dd-do"><h4>{title}</h4>{children}</div>
);
export const Dont = ({ title, children }: C & { title: string }) => (
  <div className="dd-box dd-dont"><h4>{title}</h4>{children}</div>
);

/** Kartu-kartu checklist (packing list). */
export const PackList = ({ children }: C) => <div className="packlist">{children}</div>;
export const PackCard = ({ title, children }: C & { title: string }) => (
  <div className="pack-card"><h4>{title}</h4>{children}</div>
);

/** Link di badan artikel: link internal (/...) buka di tab yang sama, link luar di tab baru. */
export const A = ({ href = "", children }: C & { href?: string }) =>
  href.startsWith("/") || href.startsWith("#") ? (
    <a className="inline" href={href}>{children}</a>
  ) : (
    <a className="inline" href={href} target="_blank" rel="noopener">{children}</a>
  );

const components = { a: A, Lead, Quote, Figure, Callout, KeyBox, Key, Schedule, Step, DosDonts, Do, Dont, PackList, PackCard };

/* ---------- plugin kecil ---------- */

// "## Judul [#id]" -> <h2 id="id">Judul</h2>
function remarkHeadingIds() {
  return (tree: any) => {
    const walk = (node: any) => {
      if (node.type === "heading") {
        const last = node.children?.[node.children.length - 1];
        if (last?.type === "text") {
          const m = last.value.match(/\s*\[#([\w-]+)\]\s*$/);
          if (m) {
            last.value = last.value.slice(0, m.index);
            node.data = { ...(node.data || {}), hProperties: { id: m[1] } };
          }
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

// Daftar berpoin di badan artikel otomatis bergaya centang oranye (class "styled").
// Daftar di dalam komponen (PackCard, Do, Dont) tetap polos.
function rehypeStyledLists() {
  return (tree: any) => {
    for (const node of tree.children || []) {
      if (node.type === "element" && node.tagName === "ul") {
        node.properties = { ...(node.properties || {}), className: ["styled"] };
      }
    }
  };
}

export async function renderMdx(source: string) {
  const { default: Content } = await evaluate(source, {
    ...(runtime as any),
    remarkPlugins: [remarkGfm, remarkHeadingIds],
    rehypePlugins: [rehypeStyledLists],
  });
  return <Content components={components} />;
}
