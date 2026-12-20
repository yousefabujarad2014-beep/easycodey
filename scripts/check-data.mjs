import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  IDEAS,
  CATEGORIES,
  LEVELS,
  CATEGORY_COVERS,
  CATEGORY_META
} from "../data/index.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://easycodey.com";
const errors = [];
const warnings = [];

const TRACKS = [
  { id: "python", label: "Python", ideas: IDEAS },
  { id: "scratch", label: "Scratch", ideas: (await import("../scratch/data/index.js")).IDEAS },
  { id: "javascript", label: "JavaScript", ideas: (await import("../javascript/data/index.js")).IDEAS }
];

/* Donatiegegevens uit site-config.json: dezelfde bron als de generator. */
const siteConfig = (() => {
  try {
    return JSON.parse(readFileSync(path.join(root, "site-config.json"), "utf8"));
  } catch {
    return {};
  }
})();
const configValue = (value, fallback) => String(value || "").trim() || fallback;
const DONATE_IBAN = configValue(siteConfig.donateIban, "BE69 0638 3621 2278");
const DONATE_NAME = configValue(siteConfig.donateName, "Yousef Abujarad (EASYCODEY)");
const DONATE_BANK = configValue(siteConfig.donateBank, "Belfius");
const DONATE_BIC = "GKCCBEBB";

/* Controleert het IBAN met de officiële mod-97-regel. */
function ibanValid(iban) {
  const clean = String(iban || "").replace(/\s+/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(clean)) return false;
  const rearranged = clean.slice(4) + clean.slice(0, 4);
  let remainder = 0;
  for (const char of rearranged) {
    const chunk = /[A-Z]/.test(char) ? String(char.charCodeAt(0) - 55) : char;
    for (const digit of chunk) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const requiredStrings = ["id", "title", "emoji", "category", "level", "time", "summary", "description"];
const validLevels = new Set(LEVELS);
const validCategories = new Set(CATEGORIES);
const MOJIBAKE = /Ã[\u0080-\u00bf]|Â[\u0080-\u00bf]|â€|ðŸ|ï¿½|\uFFFD/;

function fail(message) {
  errors.push(message);
}

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

for (const track of TRACKS) {
  const ids = new Set();
  const duplicateIds = new Set();

  for (const idea of track.ideas) {
    const label = `${track.label} / ${idea?.id ? `"${idea.id}"` : "project zonder id"}`;

    if (!idea || typeof idea !== "object") {
      fail(`${label}: ongeldig project.`);
      continue;
    }

    for (const field of requiredStrings) {
      if (!hasText(idea[field])) fail(`${label}: veld "${field}" ontbreekt of is leeg.`);
    }

    if (ids.has(idea.id)) duplicateIds.add(idea.id);
    ids.add(idea.id);

    if (!/^[a-z0-9-]+$/.test(String(idea.id || ""))) {
      fail(`${label}: id mag alleen kleine letters, cijfers en streepjes bevatten.`);
    }
    if (!validCategories.has(idea.category)) fail(`${label}: onbekende categorie "${idea.category}".`);
    if (!validLevels.has(idea.level)) fail(`${label}: onbekend niveau "${idea.level}".`);

    if (!Array.isArray(idea.learn) || idea.learn.filter(hasText).length < 3) {
      fail(`${label}: minimaal 3 geldige leerdoelen nodig.`);
    }

    if (!Array.isArray(idea.steps) || idea.steps.length < 3) {
      fail(`${label}: minimaal 3 stappen nodig (nu ${idea.steps?.length || 0}).`);
    } else {
      idea.steps.forEach((step, index) => {
        if (!step || !hasText(step.title)) fail(`${label}: stap ${index + 1} heeft geen titel.`);
        if (!step || !hasText(step.text)) fail(`${label}: stap ${index + 1} heeft geen uitleg.`);
        if (!step || !hasText(step.code)) fail(`${label}: stap ${index + 1} heeft geen code.`);
      });
    }

    if (!Array.isArray(idea.tips) || idea.tips.filter(hasText).length < 1) {
      fail(`${label}: minimaal 1 tip nodig.`);
    }
    if (!Array.isArray(idea.next) || idea.next.length < 1) {
      fail(`${label}: minimaal 1 next-link nodig.`);
    } else {
      for (const nextId of idea.next) {
        if (!track.ideas.some((other) => other.id === nextId)) {
          fail(`${label}: next-link "${nextId}" verwijst naar een onbekend project.`);
        }
        if (nextId === idea.id) fail(`${label}: next-link verwijst naar zichzelf.`);
      }
    }

    if (idea.image && typeof idea.image !== "string") fail(`${label}: image moet een pad als tekst zijn.`);
    if (hasText(idea.image) && !existsSync(path.join(root, track.id, idea.image))) {
      fail(`${label}: afbeelding "${idea.image}" bestaat niet.`);
    }
    if (MOJIBAKE.test(JSON.stringify(idea))) fail(`${label}: kapotte tekencodering gevonden (mojibake).`);
  }

  for (const id of duplicateIds) fail(`${track.label}: dubbel id "${id}".`);
}

for (const category of CATEGORIES) {
  const cover = CATEGORY_COVERS[category];
  if (!cover) fail(`Categorie "${category}" heeft geen cover-afbeelding.`);
  else if (!existsSync(path.join(root, cover))) fail(`Cover ontbreekt: ${cover}`);
  if (!CATEGORY_META[category]?.emoji) warnings.push(`Categorie "${category}" heeft geen emoji.`);
}

/* PWA: manifest, service worker en offline-cache. */

const manifestPath = path.join(root, "manifest.webmanifest");
if (!existsSync(manifestPath)) {
  fail("manifest.webmanifest ontbreekt.");
} else {
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    if (manifest.display !== "standalone") fail("Het manifest moet display \"standalone\" gebruiken.");
    if (manifest.start_url !== "./") fail("Het manifest moet start_url \"./\" gebruiken.");
    if (!Array.isArray(manifest.icons) || manifest.icons.length < 2) {
      fail("Het manifest heeft minimaal twee app-iconen nodig.");
    } else {
      for (const icon of manifest.icons) {
        const iconPath = path.join(root, String(icon.src || "").replace(/^\.\//, ""));
        if (!existsSync(iconPath)) fail(`App-icoon ontbreekt: ${icon.src}`);
      }
      if (!manifest.icons.some((icon) => String(icon.purpose || "").includes("maskable"))) {
        fail("Het manifest mist een maskable icoon.");
      }
    }
  } catch (error) {
    fail(`manifest.webmanifest is geen geldige JSON: ${error.message}`);
  }
}

if (!existsSync(path.join(root, "sw.js"))) fail("sw.js ontbreekt.");
if (!existsSync(path.join(root, "offline.html"))) fail("offline.html ontbreekt.");

/* Google Play: Digital Asset Links voor de TWA. */

const assetLinksPath = path.join(root, ".well-known", "assetlinks.json");
if (!existsSync(assetLinksPath)) {
  fail(".well-known/assetlinks.json ontbreekt (nodig voor de Google Play-app).");
} else {
  try {
    const links = JSON.parse(readFileSync(assetLinksPath, "utf8"));
    if (!Array.isArray(links) || links.length === 0) {
      fail("assetlinks.json moet een niet-lege lijst zijn.");
    } else {
      const target = links[0].target || {};
      if (target.namespace !== "android_app") fail("assetlinks.json mist namespace \"android_app\".");
      if (target.package_name !== "be.easycodey.app") {
        fail("assetlinks.json moet package_name \"be.easycodey.app\" gebruiken.");
      }
      if (!Array.isArray(target.sha256_cert_fingerprints) || target.sha256_cert_fingerprints.length === 0) {
        fail("assetlinks.json mist een SHA-256 fingerprint.");
      }
      if (!Array.isArray(links[0].relation) || !links[0].relation.includes("delegate_permission/common.handle_all_urls")) {
        fail("assetlinks.json mist de relation voor het openen van alle URL's.");
      }
    }
  } catch (error) {
    fail(`assetlinks.json is geen geldige JSON: ${error.message}`);
  }
}

const indexHtml = readFileSync(path.join(root, "index.html"), "utf8");
if (!indexHtml.includes('rel="manifest"')) fail("index.html linkt niet naar het manifest.");
if (!indexHtml.includes("apple-touch-icon")) fail("index.html mist het apple-touch-icoon.");

const swSource = readFileSync(path.join(root, "sw.js"), "utf8");
let offlineFileCount = 0;
const shellBlock = swSource.match(/const SHELL = \[([\s\S]*?)\];/);
if (!shellBlock) {
  fail("sw.js heeft geen SHELL-lijst.");
} else {
  const shellFiles = [...shellBlock[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  offlineFileCount = shellFiles.length;
  if (shellFiles.length < 20) fail(`De offline-cache is te klein (${shellFiles.length} bestanden).`);
  for (const file of shellFiles) {
    if (!existsSync(path.join(root, file.replace(/^\.\//, "")))) {
      fail(`Offline-cache verwijst naar een onbekend bestand: ${file}`);
    }
  }
}

/* Vaste projectpagina's, overzichten en sitemaps van alle drie de tracks. */

let pageCount = 0;
let sitemapCount = 0;

for (const track of TRACKS) {
  const ideasDir = path.join(root, track.id, "idee");
  const overviewFile = path.join(root, track.id, "projecten", "index.html");

  for (const idea of track.ideas) {
    const file = path.join(ideasDir, idea.id, "index.html");
    if (!existsSync(file)) {
      fail(`${track.label}: projectpagina ontbreekt: ${track.id}/idee/${idea.id}/index.html (voer npm run pages uit).`);
      continue;
    }
    pageCount += 1;
    const html = readFileSync(file, "utf8");
    const canonical = `${SITE}/${track.id}/idee/${idea.id}/`;
    if (!html.includes(`<link rel="canonical" href="${canonical}"`)) {
      fail(`${track.label} / ${idea.id}: niet de juiste canonical.`);
    }
    const expectedTitle = escapeHtml(`${idea.title} — ${track.label}-project — EASYCODEY`);
    if (!html.includes(`<title>${expectedTitle}</title>`)) {
      fail(`${track.label} / ${idea.id}: niet de juiste <title>.`);
    }
    if (!/<meta name="description" content="[^"]+"/.test(html)) {
      fail(`${track.label} / ${idea.id}: mist een meta-description.`);
    }
    if (!html.includes("<h1>")) fail(`${track.label} / ${idea.id}: mist een <h1>.`);
    if (!html.includes('type="application/ld+json"')) fail(`${track.label} / ${idea.id}: mist JSON-LD.`);
    if (!html.includes('class="side-card route-card"')) fail(`${track.label} / ${idea.id}: mist de 3-stappen-leerroute.`);
    if (!html.includes(`<span class="code-lang">${track.id}</span>`)) {
      fail(`${track.label} / ${idea.id}: code-taal is niet "${track.id}".`);
    }
  }

  if (!existsSync(overviewFile)) {
    fail(`${track.label}: overzichtspagina ${track.id}/projecten/index.html ontbreekt (voer npm run pages uit).`);
  } else {
    const overview = readFileSync(overviewFile, "utf8");
    for (const idea of track.ideas) {
      if (!overview.includes(`href="../idee/${idea.id}/"`)) {
        fail(`${track.label}: overzicht mist een link naar ${idea.id}.`);
      }
    }
  }
}

const installFile = path.join(root, "installeren", "index.html");
if (!existsSync(installFile)) {
  fail("Installatiepagina installeren/index.html ontbreekt (voer npm run pages uit).");
} else {
  const install = readFileSync(installFile, "utf8");
  if (!install.includes(`<link rel="canonical" href="${SITE}/installeren/"`)) {
    fail("Installatiepagina heeft niet de juiste canonical.");
  }
  if (!install.includes("assets/qr/easycodey-install.svg")) {
    fail("Installatiepagina mist de QR-code.");
  }
  if (!install.includes("<h1>")) fail("Installatiepagina mist een <h1>.");
  if (!install.includes('type="application/ld+json"')) fail("Installatiepagina mist JSON-LD.");
}

if (!existsSync(path.join(root, "assets", "qr", "easycodey-install.svg"))) {
  fail("QR-code assets/qr/easycodey-install.svg ontbreekt.");
}

const contactFile = path.join(root, "contact", "index.html");
if (!existsSync(contactFile)) {
  fail("Contactpagina contact/index.html ontbreekt (voer npm run pages uit).");
} else {
  const contact = readFileSync(contactFile, "utf8");
  if (!contact.includes(`<link rel="canonical" href="${SITE}/contact/"`)) {
    fail("Contactpagina heeft niet de juiste canonical.");
  }
  for (const value of ["+32 466 47 66 52", "wa.me/32466476652", "yousefabujarad2014@gmail.com"]) {
    if (!contact.includes(value)) fail(`Contactpagina mist ${value}.`);
  }
  if (!contact.includes("<h1>")) fail("Contactpagina mist een <h1>.");
  if (!contact.includes('type="application/ld+json"')) fail("Contactpagina mist JSON-LD.");
}

const donateFile = path.join(root, "doneren", "index.html");
if (!existsSync(donateFile)) {
  fail("Doneerpagina doneren/index.html ontbreekt (voer npm run pages uit).");
} else {
  const donate = readFileSync(donateFile, "utf8");
  if (!donate.includes(`<link rel="canonical" href="${SITE}/doneren/"`)) {
    fail("Doneerpagina heeft niet de juiste canonical.");
  }
  for (const value of [DONATE_IBAN, DONATE_NAME, DONATE_BANK, DONATE_BIC, "EASYCODEY donatie"]) {
    if (!donate.includes(value)) fail(`Doneerpagina mist ${value}.`);
  }
  if (!ibanValid(DONATE_IBAN)) fail(`Het donatie-IBAN in site-config.json is ongeldig: ${DONATE_IBAN}.`);
  if (!donate.includes("<h1>")) fail("Doneerpagina mist een <h1>.");
  if (!donate.includes('type="application/ld+json"')) fail("Doneerpagina mist JSON-LD.");
  if (!donate.includes("DonateAction")) fail("Doneerpagina mist DonateAction JSON-LD.");
}

const privacyFile = path.join(root, "privacy", "index.html");
if (!existsSync(privacyFile)) {
  fail("Privacy pagina privacy/index.html ontbreekt (voer npm run pages uit).");
} else {
  const privacy = readFileSync(privacyFile, "utf8");
  if (!privacy.includes(`<link rel="canonical" href="${SITE}/privacy/"`)) {
    fail("Privacy pagina heeft niet de juiste canonical.");
  }
  if (!privacy.includes("<h1>Privacybeleid</h1>")) fail("Privacy pagina mist de juiste <h1>.");
  if (!privacy.includes("localStorage")) fail("Privacy pagina mist de uitleg over lokale opslag.");
  if (!privacy.includes('type="application/ld+json"')) fail("Privacy pagina mist JSON-LD.");
}

const siteConfigFile = path.join(root, "site-config.json");
if (!existsSync(siteConfigFile)) {
  fail("site-config.json ontbreekt.");
} else {
  try {
    const siteConfig = JSON.parse(readFileSync(siteConfigFile, "utf8"));
    if (typeof siteConfig.publicCounter !== "string") {
      fail("site-config.json mist het veld publicCounter (mag leeg zijn).");
    }
    if (
      siteConfig.counterApi !== undefined &&
      (typeof siteConfig.counterApi !== "string" ||
        (siteConfig.counterApi && !/^https:\/\/[^\s]+$/i.test(siteConfig.counterApi)))
    ) {
      fail("site-config.json: counterApi moet leeg zijn of met https:// beginnen.");
    }
    if (siteConfig.counterBaseline !== undefined) {
      const base = siteConfig.counterBaseline;
      if (!base || typeof base !== "object" || Array.isArray(base)) {
        fail("site-config.json: counterBaseline moet een object zijn met getallen.");
      } else {
        for (const [field, value] of Object.entries(base)) {
          if (!["visits", "unique", "installs", "downloads"].includes(field)) {
            fail(`site-config.json: counterBaseline kent geen veld "${field}".`);
          } else if (!Number.isFinite(value) || value < 0) {
            fail(`site-config.json: counterBaseline.${field} moet een getal van 0 of hoger zijn.`);
          }
        }
      }
    }
  } catch (error) {
    fail(`site-config.json is geen geldige JSON: ${error.message}`);
  }
}

const downloadFile = path.join(root, "download", "index.html");
const apkFile = path.join(root, "download", "EasyCodey-1.0.0.apk");
if (!existsSync(downloadFile)) {
  fail("Downloadpagina download/index.html ontbreekt (voer npm run pages uit).");
} else {
  const download = readFileSync(downloadFile, "utf8");
  if (!download.includes(`<link rel="canonical" href="${SITE}/download/"`)) {
    fail("Downloadpagina heeft niet de juiste canonical.");
  }
  if (!download.includes("<h1>")) fail("Downloadpagina mist een <h1>.");
  if (!download.includes('type="application/ld+json"')) fail("Downloadpagina mist JSON-LD.");
  if (!download.includes("be.easycodey.app")) fail("Downloadpagina mist de pakketnaam.");
  if (!download.includes("publicCounter")) fail("Downloadpagina mist de anonieme teller.");
  if (!download.includes("assets/qr/easycodey-download.svg")) {
    fail("Downloadpagina mist de QR-code.");
  }
  if (!existsSync(path.join(root, "assets", "qr", "easycodey-download.svg"))) {
    fail("QR-code assets/qr/easycodey-download.svg ontbreekt.");
  }
  if (!existsSync(apkFile)) {
    fail("APK download/EasyCodey-1.0.0.apk ontbreekt.");
  } else {
    const apkHash = createHash("sha256").update(readFileSync(apkFile)).digest("hex").toUpperCase();
    if (!download.includes(apkHash)) {
      fail("Downloadpagina toont niet de juiste SHA-256 van de APK.");
    }
  }
}

const sitemapFile = path.join(root, "sitemap.xml");
if (!existsSync(sitemapFile)) {
  fail("sitemap.xml ontbreekt.");
} else {
  const sitemap = readFileSync(sitemapFile, "utf8");
  const rootCount = (sitemap.match(/<loc>/g) || []).length;
  if (!sitemap.includes(`<loc>${SITE}/</loc>`)) fail("Sitemap mist het keuzescherm.");
  for (const track of TRACKS) {
    if (!sitemap.includes(`<loc>${SITE}/${track.id}/</loc>`)) fail(`Hoofdsitemap mist ${track.label}.`);
    if (!sitemap.includes(`<loc>${SITE}/${track.id}/projecten/</loc>`)) fail(`Hoofdsitemap mist ${track.label}-projecten.`);
  }
  if (rootCount !== 12) fail(`Hoofdsitemap heeft ${rootCount} URL's; verwacht 12.`);

  for (const track of TRACKS) {
    const file = path.join(root, track.id, "sitemap.xml");
    if (!existsSync(file)) {
      fail(`${track.label}: sitemap.xml ontbreekt.`);
      continue;
    }
    const xml = readFileSync(file, "utf8");
    const count = (xml.match(/<loc>/g) || []).length;
    sitemapCount += count;
    if (!xml.includes(`<loc>${SITE}/${track.id}/</loc>`)) fail(`${track.label}: sitemap mist de startpagina.`);
    if (!xml.includes(`<loc>${SITE}/${track.id}/projecten/</loc>`)) fail(`${track.label}: sitemap mist het overzicht.`);
    for (const idea of track.ideas) {
      if (!xml.includes(`<loc>${SITE}/${track.id}/idee/${idea.id}/</loc>`)) {
        fail(`${track.label}: sitemap mist het project ${idea.id}.`);
      }
    }
    const expected = track.ideas.length + 7;
    if (count !== expected) fail(`${track.label}: sitemap heeft ${count} URL's; verwacht ${expected}.`);
  }
}

/* Controleert alle tekstbestanden op kapotte tekencodering, zoals "categorieÃ«n"
   in plaats van "categorieën". Zo blijft een fout niet ongemerkt staan. */
function scanTextFiles() {
  const skipDirs = new Set(["node_modules", ".git"]);
  const extensions = new Set([".html", ".js", ".mjs", ".json", ".md", ".css", ".xml", ".webmanifest", ".toml", ".txt", ".svg"]);
  const self = path.join(root, "scripts", "check-data.mjs");
  const pattern = /Ã[\u0080-\u00ff]|Â[\u0080-\u00ff]|â€|â”|ðŸ|ï¿½|\uFFFD/;
  let checked = 0;

  function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!skipDirs.has(entry.name)) walk(full);
        continue;
      }
      if (full === self || !extensions.has(path.extname(entry.name))) continue;
      checked += 1;
      let text;
      try {
        text = readFileSync(full, "utf8");
      } catch {
        continue;
      }
      text.split(/\r?\n/).forEach((line, index) => {
        if (pattern.test(line)) {
          fail(`${path.relative(root, full)}:${index + 1}: kapotte tekencodering gevonden.`);
        }
      });
    }
  }

  walk(root);
  return checked;
}

const scannedFiles = scanTextFiles();

const counts = {};
for (const idea of IDEAS) counts[idea.category] = (counts[idea.category] || 0) + 1;

for (const track of TRACKS) {
  if (track.ideas.length < 150) {
    warnings.push(`Er staan ${track.ideas.length} projecten in ${track.label}; het doel is 150+.`);
  }
}

console.log("");
console.log("EASYCODEY datacontrole");
console.log("=====================");
for (const track of TRACKS) {
  console.log(`${track.label.padEnd(10)} projecten: ${String(track.ideas.length).padStart(3)}  stappen: ${String(track.ideas.reduce((sum, idea) => sum + (idea.steps?.length || 0), 0)).padStart(3)}`);
}
console.log(`App:       manifest + service worker (${offlineFileCount} offline-bestanden)`);
console.log(`Tekst:     ${scannedFiles} bestanden gecontroleerd op beschadigde tekens`);
console.log(`Pagina's:  ${pageCount} projectpagina's + 3 overzichten + gedeelde pagina's`);
console.log(`Sitemap:   12 hoofd-URL's + ${sitemapCount} track-URL's`);
console.log("");
for (const category of CATEGORIES) {
  console.log(`  ${String(counts[category] || 0).padStart(3)}  ${CATEGORY_META[category].emoji} ${category}`);
}
console.log("");

for (const warning of warnings) console.log(`WAARSCHUWING: ${warning}`);

if (errors.length) {
  console.error(`Gevonden problemen (${errors.length}):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exitCode = 1;
} else {
  console.log("Alles is in orde.");
}
