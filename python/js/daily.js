/* Dagelijkse Python-uitdaging.
   Elke lokale dag krijgt precies één puzzel. De volgorde is vast, dus iedereen
   die dezelfde dag opent ziet dezelfde opgave. Er is geen server nodig: de
   datum bepaalt de index. Antwoorden en de reeks bewaart de app per profiel. */

export const DAILY_PUZZLES = [
  {
    id: "rekenvolgorde",
    title: "Rekenvolgorde",
    code: "print(3 * 4 + 2)",
    question: "Wat verschijnt er?",
    options: ["14", "18", "20"],
    correctIndex: 0,
    explain: "Python doet eerst 3 * 4 = 12 en telt daarna 2 op. Het antwoord is 14."
  },
  {
    id: "tekst-plakken",
    title: "Tekst aan elkaar",
    code: 'print("Py" + "thon")',
    question: "Wat verschijnt er?",
    options: ["Py thon", "Python", "Foutmelding"],
    correctIndex: 1,
    explain: "Met + plak je twee teksten aan elkaar. Samen wordt dat Python."
  },
  {
    id: "range-drie",
    title: "Tellen met range",
    code: "for i in range(3):\n    print(i)",
    question: "Wat verschijnt er?",
    options: ["1 2 3", "0 1 2", "0 1 2 3"],
    correctIndex: 1,
    explain: "range(3) geeft 0, 1 en 2. Het getal 3 zelf zit er niet bij."
  },
  {
    id: "lengte-tekst",
    title: "Hoe lang is de tekst?",
    code: 'print(len("code"))',
    question: "Wat verschijnt er?",
    options: ["3", "4", "code"],
    correctIndex: 1,
    explain: "len() telt de tekens. c, o, d en e zijn samen 4 tekens."
  },
  {
    id: "lijst-index",
    title: "Kies uit een lijst",
    code: 'kleuren = ["rood", "groen", "blauw"]\nprint(kleuren[1])',
    question: "Wat verschijnt er?",
    options: ["rood", "groen", "blauw"],
    correctIndex: 1,
    explain: "Een lijst begint bij index 0. Index 1 is dus het tweede element: groen."
  },
  {
    id: "if-groter",
    title: "Als het groter is",
    code: 'x = 7\nif x > 5:\n    print("groot")',
    question: "Wat verschijnt er?",
    options: ["groot", "klein", "Niets"],
    correctIndex: 0,
    explain: "7 is groter dan 5, dus de code binnen de if wordt uitgevoerd."
  },
  {
    id: "while-twee",
    title: "De while-lus",
    code: "i = 0\nwhile i < 2:\n    print(i)\n    i = i + 1",
    question: "Wat verschijnt er?",
    options: ["0 en 1", "1 en 2", "Eindeloos 0"],
    correctIndex: 0,
    explain: "De lus begint bij 0, print 0, wordt 1, print 1 en stopt daarna."
  },
  {
    id: "dictionary",
    title: "Opzoeken in een dictionary",
    code: 'leeftijd = {"Mila": 11}\nprint(leeftijd["Mila"])',
    question: "Wat verschijnt er?",
    options: ["Mila", "11", "Foutmelding"],
    correctIndex: 1,
    explain: 'Met de sleutel "Mila" vraag je de waarde op. Die waarde is 11.'
  },
  {
    id: "macht",
    title: "Machten",
    code: "print(2 ** 3)",
    question: "Wat verschijnt er?",
    options: ["6", "8", "9"],
    correctIndex: 1,
    explain: "** betekent tot de macht. 2 * 2 * 2 = 8."
  },
  {
    id: "delen-zonder-rest",
    title: "Delen zonder rest",
    code: "print(7 // 2)",
    question: "Wat verschijnt er?",
    options: ["3", "3.5", "4"],
    correctIndex: 0,
    explain: "// deelt en gooit de rest weg. 7 // 2 is 3."
  },
  {
    id: "functie-return",
    title: "Een functie met return",
    code: "def dubbel(n):\n    return n * 2\n\nprint(dubbel(4))",
    question: "Wat verschijnt er?",
    options: ["4", "6", "8"],
    correctIndex: 2,
    explain: "De functie krijgt 4, doet 4 * 2 en geeft 8 terug."
  },
  {
    id: "en-of",
    title: "En, of",
    code: "print(5 > 3 and 2 > 4)",
    question: "Wat verschijnt er?",
    options: ["True", "False", "Foutmelding"],
    correctIndex: 1,
    explain: "5 > 3 klopt, maar 2 > 4 niet. Met and moet allebei kloppen, dus False."
  },
  {
    id: "lijst-append",
    title: "Iets toevoegen aan een lijst",
    code: "getallen = [1]\ngetallen.append(2)\nprint(len(getallen))",
    question: "Wat verschijnt er?",
    options: ["1", "2", "3"],
    correctIndex: 1,
    explain: "append(2) voegt er één getal aan toe. De lijst heeft daarna 2 elementen."
  },
  {
    id: "hoofdletters",
    title: "Alles in hoofdletters",
    code: 'print("easy".upper())',
    question: "Wat verschijnt er?",
    options: ["easy", "Easy", "EASY"],
    correctIndex: 2,
    explain: "upper() maakt alle letters hoofdletters: EASY."
  },
  {
    id: "sorteren",
    title: "Een lijst sorteren",
    code: "print(sorted([3, 1, 2]))",
    question: "Wat verschijnt er?",
    options: ["[3, 1, 2]", "[1, 2, 3]", "[1, 2]"],
    correctIndex: 1,
    explain: "sorted() zet de getallen van klein naar groot: [1, 2, 3]."
  },
  {
    id: "f-string",
    title: "Een f-string",
    code: 'naam = "Sam"\nprint(f"Hoi {naam}")',
    question: "Wat verschijnt er?",
    options: ["Hoi naam", "Hoi Sam", "Hoi {Sam}"],
    correctIndex: 1,
    explain: "De f voor de tekst zorgt dat {naam} wordt vervangen door Sam."
  },
  {
    id: "rest",
    title: "De rest na delen",
    code: "print(10 % 3)",
    question: "Wat verschijnt er?",
    options: ["1", "3", "3.33"],
    correctIndex: 0,
    explain: "% geeft de rest. 10 gedeeld door 3 is 3 met rest 1."
  },
  {
    id: "commentaar",
    title: "Commentaar",
    code: "# print(\"hallo\")\nprint(\"dag\")",
    question: "Wat verschijnt er?",
    options: ["hallo", "dag", "hallo en dag"],
    correctIndex: 1,
    explain: "Een regel die met # begint is commentaar. Python slaat hem over."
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
