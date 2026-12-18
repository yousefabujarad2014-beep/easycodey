/* Nederlandse lesvaardigheden die vertaald mogen worden.
   Code-termen en bibliotheeknamen (input(), dict, pygame, JSON, ...) staan hier
   bewust niet in: die blijven in elke taal ongewijzigd. */

export const SKILLS_TO_TRANSLATE = new Set([
  "2D-lijsten", "aanbevelen", "administratie", "afbeeldingen", "algoritme",
  "algoritmes", "analyse", "animatie", "astronomie", "automatisering",
  "berekenen", "bestanden", "beveiliging", "bio-informatica", "botsingen",
  "buren", "camera", "chatbot", "chemie", "classificatie", "clustering",
  "codes", "complexe getallen", "cosinus", "creatief", "data", "data-analyse",
  "delen", "demo", "dictee", "email", "encryptie", "extensies", "filteren",
  "formatteren", "formules", "foutafhandeling", "fouten", "frequenties",
  "functies", "gemiddelde", "geschiedenis", "getallen", "gewichten",
  "gezondheid", "grafiek", "groeperen", "indexen", "intenties", "iteratie",
  "klassen", "klembord", "kleuren", "knoppen", "leren", "levels",
  "lichtcurve", "lijsten", "list van dicts", "logaritme", "loggen", "lussen",
  "mappen", "metingen", "modellen", "muis", "natuurkunde", "navigatie",
  "netwerk", "neurale netwerken", "obstakels", "opmaak", "opschonen",
  "parsen", "plannen", "poorten", "populaties", "priemgetallen", "privacy",
  "puzzel", "rapport", "raster", "rekenen", "recursie", "regressie",
  "rotatie", "schuifjes", "security", "sessies", "simulatie", "sinus",
  "sjablonen", "snelheid", "sorteren", "spel", "spelling", "spellogica",
  "state", "statistiek", "statuscodes", "talen", "tekenen", "tekst",
  "tekst-naar-spraak", "tekstverwerking", "tellen", "teller", "tellers",
  "tijd", "totalen", "uitleg", "validatie", "vectoren", "veiligheid",
  "vergelijken", "visualisatie", "voorspellen", "voorwaarden", "vormen",
  "wachtwoorden", "warmte", "wiskunde", "woordenlijst", "zwaartekracht"
]);

export function canTranslateSkill(value) {
  return SKILLS_TO_TRANSLATE.has(String(value ?? "").trim());
}
