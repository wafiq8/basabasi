// Dijalankan otomatis setelah `next build` (lihat package.json).
// Merapikan folder out/ supaya URL-nya sama persis dengan situs lama di GitHub Pages.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const OUT = "out";
const p = (...a) => path.join(OUT, ...a);

// 1) Halaman yang URL-nya berakhiran "/" harus jadi folder/index.html
const folderPages = ["labuan-bajo", "karimunjawa", "cuaca", "en/labuan-bajo", "en/karimunjawa", "en/weather", "en"];
for (const r of folderPages) {
  const from = p(r + ".html");
  if (!fs.existsSync(from)) throw new Error("Tidak ketemu: " + from);
  fs.mkdirSync(p(r), { recursive: true });
  fs.renameSync(from, p(r, "index.html"));
}

// 2) Halaman 404 custom (punya kita, bukan bawaan Next.js)
fs.copyFileSync("content/404.html", p("404.html"));
for (const f of fs.readdirSync(OUT)) if (f.startsWith("_not-found")) fs.rmSync(p(f), { recursive: true, force: true });

// 3) Buang file data navigasi Next.js (*.txt, __next.*) — situs ini pakai link biasa,
//    jadi file itu tidak dipakai, dan foldernya bisa bentrok dengan URL lama (mis. /artikel).
const KEEP = new Set(["robots.txt", "llms.txt"]);
function clean(dir) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f === "_next" || f === "images") continue;
      clean(full);
      if (fs.readdirSync(full).length === 0) fs.rmdirSync(full);
    } else if (f.startsWith("__next.") || (f.endsWith(".txt") && !(dir === OUT && KEEP.has(f)))) {
      fs.rmSync(full);
    }
  }
}
clean(OUT);

// 4) Buang JavaScript runtime Next.js/React dari semua HTML.
//    Situs ini statis: menu, FAQ, filter, galeri semuanya pakai script biasa,
//    jadi React tidak perlu jalan di browser. Hasilnya halaman lebih ringan & cepat.
function stripNext(html) {
  return html
    .replace(/<link rel="preload" as="script"[^>]*href="\/_next\/[^"]*"[^>]*\/?>/g, "")
    .replace(/<script src="\/_next\/[^"]*"[^>]*><\/script>/g, "")
    .replace(/<script id="_R_">[^]*?<\/script>/g, "")
    .replace(/<script>\(?self\.__next_f[^]*?<\/script>/g, "")
    .replace(/<div hidden=""><!--\$--><!--\/\$--><\/div>/g, "");
}
function walkHtml(dir) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) { if (f !== "_next") walkHtml(full); }
    else if (f.endsWith(".html")) {
      const out = stripNext(fs.readFileSync(full, "utf8"));
      if (/\/_next\/|__next_f|TURBOPACK/.test(out)) throw new Error("Masih ada sisa script Next.js di " + full);
      fs.writeFileSync(full, out);
    }
  }
}
walkHtml(OUT);
fs.rmSync(p("_next"), { recursive: true, force: true });

// 5) Matikan Jekyll di GitHub Pages (folder _next harus ikut ter-deploy)
fs.writeFileSync(p(".nojekyll"), "");

// 6) Versi aset global berbasis hash isi file.
// GitHub Pages mengirim Cache-Control max-age=600: tanpa ini, pengunjung yang
// membuka halaman sebelum deploy bisa mendapat HTML baru + style.css/cuaca.js
// lama dari cache browser (halaman rusak campuran lama-baru). Hash sha256 isi
// aset ditambahkan sebagai ?v=<hash> di semua referensi HTML hasil export:
// aset berubah -> URL berubah -> browser ambil segar; aset sama -> cache tetap
// dipakai. Langkah ini harus jadi penulis HTML terakhir (setelah langkah 4).
const ASET_GLOBAL = ["/style.css", "/site.js", "/cuaca.js", "/article.css"];
const PANJANG_HASH = 10;
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RE_ATRIBUT = /(?<![\w-])(href|src)(\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
const RE_NILAI = new RegExp(`^(${ASET_GLOBAL.map(escRe).join("|")})(\\?[^#]*)?(#.*)?$`);

function kumpulkanHtml(dir) {
  const hasil = [];
  for (const entri of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, entri.name);
    if (entri.isDirectory()) hasil.push(...kumpulkanHtml(f));
    else if (entri.isFile() && entri.name.toLowerCase().endsWith(".html")) hasil.push(f);
  }
  return hasil;
}

function versiAsetGlobal(outDir) {
  const cacheHash = new Map();
  const hilang = new Map();
  function hashAset(aset) {
    if (cacheHash.has(aset)) return cacheHash.get(aset);
    const file = path.join(outDir, aset.slice(1));
    let hash = null;
    try {
      if (fs.statSync(file).isFile()) {
        hash = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, PANJANG_HASH);
      }
    } catch (e) {
      if (e.code !== "ENOENT" && e.code !== "ENOTDIR") throw e;
    }
    cacheHash.set(aset, hash);
    return hash;
  }
  const rencana = [];
  for (const fileHtml of kumpulkanHtml(outDir)) {
    const asli = fs.readFileSync(fileHtml, "utf8");
    const baru = asli.replace(RE_ATRIBUT, (cocok, attr, eq, dq, sq, uq) => {
      const mentah = dq ?? sq ?? uq;
      const m = RE_NILAI.exec(mentah.trim());
      if (!m) return cocok;
      const aset = m[1];
      const fragmen = m[3] ?? "";
      const hash = hashAset(aset);
      if (!hash) {
        const rel = path.relative(outDir, fileHtml);
        if (!hilang.has(aset)) hilang.set(aset, new Set());
        hilang.get(aset).add(rel);
        return cocok;
      }
      const nilai = `${aset}?v=${hash}${fragmen}`;
      const kutip = dq !== undefined ? '"' : sq !== undefined ? "'" : "";
      return `${attr}${eq}${kutip}${nilai}${kutip}`;
    });
    if (baru !== asli) rencana.push([fileHtml, baru]);
  }
  if (hilang.size > 0) {
    const detail = [...hilang]
      .map(([aset, files]) => `  ${aset} (tidak ada di out/), dirujuk oleh:\n` +
        [...files].map((f) => `    - ${f}`).join("\n"))
      .join("\n");
    throw new Error(`[versi-aset] Aset global yang direferensikan tidak ditemukan:\n${detail}`);
  }
  for (const [fileHtml, isi] of rencana) fs.writeFileSync(fileHtml, isi);
  for (const [aset, hash] of cacheHash) console.log(`[versi-aset] ${aset} -> ?v=${hash}`);
  console.log(`[versi-aset] ${rencana.length} file HTML diperbarui.`);
}
versiAsetGlobal(OUT);

console.log("postbuild: OK");
