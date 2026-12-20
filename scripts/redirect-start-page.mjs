/* De oude keuzepagina /start/?kies=1 is vervangen door het EASYCODEY-keuzescherm
   op de hoofdpagina. Oude links blijven werken via een doorstuurpagina. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = "/";
const file = path.join(root, "start", "index.html");

fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(
  file,
  `<!DOCTYPE html>
<html lang="nl"><head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Kies je route — EASYCODEY</title>
<link rel="canonical" href="https://easycodey.com/" />
<meta http-equiv="refresh" content="0; url=${target}" />
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
<style>body{font-family:system-ui,sans-serif;background:#0b0c0e;color:#f6f4ee;display:grid;place-items:center;min-height:100vh;margin:0}a{color:#e3bd6a}</style>
</head><body><p>EASYCODEY staat nu op <a href="${target}">de startpagina</a>.</p></body></html>
`,
  "utf8"
);
console.log("/start/ stuurt door naar het EASYCODEY-keuzescherm.");
