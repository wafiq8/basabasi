// llms.txt untuk AI search: harga + angka + tautan, dari konstanta bersama (lib/site.ts).
// Route handler statis — di-export jadi /llms.txt oleh `next build` (output: export).
import { BBT, PRICES, SITE_URL, STATS } from "@/lib/site";
import { allArticles, articleUrl } from "@/lib/articles";

export const dynamic = "force-static";

export function GET(): Response {
  const wa = (n: string) => `https://wa.me/${n}`;
  const lines: string[] = [
    "# Basa Basi Trip",
    "",
    "> Open trip boat tours to Labuan Bajo (Komodo National Park) and Karimunjawa, Indonesia. Booking via WhatsApp. Site available in Indonesian and English.",
    "",
    `More than ${STATS.travelers} travelers joined, ${STATS.trips} trips departed, Google rating ${STATS.rating}/5.0 (${STATS.reviews} reviews), running since ${STATS.since}.`,
    "",
    "## Trips — Labuan Bajo",
    ...PRICES.bajo.map((p) => `- ${p.name}: IDR ${p.idr.toLocaleString("en-US")} (${p.label}) — ${SITE_URL}/labuan-bajo/`),
    "",
    "## Trips — Karimunjawa",
    ...PRICES.karimunjawa.map((p) => `- ${p.name}: IDR ${p.idr.toLocaleString("en-US")} (${p.label}) — ${SITE_URL}/karimunjawa/`),
    "",
    "## Booking (WhatsApp)",
    `- Labuan Bajo: ${wa(BBT.waBajo)}`,
    `- Karimunjawa: ${wa(BBT.waKarimun)}`,
    "",
    "## Articles",
    ...allArticles("id").map((a) => `- [${a.title}](${articleUrl(a)})`),
    "",
    "## English",
    `- [Home](${SITE_URL}/en/)`,
    `- [Labuan Bajo Open Trip](${SITE_URL}/en/labuan-bajo/)`,
    `- [Karimunjawa Open Trip](${SITE_URL}/en/karimunjawa/)`,
    `- [Travel articles](${SITE_URL}/en/artikel.html)`,
  ];
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
