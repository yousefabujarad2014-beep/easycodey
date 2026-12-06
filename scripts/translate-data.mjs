/* Genereert data/translations-en.js en data/translations-fr.js voor alle
   projectteksten (titel, samenvatting, uitleg, stappen, tips en codecomments).
   Alleen handmatig draaien: node scripts/translate-data.mjs
   Daarna npm run build en de nieuwe bestanden committen. */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { IDEAS, CATEGORIES, LEVELS, DURATION_FILTERS } from "../data/index.js";
import { SKILLS_TO_TRANSLATE } from "../data/skill-translations.js";

const root = path.resolve(import.meta.dirname, "..");
const CACHE = path.join(process.env.TEMP || process.env.TMP || root, "easycodey-translations-cache.json");
const LANGS = ["en", "fr"];

/* Commentaar in code mag niet vertaald worden als het zelf code of een URL is. */
function commentAt(line) {
  let quote = null;
  let triple = null;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (triple) {
      if (line.startsWith(triple, i)) { i += 2; triple = null; }
      continue;
    }
    if (quote) {
      if (ch === "\\") { i += 1; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "#") return line.slice(i + 1).trim();
    if (ch === '"' || ch === "'") {
      const t = ch.repeat(3);
      if (line.startsWith(t, i)) { triple = t; i += 2; } else quote = ch;
    }
  }
  return null;
}

function looksLikeProse(text) {
  const value = String(text || "").trim();
  if (value.length < 3) return false;
  if (/^https?:\/\//i.test(value)) return false;
  if (!/\s/.test(value)) return false;
  if (/^[\w.[\]]+\(.*\)$/.test(value)) return false;
  return true;
}

function collect() {
  const set = new Set();
  const add = (value) => {
    const text = String(value ?? "").trim();
    if (text) set.add(text);
  };

  for (const idea of IDEAS) {
    add(idea.title);
    add(idea.summary);
    add(idea.description);
    add(idea.category);
    add(idea.level);
    add(idea.time);
    (idea.tips || []).forEach(add);
    for (const skill of idea.learn || []) {
      if (SKILLS_TO_TRANSLATE.has(String(skill).trim())) add(skill);
    }
    for (const step of idea.steps || []) {
      add(step.title);
      add(step.text);
      for (const line of String(step.code || "").split("\n")) {
        const comment = commentAt(line);
        if (comment && looksLikeProse(comment)) add(comment);
      }
    }
  }
  CATEGORIES.forEach(add);
  LEVELS.forEach(add);
  DURATION_FILTERS.forEach((item) => add(item.label));
  return [...set].sort((a, b) => a.localeCompare(b, "nl"));
}

/* Vaste termen liever zelf bepalen dan machinaal vertalen. */
const OVERRIDES = {
  en: {
    "Games": "Games",
    "Web": "Web",
    "GUI": "GUI",
    "Data & AI": "Data & AI",
    "Handige tools": "Handy tools",
    "Automatisering": "Automation",
    "Security": "Security",
    "Wetenschap": "Science",
    "Kunst & Creatief": "Art & Creative",
    "Onderwijs": "Education",
    "Beginner": "Beginner",
    "Gemiddeld": "Intermediate",
    "Gevorderd": "Advanced",
    "Alle duur": "Any duration",
    "1–2 uur": "1–2 hours",
    "2+ uur": "2+ hours",
    "2 uur": "2 hours",
    "data": "data",
    "list van dicts": "list of dicts",
    "grafiek": "chart",
    "kleuren": "colours",
    "tekenen": "drawing",
    "tellen": "counting",
    "vergelijken": "comparing",
    "voorspellen": "predicting",
    "delen": "sharing",
    "teller": "counter",
    "rekenen": "arithmetic",
    "creatief": "creative",
    "fouten": "errors",
    "plannen": "planning",
    "groeperen": "grouping",
    "sorteren": "sorting",
    "filteren": "filtering",
    "opschonen": "cleaning",
    "parsen": "parsing",
    "loggen": "logging",
    "leren": "learning",
    "aanbevelen": "recommending",
    "berekenen": "calculating",
    "buren": "neighbours"
  },
  fr: {
    "Games": "Jeux",
    "Web": "Web",
    "GUI": "GUI",
    "Data & AI": "Données & IA",
    "Handige tools": "Outils pratiques",
    "Automatisering": "Automatisation",
    "Security": "Sécurité",
    "Wetenschap": "Science",
    "Kunst & Creatief": "Art & Créatif",
    "Onderwijs": "Éducation",
    "Beginner": "Débutant",
    "Gemiddeld": "Intermédiaire",
    "Gevorderd": "Avancé",
    "Alle duur": "Toute durée",
    "1–2 uur": "1–2 heures",
    "2+ uur": "2+ heures",
    "2 uur": "2 heures",
    "data": "données",
    "list van dicts": "liste de dictionnaires",
    "klassen": "classes",
    "creatief": "créatif",
    "kleuren": "couleurs",
    "tekenen": "dessin",
    "tellen": "comptage",
    "vergelijken": "comparaison",
    "voorspellen": "prédiction",
    "delen": "partage",
    "teller": "compteur",
    "vormen": "formes",
    "zwaartekracht": "gravité",
    "state": "état",
    "plannen": "planification",
    "groeperen": "regroupement",
    "sorteren": "tri",
    "filteren": "filtrage",
    "opschonen": "nettoyage",
    "parsen": "analyse syntaxique",
    "loggen": "journalisation",
    "leren": "apprentissage",
    "aanbevelen": "recommandation",
    "berekenen": "calcul",
    "buren": "voisins"
  }
};

function loadCache() {
  try {
    return JSON.parse(readFileSync(CACHE, "utf8"));
  } catch {
    return { en: {}, fr: {} };
  }
}

function saveCache(cache) {
  writeFileSync(CACHE, JSON.stringify(cache, null, 2));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const TOKEN = (index) => `ZXQ${index}QZX`;

function protect(text) {
  const parts = [];
  let value = String(text);
  value = value.replace(/https?:\/\/[^\s)]+/gi, (match) => {
    parts.push(match);
    return TOKEN(parts.length - 1);
  });
  value = value.replace(/\{[^{}\n]{1,80}\}/g, (match) => {
    parts.push(match);
    return TOKEN(parts.length - 1);
  });
  return {
    value,
    restore(translated) {
      let out = String(translated);
      parts.forEach((part, index) => {
        out = out.split(TOKEN(index)).join(part);
      });
      return out;
    }
  };
}

async function requestBatch(lang, texts) {
  const params = texts.map((text) => `q=${encodeURIComponent(protect(text).value)}`).join("&");
  const url = `https://translate.googleapis.com/translate_a/t?client=gtx&sl=nl&tl=${lang}&ie=UTF-8&oe=UTF-8&${params}`;
  const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Onverwacht antwoord");
  if (data.length !== texts.length) throw new Error(`Lengte ${data.length} != ${texts.length}`);
  return data.map((item) => (typeof item === "string" ? item : String(item?.translation ?? item?.[0] ?? "")));
}

async function translateAll(lang, sources, cache) {
  const todo = sources.filter((text) => !cache[lang][text]);
  console.log(`${lang}: ${todo.length} van ${sources.length} nog te vertalen`);
  let index = 0;
  let batchNr = 0;
  while (index < todo.length) {
    const batch = [];
    let length = 0;
    while (index + batch.length < todo.length && batch.length < 40) {
      const candidate = todo[index + batch.length];
      const encoded = encodeURIComponent(protect(candidate).value).length + 3;
      if (batch.length && length + encoded > 6200) break;
      length += encoded;
      batch.push(candidate);
    }
    const start = index;
    let attempt = 0;
    for (;;) {
      try {
        const translated = await requestBatch(lang, batch);
        batch.forEach((source, offset) => {
          const clean = protect(source).restore(translated[offset]).trim();
          if (clean) cache[lang][source] = clean;
        });
        break;
      } catch (error) {
        attempt += 1;
        if (attempt >= 6) throw new Error(`Batch ${start} mislukt: ${error.message}`);
        await sleep(1500 * attempt);
      }
    }
    index += batch.length;
    batchNr += 1;
    saveCache(cache);
    if (batchNr % 5 === 0 || index >= todo.length) {
      console.log(`${lang}: ${index}/${todo.length} klaar (${batchNr} batches)`);
    }
    await sleep(180);
  }
}

function writeFile(lang, sources, cache) {
  const override = OVERRIDES[lang] || {};
  const lines = [];
  for (const source of sources) {
    const translated = override[source] || cache[lang][source];
    if (!translated || translated === source) continue;
    lines.push(`  ${JSON.stringify(source)}: ${JSON.stringify(translated)}`);
  }
  const header = `/* Automatisch gegenereerd door scripts/translate-data.mjs.\n   Niet handmatig aanpassen: draai het script opnieuw voor wijzigingen. */\n\nexport const TRANSLATIONS = {\n`;
  const footer = `};\n`;
  writeFileSync(path.join(root, "data", `translations-${lang}.js`), header + lines.join(",\n") + "\n" + footer);
  console.log(`${lang}: ${lines.length} vertalingen weggeschreven`);
}

const sources = collect();
console.log(`Unieke lesstrings: ${sources.length}`);
const cache = loadCache();
cache.en ||= {};
cache.fr ||= {};
for (const lang of LANGS) {
  await translateAll(lang, sources, cache);
  writeFile(lang, sources, cache);
}
console.log("Klaar.");
