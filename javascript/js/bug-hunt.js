/* Bug-jacht: korte, gecureerde stukjes JavaScript met precies één duidelijke fout.
   De leerling voert de code uit, vergelijkt de uitvoer met wat er moest komen,
   vraagt eventueel een hint en bekijkt daarna de oplossing. */

export const BUG_HUNT = [
  {
    id: "tekst-en-variabele",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De variabelenaam staat tussen aanhalingstekens, dus JavaScript ziet het als tekst.",
        "console.log() kan geen tekst tonen.",
        "De variabele score bestaat niet."
      ]
    },
    title: "De score die tekst werd",
    emoji: "🔤",
    level: "Beginner",
    intro: "Dit programma wil de score tonen, maar de uitvoer klopt niet. Voer het uit en vergelijk.",
    broken: `let score = 10;
console.log("Score: " + "score");`,
    expected: "Score: 10",
    hint: "Kijk goed naar wat er na de + staat. Staat daar de variabele score of de tekst \"score\"?",
    fix: `let score = 10;
console.log("Score: " + score);`,
    explanation: "Door aanhalingstekens rond score te zetten, maakt JavaScript er gewone tekst van. Zonder aanhalingstekens gebruik je de waarde van de variabele."
  },
  {
    id: "lus-telt-te-kort",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De lus stopt bij 4 omdat de voorwaarde i < 5 gebruikt.",
        "De lus begint bij het verkeerde getal.",
        "console.log() mag niet in een for-lus staan."
      ]
    },
    title: "Eén getal te weinig",
    emoji: "🔢",
    level: "Beginner",
    intro: "De bedoeling is om 1 tot en met 5 te tonen. Er ontbreekt één getal.",
    broken: `for (let i = 1; i < 5; i++) {
  console.log(i);
}`,
    expected: "1\n2\n3\n4\n5",
    hint: "Met i < 5 stopt de lus zodra i gelijk is aan 5. Wat moet je gebruiken als 5 ook mee moet?",
    fix: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
    explanation: "De voorwaarde i < 5 is waar voor 1, 2, 3 en 4, maar niet voor 5. Met i <= 5 telt 5 ook mee."
  },
  {
    id: "toewijzing-in-if",
    duel: {
      question: "Wat is de fout?",
      options: [
        "Er staat één = in plaats van ===, waardoor de waarde wordt toegewezen.",
        "De variabele score heeft de verkeerde naam.",
        "Een if-statement mag geen getallen vergelijken."
      ]
    },
    title: "De vergelijking die toewijst",
    emoji: "⚖️",
    level: "Beginner",
    intro: "Dit programma moet 'Nog niet' tonen, maar het zegt 'Geslaagd'. Voer het uit en kijk goed.",
    broken: `let score = 3;
if (score = 10) {
  console.log("Geslaagd");
} else {
  console.log("Nog niet");
}`,
    expected: "Nog niet",
    hint: "Eén = geeft een nieuwe waarde aan een variabele. Om te vergelijken gebruik je ===.",
    fix: `let score = 3;
if (score === 10) {
  console.log("Geslaagd");
} else {
  console.log("Nog niet");
}`,
    explanation: "Met = zet je score op 10. Met === controleer je of score gelijk is aan 10. Omdat score 3 is, is de vergelijking onwaar."
  },
  {
    id: "verkeerde-index",
    duel: {
      question: "Wat is de fout?",
      options: [
        "Index 3 bestaat niet; in een lijst van drie items zijn de indexen 0, 1 en 2.",
        "De lijst heeft te weinig kleuren.",
        "console.log() kan geen lijst-item tonen."
      ]
    },
    title: "Voorbij het einde van de lijst",
    emoji: "📋",
    level: "Beginner",
    intro: "De lijst heeft drie kleuren. Toch komt er niet 'blauw' uit. Tel de posities mee vanaf nul.",
    broken: `const kleuren = ["rood", "groen", "blauw"];
console.log(kleuren[3]);`,
    expected: "blauw",
    hint: "De eerste plek is 0, de tweede 1 en de derde 2. Welke index hoort dus bij 'blauw'?",
    fix: `const kleuren = ["rood", "groen", "blauw"];
console.log(kleuren[2]);`,
    explanation: "JavaScript telt in arrays vanaf 0. 'rood' staat op 0, 'groen' op 1 en 'blauw' op 2."
  },
  {
    id: "vergeten-return",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De functie mist een return, dus ze geeft niets terug.",
        "De optelling a + b is verkeerd.",
        "console.log() hoort binnen de functie te staan."
      ]
    },
    title: "De functie die niets teruggeeft",
    emoji: "📦",
    level: "Gemiddeld",
    intro: "De functie rekent het antwoord uit, maar de uitvoer is undefined. Ontdek waarom.",
    broken: `function optellen(a, b) {
  const resultaat = a + b;
}

console.log(optellen(2, 3));`,
    expected: "5",
    hint: "Een functie moet het resultaat teruggeven met return. Alleen berekenen is niet genoeg.",
    fix: `function optellen(a, b) {
  const resultaat = a + b;
  return resultaat;
}

console.log(optellen(2, 3));`,
    explanation: "Zonder return geeft een functie undefined terug. Met return stuur je de waarde naar de plek waar je de functie aanroept."
  },
  {
    id: "hoofdletter-eigenschap",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De eigenschap heet naam met kleine letter, niet Naam met hoofdletter.",
        "Het object is leeg.",
        "console.log() kan geen object-eigenschap tonen."
      ]
    },
    title: "De eigenschap met een hoofdletter",
    emoji: "🔎",
    level: "Beginner",
    intro: "De naam staat in het object, maar JavaScript vindt hem niet. Let goed op hoofdletters.",
    broken: `const persoon = { naam: "Mila" };
console.log(persoon.Naam);`,
    expected: "Mila",
    hint: "Eigenschapsnamen zijn hoofdlettergevoelig. naam en Naam zijn twee verschillende namen.",
    fix: `const persoon = { naam: "Mila" };
console.log(persoon.naam);`,
    explanation: "Gebruik precies dezelfde naam als in het object. Omdat de eigenschap naam heet, moet je ook persoon.naam gebruiken."
  },
  {
    id: "break-te-vroeg",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De break staat te vroeg, waardoor de lus meteen stopt.",
        "De while-voorwaarde is verkeerd.",
        "De teller moet bij 0 beginnen."
      ]
    },
    title: "De lus die meteen stopt",
    emoji: "🛑",
    level: "Gemiddeld",
    intro: "Dit programma zou 1, 2 en 3 moeten tonen. Maar er verschijnt niets. Waar gaat het mis?",
    broken: `let teller = 1;
while (true) {
  break;
  console.log(teller);
  teller = teller + 1;
  if (teller > 3) {
    break;
  }
}`,
    expected: "1\n2\n3",
    hint: "Lees de lus van boven naar beneden. Wat gebeurt er op de allereerste regel binnen de lus?",
    fix: `let teller = 1;
while (true) {
  console.log(teller);
  teller = teller + 1;
  if (teller > 3) {
    break;
  }
}`,
    explanation: "break stopt de lus meteen. Omdat break als eerste stond, werd de lus al gestopt voordat console.log kon draaien. De break moet pas komen als teller groter is dan 3."
  },
  {
    id: "waarde-overschreven",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De regel 'punten = 5' overschrijft de waarde voordat er 1 bij wordt opgeteld.",
        "De variabele punten mag niet met let worden gemaakt.",
        "console.log() kan geen berekening tonen."
      ]
    },
    title: "De waarde die per ongeluk wordt overschreven",
    emoji: "🧮",
    level: "Beginner",
    intro: "Dit programma zou Punten: 1 moeten tonen. Maar er komt een ander getal uit.",
    broken: `let punten = 0;
punten = 5;
punten += 1;
console.log("Punten: " + punten);`,
    expected: "Punten: 1",
    hint: "Kijk naar de volgorde van de regels. Welke regel maakt de vorige waarde kapot?",
    fix: `let punten = 0;
punten += 1;
console.log("Punten: " + punten);`,
    explanation: "De regel punten = 5 zet de waarde op 5 en maakt de eerdere 0 ongedaan. Daarna wordt er 1 bij opgeteld en krijg je 6. Door de verkeerde regel weg te halen, blijft punten += 1 bij 0 optellen."
  }
];

export function findBug(id) {
  return BUG_HUNT.find((bug) => bug.id === id) || null;
}

export function normalizeOutput(value) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function outputMatches(actual, expected) {
  return normalizeOutput(actual) === normalizeOutput(expected);
}
