/* Vertaalt de projectlessen (titel, uitleg, stappen, tips en codecomments).
   De bestanden data/translations-en.js en -fr.js worden vooraf gegenereerd
   door scripts/translate-data.mjs. Nederlands blijft de brontaal. */

import { canTranslateSkill } from "../data/skill-translations.js";

const cache = new Map();
let dictionary = null;
let activeLocale = "nl";

export async function loadContentTranslations(locale) {
  activeLocale = locale;
  if (!locale || locale === "nl") {
    dictionary = null;
    return;
  }
  if (cache.has(locale)) {
    dictionary = cache.get(locale);
    return;
  }
  try {
    const url = new URL(`../data/translations-${locale}.js`, import.meta.url).href;
    const module = await import(url);
    dictionary = module.TRANSLATIONS || module.default || {};
    cache.set(locale, dictionary);
  } catch (error) {
    dictionary = null;
    console.warn("Lessen vertalen lukte niet; Nederlands blijft staan.", error);
  }
}

export function getContentLocale() {
  return activeLocale;
}

/* Vertaalt één lesstring. Onbekende tekst blijft gewoon Nederlands. */
export function ct(value) {
  const text = String(value ?? "");
  if (!dictionary) return text;
  const key = text.trim();
  if (!key) return text;
  const hit = dictionary[key];
  if (!hit) return text;
  return text.replace(key, hit);
}

/* Lessvaardigheden: alleen Nederlandstalige termen vertalen. Code-termen en
   bibliotheeknamen (input(), dict, pygame, JSON, ...) blijven ongewijzigd. */
export function ctSkill(value) {
  const text = String(value ?? "");
  if (!canTranslateSkill(text)) return text;
  return ct(text);
}

function commentIndex(line) {
  let quote = null;
  let triple = null;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (triple) {
      if (line.startsWith(triple, index)) {
        index += 2;
        triple = null;
      }
      continue;
    }
    if (quote) {
      if (char === "\\") {
        index += 1;
        continue;
      }
      if (char === quote) quote = null;
      continue;
    }
    if (char === "#") return index;
    if (char === '"' || char === "'") {
      const marker = char.repeat(3);
      if (line.startsWith(marker, index)) {
        triple = marker;
        index += 2;
      } else {
        quote = char;
      }
    }
  }
  return -1;
}

/* Vertaalt alleen de comments in JavaScript-code; de code zelf blijft intact. */
export function ctCode(code) {
  const source = String(code ?? "");
  if (!dictionary || !source) return source;
  return source
    .split("\n")
    .map((line) => {
      const index = commentIndex(line);
      if (index < 0) return line;
      const before = line.slice(0, index);
      const after = line.slice(index + 1);
      const key = after.trim();
      if (!key) return line;
      const hit = dictionary[key];
      if (!hit) return line;
      return `${before}#${after.replace(key, hit)}`;
    })
    .join("\n");
}
