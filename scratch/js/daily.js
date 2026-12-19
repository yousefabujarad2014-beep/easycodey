/* Dagelijkse Scratch-uitdaging.
   Elke lokale dag krijgt precies één puzzel. De volgorde is vast, dus iedereen
   die dezelfde dag opent ziet dezelfde opgave. Er is geen server nodig: de
   datum bepaalt de index. Antwoorden en de reeks bewaart de app per profiel. */

export const DAILY_PUZZLES = [
  { id:"rekenvolgorde", title:"Rekenen", code:"maak [som] ((3) * (4))\nverander [som] met (2)", question:"Wat is de som?", options:["14","18","20"], correctIndex:0, explain:"3 keer 4 is 12, plus 2 is 14." },
  { id:"tekst-plakken", title:"Tekst aan elkaar", code:"zeg [voeg [Ja] en [va] samen]", question:"Wat zegt de sprite?", options:["Ja va","Java","Foutmelding"], correctIndex:1, explain:"'voeg samen' plakt twee stukjes tekst aan elkaar." },
  { id:"herhaal-drie", title:"Herhalen", code:"herhaal (3)\n  zeg [Hoi]", question:"Hoe vaak zegt de sprite Hoi?", options:["2","3","4"], correctIndex:1, explain:"Herhaal (3) doet de blokken eronder drie keer." },
  { id:"groene-vlag", title:"Starten", code:"wanneer op groene vlag wordt geklikt\n  zeg [Start!]", question:"Wanneer zegt de sprite Start!", options:["Bij het klikken op de vlag","Altijd","Nooit"], correctIndex:0, explain:"Het blok 'wanneer groene vlag wordt geklikt' start het project." },
  { id:"lijst-index", title:"Lijst", code:"maak lijst [namen]\nvoeg [Sam] aan [namen] toe\nzeg [item (1) van [namen]]", question:"Wat verschijnt er?", options:["Sam","Amina","niets"], correctIndex:0, explain:"Scratch lijsten beginnen bij 1." },
  { id:"if-groter", title:"Beslissen", code:"als <(score) > [5]> dan\n  zeg [Hoog]", question:"Wanneer zegt de sprite Hoog?", options:["Als score groter is dan 5","Altijd","Nooit"], correctIndex:0, explain:"Het als-blok voert alleen uit als de voorwaarde waar is." },
  { id:"variabele", title:"Variabele", code:"maak variabele [score]\nmaak [score] 0\nverander [score] met (1)", question:"Wat is de score?", options:["0","1","2"], correctIndex:1, explain:"De score begint op 0 en gaat met 1 omhoog." },
  { id:"willekeurig", title:"Willekeurig", code:"maak [getal] (willekeurig getal tussen (1) en (10))", question:"Welke waarde kan het getal krijgen?", options:["Alleen 10","Tussen 1 en 10","Alleen 1"], correctIndex:1, explain:"'willekeurig getal tussen' kiest elk getal in dat bereik." },
  { id:"beweging", title:"Bewegen", code:"wanneer op pijltje rechts\n  neem (10) stappen", question:"Wat gebeurt er?", options:["Sprite gaat 10 stappen naar rechts","Sprite draait","Sprite stopt"], correctIndex:0, explain:"'neem stappen' beweegt de sprite in de kijkrichting." },
  { id:"uiterlijk", title:"Uiterlijk", code:"verander [kleur] effect met (25)", question:"Wat verandert er?", options:["De grootte","De kleur","De positie"], correctIndex:1, explain:"Het kleureffect verandert de kleur van de sprite." },
  { id:"geluid", title:"Geluid", code:"start geluid [pop]", question:"Wat gebeurt er?", options:["Er klinkt een geluid","De sprite stopt","Er verschijnt tekst"], correctIndex:0, explain:"'start geluid' speelt een geluid af." },
  { id:"kloon", title:"Klonen", code:"maak kloon van [bal]", question:"Wat gebeurt er?", options:["Er komt een extra bal","De bal verdwijnt","De bal wordt groter"], correctIndex:0, explain:"Met klonen maak je een kopie van een sprite." },
  { id:"bericht", title:"Berichten", code:"zend [start] naar alle sprites\nwanneer ik [start] ontvang\n  zeg [Klaar]", question:"Wie zegt Klaar?", options:["Alleen de host","Alle sprites","Geen sprite"], correctIndex:1, explain:"'zend naar alle sprites' bereikt elke sprite." },
  { id:"stop", title:"Stoppen", code:"als <(levens) = [0]> dan\n  stop alle", question:"Wat gebeurt er bij 0 levens?", options:["Het spel stopt","De sprite groeit","Niets"], correctIndex:0, explain:"'stop alle' beëindigt alle scripts." },
  { id:"score", title:"Score", code:"wanneer op deze sprite geklikt\n  verander [score] met (1)", question:"Wat gebeurt er bij elke klik?", options:["Score gaat 1 omhoog","Score gaat 1 omlaag","Niets"], correctIndex:0, explain:"'verander met 1' telt één punt bij de score op." },
  { id:"herhaal-tot", title:"Herhaal tot", code:"herhaal tot <(score) > [10]>\n  verander [score] met (1)", question:"Wanneer stopt de lus?", options:["Bij score 10","Bij score 11","Nooit"], correctIndex:1, explain:"De lus stopt zodra score groter is dan 10, dus bij 11." },
  { id:"richting", title:"Richting", code:"wijzig richting met (15)", question:"Wat verandert er?", options:["De plek","De draairichting","De kleur"], correctIndex:1, explain:"'wijzig richting' draait de sprite." },
  { id:"vraag", title:"Vraag", code:"vraag [Jouw naam?] en wacht\nzeg [antwoord]", question:"Wat zegt de sprite?", options:["Jouw naam?","Het ingetypte antwoord","Niets"], correctIndex:1, explain:"'antwoord' bevat wat de speler heeft getypt." }
];

const DAY_MS = 86400000;
const CACHE_PREFIX = "easycodey.dailyResult.v1.";

/* Lokale datum als 2026-12-12. Niet toISOString(): dat rekent in UTC. */
export function dayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/* Aantal dagen sinds 1 januari 1970, op basis van de lokale kalender. */
export function dayNumber(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
}

export function dailyPuzzle(date = new Date()) {
  const index = ((dayNumber(date) % DAILY_PUZZLES.length) + DAILY_PUZZLES.length) % DAILY_PUZZLES.length;
  return { ...DAILY_PUZZLES[index], day: dayKey(date), index };
}

/* Antwoorden worden per profiel bewaard via de store. Deze twee functies zijn
   alleen een terugval als localStorage geblokkeerd is. */
function fallbackKey(profileId) {
  return `${CACHE_PREFIX}${profileId || "gast"}`;
}

export function readFallback(profileId) {
  try {
    const raw = localStorage.getItem(fallbackKey(profileId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function writeFallback(profileId, value) {
  try {
    localStorage.setItem(fallbackKey(profileId), JSON.stringify(value));
  } catch {
    // Zonder opslag werkt de uitdaging nog steeds; alleen de geschiedenis verdwijnt.
  }
}
