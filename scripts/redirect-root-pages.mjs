/* De oude Python-pagina's stonden in de hoofdmap. Nu is die het keuzescherm
   en staan de lessen in /python/, /scratch/ en /javascript/.
   Oude links blijven werken via een korte doorstuurpagina. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://easycodey.com";
const date = new Date().toISOString().slice(0, 10);

function redirectPage(target, title) {
  return `<!DOCTYPE html>
<html lang="nl"><head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title} — EasyCodey</title>
<link rel="canonical" href="${SITE}${target}" />
<meta http-equiv="refresh" content="0; url=${target}" />
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
<style>body{font-family:system-ui,sans-serif;background:#0b0c0e;color:#f6f4ee;display:grid;place-items:center;min-height:100vh;margin:0}a{color:#e3bd6a}</style>
</head><body><p>Deze pagina staat nu op <a href="${target}">${SITE}${target}</a>.</p></body></html>
`;
}

const ideaDir = path.join(root, "idee");
let count = 0;
if (fs.existsSync(ideaDir)) {
  for (const entry of fs.readdirSync(ideaDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const target = `/python/idee/${entry.name}/`;
    fs.writeFileSync(
      path.join(ideaDir, entry.name, "index.html"),
      redirectPage(target, "Project verhuisd"),
      "utf8"
    );
    count++;
  }
}
fs.writeFileSync(
  path.join(root, "projecten", "index.html"),
  redirectPage("/python/projecten/", "Alle projecten"),
  "utf8"
);

const urls = [
  "/",
  "/python/",
  "/scratch/",
  "/javascript/",
  "/python/projecten/",
  "/scratch/projecten/",
  "/javascript/projecten/",
  "/installeren/",
  "/download/",
  "/contact/",
  "/doneren/",
  "/privacy/"
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${SITE}${url}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${url === "/" ? "1.0" : "0.7"}</priority>
  </url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap, "utf8");

const robotsPath = path.join(root, "robots.txt");
const robots = fs.readFileSync(robotsPath, "utf8");
const extra = ["scratch", "python", "javascript"]
  .map((track) => `Sitemap: ${SITE}/${track}/sitemap.xml`)
  .filter((line) => !robots.includes(line));
fs.writeFileSync(robotsPath, robots.trimEnd() + "\n" + extra.join("\n") + "\n", "utf8");

console.log(`${count} oude projectpagina's sturen door naar /python/.`);
console.log("Sitemap en robots.txt bijgewerkt.");
