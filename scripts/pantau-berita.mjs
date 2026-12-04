// Pemantau berita: ambil berita terbaru soal Labuan Bajo & Karimunjawa dari Google News,
// buang yang sudah pernah dilaporkan, lalu simpan kandidatnya ke .berita.json
// untuk dinilai Claude. Dipakai oleh .github/workflows/pantau-berita.yml.
//
// Butuh env: GITHUB_REPOSITORY, GH_TOKEN. Output (GITHUB_OUTPUT): jumlah=<n>, skip=true|false

import fs from "node:fs";

// Kata kunci yang dipantau. Tambah/kurangi di sini.
const QUERIES = [
  "Labuan Bajo",
  "Taman Nasional Komodo",
  "Pulau Komodo",
  "Pulau Padar",
  "Karimunjawa",
  "kapal Jepara Karimunjawa",
];
const HARI = 3; // ambil berita maksimal 3 hari terakhir
const MAKS = 15; // maksimal kandidat per hari

const repo = process.env.GITHUB_REPOSITORY;
const token = process.env.GH_TOKEN;
const out = (k, v) => process.env.GITHUB_OUTPUT && fs.appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${v}\n`);

async function gh(path) {
  const r = await fetch(`https://api.github.com/repos/${repo}${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
  });
  if (!r.ok) throw new Error(`GitHub API ${path}: ${r.status}`);
  return r.json();
}

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
const tag = (xml, t) => decode((xml.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || "");
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// 1) Issue ringkasan berita yang sudah ada (untuk cek hari ini & buang berita lama)
const issues = await gh(`/issues?labels=berita&state=all&per_page=40`);
const todayWIB = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const sudahHariIni = issues.some((i) => new Date(new Date(i.created_at).getTime() + 7 * 3600e3).toISOString().slice(0, 10) === todayWIB);
if (sudahHariIni && process.env.GITHUB_EVENT_NAME === "schedule") {
  console.log("Ringkasan berita hari ini sudah ada. Lewati.");
  out("skip", "true");
  out("jumlah", "0");
  process.exit(0);
}
const sudahDilaporkan = issues.map((i) => i.body || "").join("\n");

// 2) Ambil RSS Google News
const kandidat = new Map();
for (const q of QUERIES) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(`"${q}" when:${HARI}d`)}&hl=id&gl=ID&ceid=ID:id`;
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (pantau-berita basabasitrip.id)" } });
  if (!r.ok) {
    console.log(`Gagal ambil "${q}": ${r.status}`);
    continue;
  }
  const xml = await r.text();
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const it = m[1];
    const sumber = tag(it, "source");
    let judul = tag(it, "title");
    if (sumber && judul.endsWith(` - ${sumber}`)) judul = judul.slice(0, -(sumber.length + 3));
    const link = tag(it, "link");
    const tanggal = new Date(tag(it, "pubDate"));
    const key = norm(judul);
    if (!judul || kandidat.has(key)) continue;
    if (sudahDilaporkan.includes(link) || norm(sudahDilaporkan).includes(key)) continue;
    kandidat.set(key, { judul, sumber, link, tanggal: tanggal.toISOString(), kataKunci: q });
  }
}

const list = [...kandidat.values()].sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1)).slice(0, MAKS);
fs.writeFileSync(".berita.json", JSON.stringify(list, null, 2));
console.log(`${list.length} berita baru:`);
for (const b of list) console.log(`- [${b.sumber}] ${b.judul}`);
out("skip", "false");
out("jumlah", String(list.length));
