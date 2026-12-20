/* Laatste merk- en structuurpolijsting:
   - alle drie de lessen-sites krijgen dezelfde titelstijl en route-switcher
   - ook de gedeelde rootbestanden gebruiken EASYCODEY */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const labels = { scratch: "Scratch", python: "Python", javascript: "JavaScript" };

function edit(file, changes) {
  if (!fs.existsSync(file)) return;
  const before = fs.readFileSync(file, "utf8");
  let after = before;
  for (const [from, to] of changes) after = after.split(from).join(to);
  if (after !== before) fs.writeFileSync(file, after, "utf8");
}

const brandChanges = [
  ["Easy<strong>Codey</strong>", "EASY<strong>CODEY</strong>"],
  ["EasyJavaScripty", "EASYCODEY"],
  ["EasyScratchy", "EASYCODEY"],
  ["EasyPythony", "EASYCODEY"],
  ["EasyCodey", "EASYCODEY"],
  ["Easycodey", "EASYCODEY"],
  ["Easycode", "EASYCODEY"]
];

/* Gedeelde rootbestanden: alleen zichtbare merknaam, geen paden of sleutels. */
const rootFiles = [
  "404.html",
  "app.js",
  "offline.html",
  "manifest.webmanifest",
  "site-config.json",
  "sw.js",
  "styles.css",
  "server.js",
  "server-accounts.js",
  "agensi-app.json",
  "factuur.html",
  "package.json",
  "assets/fonts/README.txt",
  "assets/fonts/OFL.txt",
  "assets/fonts/fonts.css"
];
rootFiles.push(...fs.readdirSync(path.join(root, "data"))
  .filter((name) => /\.(js|json)$/.test(name))
  .map((name) => `data/${name}`));
rootFiles.push(...fs.readdirSync(path.join(root, "js"))
  .filter((name) => name.endsWith(".js"))
  .map((name) => `js/${name}`));
for (const name of rootFiles) edit(path.join(root, name), brandChanges);

/* De gekopieerde assets/stylesheets in de trackmappen ook op het nieuwe merk. */
for (const track of Object.keys(labels)) {
  for (const name of ["styles.css", "assets/fonts/fonts.css", "assets/fonts/OFL.txt", "assets/fonts/README.txt"]) {
    edit(path.join(root, track, name), brandChanges);
  }
}

edit(path.join(root, "manifest.webmanifest"), [
  ['"name": "EASYCODEY - Leer Python door te bouwen"', '"name": "EASYCODEY — leer programmeren met projecten"'],
  ['"short_name": "EASYCODEY"', '"short_name": "EASYCODEY"']
]);
edit(path.join(root, "404.html"), [
  ["Ga terug naar EASYCODEY en vind een Python-project.", "Ga terug naar EASYCODEY en kies Scratch, Python of JavaScript."]
]);
edit(path.join(root, "site-config.json"), [
  ['"donateName": "Yousef Abujarad (EASYCODEY)"', '"donateName": "Yousef Abujarad (EASYCODEY)"']
]);

/* Eén identieke route-switcher in de drie lessen-sites, in de volgorde
   Scratch → Python → JavaScript. */
for (const [track, label] of Object.entries(labels)) {
  const file = path.join(root, track, "index.html");
  const source = fs.readFileSync(file, "utf8");

  const titleBlock = /<title>[^<]*<\/title>/.exec(source);
  if (titleBlock) {
    fs.writeFileSync(file, source.replace(titleBlock[0], `<title>EASYCODEY — ${label}</title>`), "utf8");
  }

  const current = fs.readFileSync(file, "utf8");
  const switcher = /[ \t]*<span class="nav-track-switch"[\s\S]*?<\/span>/m.exec(current);
  if (!switcher) throw new Error(`${track}: route-switcher niet gevonden.`);
  const nl = current.includes("\r\n") ? "\r\n" : "\n";
  const lines = [
    '<span class="nav-track-switch" aria-label="Andere routes">',
    ...["scratch", "python", "javascript"].map((id) => {
      const active = id === track;
      return `  <a class="nav-track-link${active ? " is-active" : ""}" ${active ? 'href="#/"' : `href="../${id}/"`} title="${labels[id]}"${active ? ' aria-current="page"' : ""}>${{ scratch: "S", python: "Py", javascript: "JS" }[id]}</a>`;
    }),
    '  <a class="nav-track-link" href="../" title="Kies je route">Kies</a>',
    "</span>"
  ];
  const replacement = lines.map((line) => "        " + line).join(nl);
  fs.writeFileSync(file, current.replace(switcher[0], replacement), "utf8");
  console.log(`${label}: titel en route-switcher bijgewerkt.`);
}
