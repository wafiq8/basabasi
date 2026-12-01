// Dijalankan otomatis setelah `next build` (lihat package.json).
// Merapikan folder out/ supaya URL-nya sama persis dengan situs lama di GitHub Pages.
import fs from "node:fs";
import path from "node:path";

const OUT = "out";
const p = (...a) => path.join(OUT, ...a);

// 1) Halaman yang URL-nya berakhiran "/" harus jadi folder/index.html
const folderPages = ["labuan-bajo", "karimunjawa", "en/labuan-bajo", "en/karimunjawa", "en"];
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

// 4) Matikan Jekyll di GitHub Pages (folder _next harus ikut ter-deploy)
fs.writeFileSync(p(".nojekyll"), "");

console.log("postbuild: OK");
