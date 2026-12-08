/* Navbar, sidebar, tombol WA mengambang, dan footer — dipakai SEMUA halaman.
   Dulu disuntik lewat script.js di browser; sekarang dirender saat build
   (lebih bagus buat SEO karena langsung ada di HTML).
   Perilaku (hamburger, navbar scroll, lacak klik WA) ada di /public/site.js. */

import { BBT, labels, navLinks, type Lang } from "@/lib/site";
import { WaIcon, WaSocialIcon, MailIcon, PinIcon, IgIcon, TtIcon, FbIcon, ThIcon } from "./icons";

export type ExtraNav = { label: string; href: string }[];

/** Ubah atribut lama data-extra-nav="Paket:#paket|Spesial Trip:#spesial-trip" jadi array. */
export function parseExtraNav(raw?: string | null): ExtraNav {
  if (!raw) return [];
  return raw
    .split("|")
    .map((pair) => {
      const i = pair.indexOf(":");
      if (i < 0) return null;
      return { label: pair.slice(0, i).trim(), href: pair.slice(i + 1).trim() };
    })
    .filter((x): x is { label: string; href: string } => !!x && !!x.label && !!x.href);
}

type HeaderProps = {
  lang: Lang;
  /** Path halaman ini, mis. "/artikel.html" (untuk menu aktif). */
  path: string;
  /** Link tombol bahasa ID & EN. */
  idHref: string;
  enHref: string;
  extraNav?: ExtraNav;
};

export function Header({ lang, path, idHref, enHref, extraNav = [] }: HeaderProps) {
  const L = labels(lang);
  const nav = navLinks(lang);
  const isEN = lang === "en";
  const here = path.replace(/index\.html$/, "");
  const act = (href: string) => (href === here ? "active" : "");

  const langBtns = (
    <>
      <a href={idHref} className={"lang-btn" + (isEN ? "" : " active")}>ID</a>
      <a href={enHref} className={"lang-btn" + (isEN ? " active" : "")}>EN</a>
    </>
  );

  return (
    <div id="site-header">
      <a href={BBT.floatLink} className="wa-float" target="_blank" rel="noopener" aria-label="WhatsApp">
        <span className="wa-tooltip">{L.tooltip}</span>
        <div className="wa-btn"><WaIcon /></div>
      </a>
      <nav className="navbar" id="navbar">
        <div className="logo">
          <a href={nav.home}><img src="/images/logo.png" alt="Basa Basi Trip" width={120} height={36} /></a>
        </div>
        <div className="nav-right">
          <ul className="menu">
            <li><a href={nav.home} className={act(nav.home)}>{L.home}</a></li>
            <li><a href={nav.dest}>{L.dest}</a></li>
            {extraNav.map((x) => (
              <li key={x.href}><a href={x.href}>{x.label}</a></li>
            ))}
            <li><a href={nav.art} className={act(nav.art)}>{L.art}</a></li>
          </ul>
          <div className="lang-switch">{langBtns}</div>
        </div>
        <button className="hamburger" id="hamburger" aria-label={L.openMenu} aria-expanded="false" aria-controls="sidebar">
          <span></span><span></span><span></span>
        </button>
      </nav>
      <div className="sidebar-overlay" id="sidebarOverlay"></div>
      <div className="sidebar" id="sidebar">
        <button className="sidebar-close" id="sidebarClose" aria-label="Tutup">✕</button>
        <ul>
          <li><a href={nav.home}>{L.home}</a></li>
          <li><a href={nav.dest}>{L.dest}</a></li>
          {extraNav.map((x) => (
            <li key={x.href}><a href={x.href}>{x.label}</a></li>
          ))}
          <li><a href={nav.art}>{L.art}</a></li>
        </ul>
        <div className="sidebar-lang">{langBtns}</div>
      </div>
    </div>
  );
}

function WaBtn({ label, num, text }: { label: string; num: string; text: string }) {
  return (
    <a className="footer-wa-btn" href={"https://wa.me/" + num} target="_blank" rel="noopener">
      <span className="ic"><WaIcon /></span>
      <span className="txt"><span className="lbl">{label}</span><span className="num">{text}</span></span>
    </a>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const L = labels(lang);
  const nav = navLinks(lang);

  const kontak = (
    <>
      <WaBtn label="Admin Labuan Bajo" num={BBT.waBajo} text={BBT.waBajoText} />
      <WaBtn label="Admin Karimunjawa" num={BBT.waKarimun} text={BBT.waKarimunText} />
      <div className="footer-contact-item"><MailIcon /><a href={"mailto:" + BBT.email}>{BBT.email}</a></div>
      <div className="footer-contact-item"><PinIcon /><span>{BBT.lokasi}</span></div>
    </>
  );
  const menuList = (
    <ul>
      <li><a href={nav.home}>{L.home}</a></li>
      <li><a href={nav.dest}>{L.dest}</a></li>
      <li><a href={nav.art}>{L.art}</a></li>
      <li><a href={nav.cuaca}>{L.cuaca}</a></li>
    </ul>
  );
  const destList = (
    <ul>
      <li><a href={nav.bajo}>Labuan Bajo</a></li>
      <li><a href={nav.kari}>Karimunjawa</a></li>
    </ul>
  );

  return (
    <div id="site-footer">
      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/images/logo.png" alt="Basa Basi Trip" loading="lazy" width={120} height={32} />
            <p>{L.brand}</p>
            <div className="footer-socials">
              <a href={BBT.floatLink} target="_blank" rel="noopener" className="footer-social" aria-label="WhatsApp"><WaSocialIcon /></a>
              <a href={BBT.social.instagram} target="_blank" rel="noopener" className="footer-social" aria-label="Instagram"><IgIcon /></a>
              <a href={BBT.social.tiktok} target="_blank" rel="noopener" className="footer-social" aria-label="TikTok"><TtIcon /></a>
              <a href={BBT.social.facebook} target="_blank" rel="noopener" className="footer-social" aria-label="Facebook"><FbIcon /></a>
              <a href={BBT.social.threads} target="_blank" rel="noopener" className="footer-social" aria-label="Threads"><ThIcon /></a>
            </div>
          </div>
          <div className="footer-col"><h4>{L.menu}</h4>{menuList}</div>
          <div className="footer-col"><h4>{L.dest}</h4>{destList}</div>
          <div className="footer-col"><h4>{L.kontak}</h4>{kontak}</div>
        </div>
        <div className="footer-mobile-cols">
          <div className="footer-mobile-col"><h4>{L.menu}</h4>{menuList}</div>
          <div className="footer-mobile-col"><h4>{L.dest}</h4>{destList}</div>
        </div>
        <div className="footer-mobile-kontak">
          <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#aaa", marginBottom: 14 }}>{L.kontak}</h4>
          {kontak}
        </div>
        <div className="footer-bottom" style={{ paddingBottom: 52 }}>
          <span>© {BBT.tahun} Basa Basi Trip · All Rights Reserved</span>
          <span>
            <a href={nav.terms}>{L.terms}</a> &nbsp;·&nbsp; <a href={nav.privacy}>{L.privacy}</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
