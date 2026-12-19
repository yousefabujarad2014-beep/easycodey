/* Dagelijkse JavaScript-uitdaging.
   Elke lokale dag krijgt precies één puzzel. De volgorde is vast, dus iedereen
   die dezelfde dag opent ziet dezelfde opgave. Er is geen server nodig: de
   datum bepaalt de index. Antwoorden en de reeks bewaart de app per profiel. */

export const DAILY_PUZZLES = [
  { id:"rekenvolgorde", title:"Rekenvolgorde", code:"console.log(3 * 4 + 2)", question:"Wat verschijnt er?", options:["14","18","20"], correctIndex:0, explain:"JavaScript doet eerst 3 * 4 = 12 en telt daarna 2 op. Het antwoord is 14." },
  { id:"tekst-plakken", title:"Tekst aan elkaar", code:"console.log('Ja' + 'va')", question:"Wat verschijnt er?", options:["Ja va","JavaScript","Foutmelding"], correctIndex:0, explain:"Met + plak je twee teksten aan elkaar: Java." },
  { id:"range-drie", title:"Tellen met een lus", code:"for (let i = 0; i < 3; i++) { console.log(i); }", question:"Wat verschijnt er?", options:["1 2 3","0 1 2","0 1 2 3"], correctIndex:1, explain:"De lus loopt van 0 tot (maar niet incluis) 3." },
  { id:"lengte-tekst", title:"Hoe lang is de tekst?", code:"console.log('code'.length)", question:"Wat verschijnt er?", options:["3","4","code"], correctIndex:1, explain:".length telt de tekens. c, o, d en e zijn samen 4 tekens." },
  { id:"lijst-index", title:"Kies uit een lijst", code:"const n = ['Sam','Amina']; console.log(n[0]);", question:"Wat verschijnt er?", options:["Sam","Amina","undefined"], correctIndex:0, explain:"Arrays beginnen bij index 0. Het eerste item is Sam." },
  { id:"if-groter", title:"Beslissen", code:"let x = 5; if (x > 3) { console.log('groot'); }", question:"Wat verschijnt er?", options:["groot","klein","niets"], correctIndex:0, explain:"5 is groter dan 3, dus de if-tekst wordt getoond." },
  { id:"while-twee", title:"Herhalen", code:"let i = 0; while (i < 2) { console.log(i); i++; }", question:"Wat verschijnt er?", options:["0 1","1 2","0 1 2"], correctIndex:0, explain:"De lus stopt zodra i niet meer kleiner is dan 2." },
  { id:"object", title:"Eigenschap lezen", code:"const p = {naam:'Sam'}; console.log(p.naam);", question:"Wat verschijnt er?", options:["Sam","naam","undefined"], correctIndex:0, explain:"p.naam leest de eigenschap naam uit het object." },
  { id:"macht", title:"Macht", code:"console.log(2 ** 3)", question:"Wat verschijnt er?", options:["6","8","9"], correctIndex:1, explain:"** is macht: 2 tot de 3e macht is 8." },
  { id:"delen-zonder-rest", title:"Delen", code:"console.log(7 % 3)", question:"Wat verschijnt er?", options:["2","1","3"], correctIndex:1, explain:"% geeft de rest. 7 gedeeld door 3 laat rest 1." },
  { id:"functie-return", title:"Functie", code:"function dubbel(n){ return n*2; } console.log(dubbel(4));", question:"Wat verschijnt er?", options:["4","8","undefined"], correctIndex:1, explain:"return geeft 4*2 = 8 terug." },
  { id:"en-of", title:"Logica", code:"console.log(true && false)", question:"Wat verschijnt er?", options:["true","false","1"], correctIndex:1, explain:"&& is alleen waar als beide waar zijn." },
  { id:"lijst-push", title:"Toevoegen", code:"const a=[1]; a.push(2); console.log(a.length);", question:"Wat verschijnt er?", options:["1","2","3"], correctIndex:1, explain:"push voegt 2 toe, dus de lengte wordt 2." },
  { id:"hoofdletters", title:"Tekst", code:"console.log('hallo'.toUpperCase())", question:"Wat verschijnt er?", options:["hallo","HALLO","Hallo"], correctIndex:1, explain:"toUpperCase maakt alle letters hoofdletters." },
  { id:"sorteren", title:"Sorteren", code:"console.log([3,1,2].sort())", question:"Wat verschijnt er?", options:["1,2,3","3,1,2","2,1,3"], correctIndex:0, explain:"sort() zet de getallen in volgorde." },
  { id:"template", title:"Template string", code:"const n='Sam'; console.log('Hallo ' + n)", question:"Wat verschijnt er?", options:["Hallo n","Hallo Sam","Foutmelding"], correctIndex:1, explain:"Met + plak je de tekst en de waarde van de variabele aan elkaar." },
  { id:"rest", title:"Modulo", code:"console.log(10 % 5)", question:"Wat verschijnt er?", options:["0","1","5"], correctIndex:0, explain:"10 is precies deelbaar door 5, dus de rest is 0." },
  { id:"commentaar", title:"Commentaar", code:"// console.log('hallo')\nconsole.log('hoi')", question:"Wat verschijnt er?", options:["hallo","hoi","hallo hoi"], correctIndex:1, explain:"Regels na // worden genegeerd." }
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
