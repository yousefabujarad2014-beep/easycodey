/* Bug-jacht: korte, gecureerde stukjes code met precies één duidelijke fout.
   De leerling voert de code uit, vergelijkt de uitvoer met wat er moest komen,
   vraagt eventueel een hint en bekijkt daarna de oplossing. */

export const BUG_HUNT = [
  {
    id: "tekst-en-getal",
    duel: {
      question: "Wat is de fout?",
      options: [
        "Het getal wordt niet omgezet naar tekst.",
        "De variabele score bestaat niet.",
        "print() kan alleen getallen tonen.",
      ]
    },
    title: "De score die niet opgeteld wordt",
    emoji: "🔢",
    level: "Beginner",
    intro: "Dit programma wil de score tonen, maar Python weigert. Voer het uit en kijk naar de fout.",
    broken: `score = 10
print("Score: " + score)`,
    expected: "Score: 10",
    hint: "Je plakt tekst aan een getal vast met +. Python wil dan twee stukjes tekst. Maak van het getal eerst tekst met str().",
    fix: `score = 10
print("Score: " + str(score))`,
    explanation: "Met + voeg je twee teksten samen. str(score) maakt van het getal 10 de tekst \"10\"."
  },
  {
    id: "range-einde",
    duel: {
      question: "Wat is de fout?",
      options: [
        "range() stopt net vóór het tweede getal.",
        "De lus print alleen de eerste waarde.",
        "Er ontbreekt een variabele in de lus.",
      ]
    },
    title: "Eén getal te weinig",
    emoji: "🔁",
    level: "Beginner",
    intro: "De bedoeling is om 1 tot en met 5 te tonen. Er ontbreekt steeds één getal.",
    broken: `for getal in range(1, 5):
    print(getal)`,
    expected: "1\n2\n3\n4\n5",
    hint: "range(1, 5) stopt vóór 5. Het tweede getal is niet meegeteld.",
    fix: `for getal in range(1, 6):
    print(getal)`,
    explanation: "range(start, stop) telt tot en met stop - 1. Wil je tot 5, gebruik dan range(1, 6)."
  },
  {
    id: "enkele-is",
    duel: {
      question: "Wat is de fout?",
      options: [
        "Er staat één = in plaats van ==.",
        "De variabele score heeft de verkeerde naam.",
        "print() hoort buiten de if te staan.",
      ]
    },
    title: "De vergelijking die niet klopt",
    emoji: "⚖️",
    level: "Beginner",
    intro: "Het programma moet vertellen of de score hoog genoeg is. Python stopt meteen met een fout.",
    broken: `score = 10
if score = 10:
    print("Geslaagd")`,
    expected: "Geslaagd",
    hint: "In een if vergelijk je met twee gelijktekens. Eén gelijkteken maakt een variabele.",
    fix: `score = 10
if score == 10:
    print("Geslaagd")`,
    explanation: "= betekent 'bewaar deze waarde'. == betekent 'is dit gelijk aan elkaar?'."
  },
  {
    id: "hoofdletter-sleutel",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De sleutel heeft een hoofdletter: Naam in plaats van naam.",
        "De dictionary is leeg.",
        "print() kan geen dictionary tonen.",
      ]
    },
    title: "De sleutel met een hoofdletter",
    emoji: "🔑",
    level: "Beginner",
    intro: "De naam staat in de dictionary, maar Python vindt hem niet. Let goed op hoofdletters.",
    broken: `persoon = {"naam": "Mila"}
print(persoon["Naam"])`,
    expected: "Mila",
    hint: "Sleutels zijn hoofdlettergevoelig. \"naam\" en \"Naam\" zijn twee verschillende sleutels.",
    fix: `persoon = {"naam": "Mila"}
print(persoon["naam"])`,
    explanation: "Gebruik precies dezelfde sleutel als bij het maken van de dictionary."
  },
  {
    id: "vergeten-return",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De functie mist return.",
        "De optelling a + b is verkeerd.",
        "print() hoort binnen de functie te staan.",
      ]
    },
    title: "De functie die niets teruggeeft",
    emoji: "📦",
    level: "Gemiddeld",
    intro: "De functie rekent goed, maar de uitvoer is None. Ontdek waarom.",
    broken: `def optellen(a, b):
    resultaat = a + b

print(optellen(2, 3))`,
    expected: "5",
    hint: "Een functie moet het resultaat teruggeven met return. Alleen berekenen is niet genoeg.",
    fix: `def optellen(a, b):
    resultaat = a + b
    return resultaat

print(optellen(2, 3))`,
    explanation: "Zonder return geeft een functie None terug. Met return stuur je de waarde naar de plek waar je de functie aanroept."
  },
  {
    id: "lijst-index",
    duel: {
      question: "Wat is de fout?",
      options: [
        "Index 3 bestaat niet; de lijst heeft indexen 0, 1 en 2.",
        "De lijst heeft te weinig kleuren.",
        "print() telt vanaf 1.",
      ]
    },
    title: "Voorbij het einde van de lijst",
    emoji: "📋",
    level: "Beginner",
    intro: "De lijst heeft drie kleuren. Toch geeft Python een fout. Tel de posities mee vanaf nul.",
    broken: `kleuren = ["rood", "groen", "blauw"]
print(kleuren[3])`,
    expected: "blauw",
    hint: "De eerste plek is 0, de tweede 1 en de derde 2. Index 3 bestaat niet in een lijst van drie.",
    fix: `kleuren = ["rood", "groen", "blauw"]
print(kleuren[2])`,
    explanation: "Bij een lijst van drie items zijn de geldige indexen 0, 1 en 2."
  },
  {
    id: "inspringen",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De regel binnen de functie is niet ingesprongen.",
        "De functienaam hallo is gereserveerd.",
        "Er ontbreekt een dubbele punt.",
      ]
    },
    title: "De regel die buiten de functie valt",
    emoji: "↪️",
    level: "Beginner",
    intro: "De functie zou Hallo moeten tonen, maar Python klaagt over de inspringing.",
    broken: `def hallo():
print("Hallo")`,
    expected: "Hallo",
    hint: "Alles wat bij de functie hoort, staat vier spaties verder naar rechts.",
    fix: `def hallo():
    print("Hallo")`,
    explanation: "De regel binnen de functie moet ingesprongen staan. Vier spaties is de duidelijke gewoonte."
  },
  {
    id: "verkeerde-methode",
    duel: {
      question: "Wat is de fout?",
      options: [
        "De methode heet upper(), niet uppercase().",
        "Tekst kan niet in hoofdletters.",
        "Je moet print() vervangen.",
      ]
    },
    title: "De methode die niet bestaat",
    emoji: "🔤",
    level: "Gemiddeld",
    intro: "Je wilt tekst in hoofdletters tonen. Python kent de methode niet.",
    broken: `tekst = "easycodey"
print(tekst.uppercase())`,
    expected: "EASYCODEY",
    hint: "De juiste methode voor hoofdletters is upper(), niet uppercase().",
    fix: `tekst = "easycodey"
print(tekst.upper())`,
    explanation: "upper() geeft een nieuwe tekst met alle letters in hoofdletters."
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
