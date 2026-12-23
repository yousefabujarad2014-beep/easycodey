/* Dagelijkse JavaScript-uitdaging.
   Elke lokale dag krijgt precies één puzzel. De volgorde is vast, dus iedereen
   die dezelfde dag opent ziet dezelfde opgave. Er is geen server nodig: de
   datum bepaalt de index. Antwoorden en de reeks bewaart de app per profiel. */

export const DAILY_PUZZLES = [
  {
    id: "rekenvolgorde",
    title: "Rekenvolgorde",
    code: "console.log(3 * 4 + 2);",
    question: "Wat verschijnt er?",
    options: ["14", "18", "20"],
    correctIndex: 0,
    explain: "JavaScript doet eerst 3 * 4 = 12 en telt daarna 2 op. Het antwoord is 14."
  },
  {
    id: "tekst-plakken",
    title: "Tekst aan elkaar",
    code: 'console.log("Java" + "Script");',
    question: "Wat verschijnt er?",
    options: ["Java Script", "JavaScript", "Foutmelding"],
    correctIndex: 1,
    explain: "Met + plak je twee teksten aan elkaar. Samen wordt dat JavaScript."
  },
  {
    id: "for-drie",
    title: "Tellen met een for-lus",
    code: "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
    question: "Wat verschijnt er?",
    options: ["1 2 3", "0 1 2", "0 1 2 3"],
    correctIndex: 1,
    explain: "De lus begint bij 0 en gaat door zolang i kleiner is dan 3. Je krijgt dus 0, 1 en 2."
  },
  {
    id: "lengte-tekst",
    title: "Hoe lang is de tekst?",
    code: 'console.log("code".length);',
    question: "Wat verschijnt er?",
    options: ["3", "4", "code"],
    correctIndex: 1,
    explain: ".length telt de tekens. c, o, d en e zijn samen 4 tekens."
  },
  {
    id: "lijst-index",
    title: "Kies uit een lijst",
    code: 'const kleuren = ["rood", "groen", "blauw"];\nconsole.log(kleuren[1]);',
    question: "Wat verschijnt er?",
    options: ["rood", "groen", "blauw"],
    correctIndex: 1,
    explain: "Een array begint bij index 0. Index 1 is dus het tweede element: groen."
  },
  {
    id: "if-groter",
    title: "Als het groter is",
    code: 'let x = 7;\nif (x > 5) {\n  console.log("groot");\n}',
    question: "Wat verschijnt er?",
    options: ["groot", "klein", "Niets"],
    correctIndex: 0,
    explain: "7 is groter dan 5, dus de code binnen de if wordt uitgevoerd."
  },
  {
    id: "while-twee",
    title: "De while-lus",
    code: "let i = 0;\nwhile (i < 2) {\n  console.log(i);\n  i = i + 1;\n}",
    question: "Wat verschijnt er?",
    options: ["0 en 1", "1 en 2", "Eindeloos 0"],
    correctIndex: 0,
    explain: "De lus begint bij 0, toont 0, wordt 1, toont 1 en stopt daarna omdat i niet meer kleiner is dan 2."
  },
  {
    id: "object-opzoeken",
    title: "Opzoeken in een object",
    code: 'const leeftijd = { Mila: 11 };\nconsole.log(leeftijd["Mila"]);',
    question: "Wat verschijnt er?",
    options: ["Mila", "11", "Foutmelding"],
    correctIndex: 1,
    explain: "Met de sleutel \"Mila\" vraag je de waarde op. Die waarde is 11."
  },
  {
    id: "macht",
    title: "Machten",
    code: "console.log(2 ** 3);",
    question: "Wat verschijnt er?",
    options: ["6", "8", "9"],
    correctIndex: 1,
    explain: "** betekent tot de macht. 2 * 2 * 2 = 8."
  },
  {
    id: "delen-afronden",
    title: "Delen en afronden",
    code: "console.log(Math.floor(7 / 2));",
    question: "Wat verschijnt er?",
    options: ["3", "3.5", "4"],
    correctIndex: 0,
    explain: "7 / 2 is 3.5. Math.floor() rondt naar beneden af, dus je krijgt 3."
  },
  {
    id: "functie-return",
    title: "Een functie met return",
    code: "function dubbel(n) {\n  return n * 2;\n}\n\nconsole.log(dubbel(4));",
    question: "Wat verschijnt er?",
    options: ["4", "6", "8"],
    correctIndex: 2,
    explain: "De functie krijgt 4, doet 4 * 2 en geeft 8 terug."
  },
  {
    id: "en-operator",
    title: "En (&&)",
    code: "console.log(5 > 3 && 2 > 4);",
    question: "Wat verschijnt er?",
    options: ["true", "false", "Foutmelding"],
    correctIndex: 1,
    explain: "5 > 3 klopt, maar 2 > 4 niet. Met && moeten allebei de voorwaarden kloppen, dus het resultaat is false."
  },
  {
    id: "array-push",
    title: "Iets toevoegen aan een array",
    code: "const getallen = [1];\ngetallen.push(2);\nconsole.log(getallen.length);",
    question: "Wat verschijnt er?",
    options: ["1", "2", "3"],
    correctIndex: 1,
    explain: "push(2) voegt één element toe. De array heeft daarna 2 elementen."
  },
  {
    id: "hoofdletters",
    title: "Alles in hoofdletters",
    code: 'console.log("easy".toUpperCase());',
    question: "Wat verschijnt er?",
    options: ["easy", "Easy", "EASY"],
    correctIndex: 2,
    explain: "toUpperCase() maakt alle letters hoofdletters: EASY."
  },
  {
    id: "sorteren",
    title: "Een array sorteren",
    code: "const nummers = [3, 1, 2];\nnummers.sort();\nconsole.log(nummers[0]);",
    question: "Wat verschijnt er?",
    options: ["3", "1", "2"],
    correctIndex: 1,
    explain: "sort() zet de getallen op volgorde van klein naar groot. Het eerste element (index 0) is daarna 1."
  },
  {
    id: "template-literal",
    title: "Een template literal",
    code: "const naam = \"Sam\";\nconsole.log(`Hoi ${naam}`);",
    question: "Wat verschijnt er?",
    options: ["Hoi naam", "Hoi Sam", "Hoi ${naam}"],
    correctIndex: 1,
    explain: "Met backticks (`) en ${...} vul je de waarde van een variabele in de tekst in. Daardoor wordt {naam} vervangen door Sam."
  },
  {
    id: "rest",
    title: "De rest na delen",
    code: "console.log(10 % 3);",
    question: "Wat verschijnt er?",
    options: ["1", "3", "3.33"],
    correctIndex: 0,
    explain: "% geeft de rest. 10 gedeeld door 3 is 3 met rest 1."
  },
  {
    id: "commentaar",
    title: "Commentaar",
    code: '// console.log("hallo");\nconsole.log("dag");',
    question: "Wat verschijnt er?",
    options: ["hallo", "dag", "hallo en dag"],
    correctIndex: 1,
    explain: "Een regel die met // begint is commentaar. JavaScript slaat die regel over."
  }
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
