/* Zet de drie lessen-sites op één merk: EASYCODEY.
   Reproduceerbaar: tekenreeksen zijn exact en komen meerdere keren voor. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tracks = ["python", "scratch", "javascript"];
const labels = { python: "Python", scratch: "Scratch", javascript: "JavaScript" };

function edit(file, changes) {
  if (!fs.existsSync(file)) return;
  const before = fs.readFileSync(file, "utf8");
  let after = before;
  for (const [from, to] of changes) after = after.split(from).join(to);
  if (after !== before) fs.writeFileSync(file, after, "utf8");
}

function filesIn(dir, extensions) {
  const result = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...filesIn(full, extensions));
    else if (extensions.some((ext) => entry.name.endsWith(ext))) result.push(full);
  }
  return result;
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

for (const track of tracks) {
  const dir = path.join(root, track);
  for (const file of filesIn(dir, [".html", ".js", ".json", ".webmanifest"])) {
    edit(file, brandChanges);
  }

  // Eén titel per lessen-site, in dezelfde stijl als het keuzescherm.
  const indexFile = path.join(dir, "index.html");
  const indexChanges = [
    ["<title>EASYCODEY - Leer Python met projecten (Nederlands)</title>", `<title>EASYCODEY — ${labels[track]}</title>`],
    ["<title>EASYCODEY — Scratch</title>", `<title>EASYCODEY — ${labels[track]}</title>`],
    ["<title>EASYCODEY — JavaScript</title>", `<title>EASYCODEY — ${labels[track]}</title>`],
    ["href=\"javascript/\"", "href=\"../javascript/\""],
    ["href=\"scratch/\"", "href=\"../scratch/\""],
    ["href=\"../start/?kies=1\"", "href=\"../\""],
    ["class=\"nav-track-link \"", "class=\"nav-track-link\""],
    ["title=\"Kies wat je wil leren\">Kies", "title=\"Kies je route\">Kies"],
    ["title=\"Kies je leerroute\">Kies", "title=\"Kies je route\">Kies"]
  ];
  edit(indexFile, indexChanges);
}

// De Python-site hadAFbeeldingen-achtige ??-labels in de route-switcher.
edit(path.join(root, "python", "index.html"), [
  ["title=\"Python\">??</a>", "title=\"Python\">Py</a>"],
  ["title=\"EASYCODEY (JavaScript)\">??</a>", "title=\"JavaScript\">JS</a>"],
  ["title=\"EASYCODEY (Scratch)\">??</a>", "title=\"Scratch\">S</a>"],
  ["<a class=\"nav-track-link is-active\" href=\"#/\" title=\"Python\">Py</a>",
   "<a class=\"nav-track-link is-active\" href=\"#/\" title=\"Python\">Py</a>"]
]);

console.log("Merken en route-links bijgewerkt in python/, scratch/ en javascript/.");
