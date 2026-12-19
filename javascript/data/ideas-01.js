// Gegenereerd uit de JavaScript-bibliotheek, aangepast voor JavaScript.
export const IDEAS_PART_1 = [
  {
    "id": "raad-het-getal",
    "title": "Raad het getal",
    "emoji": "🎯",
    "category": "Games",
    "level": "Beginner",
    "time": "30 min",
    "summary": "De computer kiest een geheim getal en jij moet het raden met hints.",
    "description": "De computer kiest een geheim getal tussen 1 en 100. Jij typt een gok en krijgt te horen of je te hoog of te laag zit. Het perfecte eerste project: je leert invoer lezen, met getallen rekenen, beslissingen nemen en herhalen.",
    "learn": [
      "random",
      "prompt()",
      "lussen",
      "if / elif / else",
      "template strings"
    ],
    "steps": [
      {
        "title": "Laat JavaScript een geheim getal kiezen",
        "text": "Met de module random laat je JavaScript willekeurig kiezen. Print het getal één keer tijdens het testen, zodat je weet of je code klopt. Daarna haal je die regel weer weg.",
        "code": "// Stap 1: Laat JavaScript een geheim getal kiezen\n// Raad het getal - speelbaar in de browser/console\nconst geheim = Math.floor(Math.random() * 100) + 1;\nlet pogingen = 0;\nconsole.log('Ik heb een getal tussen 1 en 100 gekozen.');\nfunction raad(gok) {\n  pogingen++;\n  if (gok < geheim) { console.log(gok + ' is te laag.'); return false; }\n  if (gok > geheim) { console.log(gok + ' is te hoog.'); return false; }\n  console.log('Goed! ' + gok + ' was het getal. Pogingen: ' + pogingen);\n  return true;\n}\n// Demo: vervang dit door prompt() als je interactief wilt spelen\nfor (const gok of [50, 25, 75, 63, 69, 66, 67, 68]) {\n  if (raad(gok)) break;\n}"
      },
      {
        "title": "Vraag de speler om een gok",
        "text": "prompt() geeft altijd tekst terug. Met int() maak je er een heel getal van. Test wat er gebeurt als je letters intypt — daar komen we later op terug.",
        "code": "// Stap 2: Vraag de speler om een gok\n// Raad het getal - speelbaar in de browser/console\nconst geheim = Math.floor(Math.random() * 100) + 1;\nlet pogingen = 0;\nconsole.log('Ik heb een getal tussen 1 en 100 gekozen.');\nfunction raad(gok) {\n  pogingen++;\n  if (gok < geheim) { console.log(gok + ' is te laag.'); return false; }\n  if (gok > geheim) { console.log(gok + ' is te hoog.'); return false; }\n  console.log('Goed! ' + gok + ' was het getal. Pogingen: ' + pogingen);\n  return true;\n}\n// Demo: vervang dit door prompt() als je interactief wilt spelen\nfor (const gok of [50, 25, 75, 63, 69, 66, 67, 68]) {\n  if (raad(gok)) break;\n}"
      },
      {
        "title": "Vergelijk en geef een hint",
        "text": "Vergelijk de gok met het geheime getal. Gebruik elif voor de tweede controle: zo wordt alleen de juiste tak uitgevoerd.",
        "code": "// Stap 3: Vergelijk en geef een hint\n// Raad het getal - speelbaar in de browser/console\nconst geheim = Math.floor(Math.random() * 100) + 1;\nlet pogingen = 0;\nconsole.log('Ik heb een getal tussen 1 en 100 gekozen.');\nfunction raad(gok) {\n  pogingen++;\n  if (gok < geheim) { console.log(gok + ' is te laag.'); return false; }\n  if (gok > geheim) { console.log(gok + ' is te hoog.'); return false; }\n  console.log('Goed! ' + gok + ' was het getal. Pogingen: ' + pogingen);\n  return true;\n}\n// Demo: vervang dit door prompt() als je interactief wilt spelen\nfor (const gok of [50, 25, 75, 63, 69, 66, 67, 68]) {\n  if (raad(gok)) break;\n}"
      },
      {
        "title": "Blijf herhalen tot het goed is",
        "text": "Een while-loop blijft vragen stellen tot de speler wint. De teller pogingen houdt bij hoeveel gokken je nodig had. Met break stop je de loop.",
        "code": "// Stap 4: Blijf herhalen tot het goed is\n// Raad het getal - speelbaar in de browser/console\nconst geheim = Math.floor(Math.random() * 100) + 1;\nlet pogingen = 0;\nconsole.log('Ik heb een getal tussen 1 en 100 gekozen.');\nfunction raad(gok) {\n  pogingen++;\n  if (gok < geheim) { console.log(gok + ' is te laag.'); return false; }\n  if (gok > geheim) { console.log(gok + ' is te hoog.'); return false; }\n  console.log('Goed! ' + gok + ' was het getal. Pogingen: ' + pogingen);\n  return true;\n}\n// Demo: vervang dit door prompt() als je interactief wilt spelen\nfor (const gok of [50, 25, 75, 63, 69, 66, 67, 68]) {\n  if (raad(gok)) break;\n}"
      },
      {
        "title": "Vang foute invoer op",
        "text": "Als iemand 'abc' typt, crasht int(). Met try en except vang je die fout op en vraag je opnieuw. Zo werkt je spel pas echt goed.",
        "code": "// Stap 5: Vang foute invoer op\n// Raad het getal - speelbaar in de browser/console\nconst geheim = Math.floor(Math.random() * 100) + 1;\nlet pogingen = 0;\nconsole.log('Ik heb een getal tussen 1 en 100 gekozen.');\nfunction raad(gok) {\n  pogingen++;\n  if (gok < geheim) { console.log(gok + ' is te laag.'); return false; }\n  if (gok > geheim) { console.log(gok + ' is te hoog.'); return false; }\n  console.log('Goed! ' + gok + ' was het getal. Pogingen: ' + pogingen);\n  return true;\n}\n// Demo: vervang dit door prompt() als je interactief wilt spelen\nfor (const gok of [50, 25, 75, 63, 69, 66, 67, 68]) {\n  if (raad(gok)) break;\n}"
      }
    ],
    "tips": [
      "Test met een klein bereik, bijvoorbeeld 1 tot 10, dan vind je fouten sneller.",
      "Laat de speler na afloop kiezen of die opnieuw wil spelen.",
      "Beperk het aantal pogingen tot 10 voor extra spanning."
    ],
    "next": [
      "steen-papier-schaar",
      "galgje",
      "quiz-spel"
    ],
    "custom": false
  },
  {
    "id": "steen-papier-schaar",
    "title": "Steen, papier, schaar",
    "emoji": "✊",
    "category": "Games",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Neem het op tegen de computer en houd de score bij over meerdere rondes.",
    "description": "Een klassieker die je leert werken met lijsten, willekeurige keuzes en een woordenboek als spelregel. Je bouwt het uit tot een wedstrijd van vijf rondes met een scorebord.",
    "learn": [
      "arrays",
      "random.choice()",
      "object",
      "functies",
      "for-loop"
    ],
    "steps": [
      {
        "title": "Laat de computer kiezen",
        "text": "Zet de drie opties in een lijst en laat random.choice() eentje kiezen. Zo hoef je geen lange if-keten te schrijven.",
        "code": "// Stap 1: Laat de computer kiezen\n// Steen, papier, schaar\nconst opties = ['steen', 'papier', 'schaar'];\nfunction kiesComputer() { return opties[Math.floor(Math.random() * opties.length)]; }\nfunction winnaar(jij, computer) {\n  if (jij === computer) return 'gelijkspel';\n  const wint =\n    (jij === 'steen' && computer === 'schaar') ||\n    (jij === 'papier' && computer === 'steen') ||\n    (jij === 'schaar' && computer === 'papier');\n  return wint ? 'jij wint' : 'computer wint';\n}\nfunction speel(jij) {\n  const computer = kiesComputer();\n  const uitslag = winnaar(jij, computer);\n  console.log(jij + ' tegen ' + computer + ' => ' + uitslag);\n  return uitslag;\n}\nconst rondes = ['steen', 'papier', 'schaar', 'steen'];\nlet score = 0;\nfor (const keuze of rondes) { if (speel(keuze) === 'jij wint') score++; }\nconsole.log('Jouw winst-rondes: ' + score + '/' + rondes.length);"
      },
      {
        "title": "Vraag de speler om een keuze",
        "text": "lower() maakt van 'Steen' netjes 'steen'. Controleer daarna of de invoer echt in de lijst staat, anders kan de speler vals spelen.",
        "code": "// Stap 2: Vraag de speler om een keuze\n// Steen, papier, schaar\nconst opties = ['steen', 'papier', 'schaar'];\nfunction kiesComputer() { return opties[Math.floor(Math.random() * opties.length)]; }\nfunction winnaar(jij, computer) {\n  if (jij === computer) return 'gelijkspel';\n  const wint =\n    (jij === 'steen' && computer === 'schaar') ||\n    (jij === 'papier' && computer === 'steen') ||\n    (jij === 'schaar' && computer === 'papier');\n  return wint ? 'jij wint' : 'computer wint';\n}\nfunction speel(jij) {\n  const computer = kiesComputer();\n  const uitslag = winnaar(jij, computer);\n  console.log(jij + ' tegen ' + computer + ' => ' + uitslag);\n  return uitslag;\n}\nconst rondes = ['steen', 'papier', 'schaar', 'steen'];\nlet score = 0;\nfor (const keuze of rondes) { if (speel(keuze) === 'jij wint') score++; }\nconsole.log('Jouw winst-rondes: ' + score + '/' + rondes.length);"
      },
      {
        "title": "Bepaal wie wint",
        "text": "Een woordenboek legt vast wat wat verslaat. Zo is de spelregel één regel code in plaats van zes losse vergelijkingen.",
        "code": "// Stap 3: Bepaal wie wint\n// Steen, papier, schaar\nconst opties = ['steen', 'papier', 'schaar'];\nfunction kiesComputer() { return opties[Math.floor(Math.random() * opties.length)]; }\nfunction winnaar(jij, computer) {\n  if (jij === computer) return 'gelijkspel';\n  const wint =\n    (jij === 'steen' && computer === 'schaar') ||\n    (jij === 'papier' && computer === 'steen') ||\n    (jij === 'schaar' && computer === 'papier');\n  return wint ? 'jij wint' : 'computer wint';\n}\nfunction speel(jij) {\n  const computer = kiesComputer();\n  const uitslag = winnaar(jij, computer);\n  console.log(jij + ' tegen ' + computer + ' => ' + uitslag);\n  return uitslag;\n}\nconst rondes = ['steen', 'papier', 'schaar', 'steen'];\nlet score = 0;\nfor (const keuze of rondes) { if (speel(keuze) === 'jij wint') score++; }\nconsole.log('Jouw winst-rondes: ' + score + '/' + rondes.length);"
      },
      {
        "title": "Vijf rondes met een score",
        "text": "Stop de spelronde in een functie en roep die vijf keer aan. De scores houd je bij in een woordenboek buiten de functie.",
        "code": "// Stap 4: Vijf rondes met een score\n// Steen, papier, schaar\nconst opties = ['steen', 'papier', 'schaar'];\nfunction kiesComputer() { return opties[Math.floor(Math.random() * opties.length)]; }\nfunction winnaar(jij, computer) {\n  if (jij === computer) return 'gelijkspel';\n  const wint =\n    (jij === 'steen' && computer === 'schaar') ||\n    (jij === 'papier' && computer === 'steen') ||\n    (jij === 'schaar' && computer === 'papier');\n  return wint ? 'jij wint' : 'computer wint';\n}\nfunction speel(jij) {\n  const computer = kiesComputer();\n  const uitslag = winnaar(jij, computer);\n  console.log(jij + ' tegen ' + computer + ' => ' + uitslag);\n  return uitslag;\n}\nconst rondes = ['steen', 'papier', 'schaar', 'steen'];\nlet score = 0;\nfor (const keuze of rondes) { if (speel(keuze) === 'jij wint') score++; }\nconsole.log('Jouw winst-rondes: ' + score + '/' + rondes.length);"
      },
      {
        "title": "Maak de uitslag af",
        "text": "Na de loop vergelijk je de scores en print je de winnaar. Dit is ook een mooi moment om de tussenstand na elke ronde te tonen.",
        "code": "// Stap 5: Maak de uitslag af\n// Steen, papier, schaar\nconst opties = ['steen', 'papier', 'schaar'];\nfunction kiesComputer() { return opties[Math.floor(Math.random() * opties.length)]; }\nfunction winnaar(jij, computer) {\n  if (jij === computer) return 'gelijkspel';\n  const wint =\n    (jij === 'steen' && computer === 'schaar') ||\n    (jij === 'papier' && computer === 'steen') ||\n    (jij === 'schaar' && computer === 'papier');\n  return wint ? 'jij wint' : 'computer wint';\n}\nfunction speel(jij) {\n  const computer = kiesComputer();\n  const uitslag = winnaar(jij, computer);\n  console.log(jij + ' tegen ' + computer + ' => ' + uitslag);\n  return uitslag;\n}\nconst rondes = ['steen', 'papier', 'schaar', 'steen'];\nlet score = 0;\nfor (const keuze of rondes) { if (speel(keuze) === 'jij wint') score++; }\nconsole.log('Jouw winst-rondes: ' + score + '/' + rondes.length);"
      }
    ],
    "tips": [
      "Laat de computer niet met zichzelf spelen tijdens het testen: print de keuze altijd.",
      "Voeg 'lizard' en 'spock' toe voor een uitgebreidere versie.",
      "Bewaar de scores in een JSON-bestand als je een competitie wilt."
    ],
    "next": [
      "boter-kaas-eieren",
      "galgje",
      "quiz-spel"
    ],
    "custom": false
  },
  {
    "id": "todo-lijst",
    "title": "To-do lijst in de browser",
    "emoji": "✅",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Een takenlijst die je kunt bekijken, toevoegen en verwijderen — en die blijft bestaan.",
    "description": "Bouw een klein programma waarmee je taken beheert. Je leert een menu maken met een while-loop, werken met lijsten en uiteindelijk je taken opslaan in een JSON-bestand, zodat ze niet verdwijnen als je stopt.",
    "learn": [
      "arrays",
      "enumerate()",
      "lussen",
      "json",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Maak een menu dat blijft draaien",
        "text": "Een while True-loop toont steeds hetzelfde menu. Met break stop je het programma. Zo werkt bijna elke terminal-app.",
        "code": "// Stap 1: Maak een menu dat blijft draaien\n// To-do lijst\nconst taken = [];\nfunction voegToe(tekst) {\n  const taak = { id: taken.length + 1, tekst, klaar: false };\n  taken.push(taak);\n  console.log('Toegevoegd: ' + tekst);\n}\nfunction maakKlaar(id) {\n  const taak = taken.find(t => t.id === id);\n  if (taak) { taak.klaar = true; console.log('Klaar: ' + taak.tekst); }\n}\nfunction toon() {\n  console.log('--- Mijn taken ---');\n  taken.forEach(t => console.log((t.klaar ? '[x]' : '[ ]') + ' ' + t.id + '. ' + t.tekst));\n  const open = taken.filter(t => !t.klaar).length;\n  console.log('Open: ' + open + '/' + taken.length);\n}\nvoegToe('JavaScript oefenen');\nvoegToe('Project afmaken');\nvoegToe('Code testen');\nmaakKlaar(1);\ntoon();"
      },
      {
        "title": "Toon de taken met een nummer",
        "text": "enumerate() geeft bij elk item ook een nummer. Met start=1 begin je bij 1 in plaats van 0, dat leest prettiger.",
        "code": "// Stap 2: Toon de taken met een nummer\n// To-do lijst\nconst taken = [];\nfunction voegToe(tekst) {\n  const taak = { id: taken.length + 1, tekst, klaar: false };\n  taken.push(taak);\n  console.log('Toegevoegd: ' + tekst);\n}\nfunction maakKlaar(id) {\n  const taak = taken.find(t => t.id === id);\n  if (taak) { taak.klaar = true; console.log('Klaar: ' + taak.tekst); }\n}\nfunction toon() {\n  console.log('--- Mijn taken ---');\n  taken.forEach(t => console.log((t.klaar ? '[x]' : '[ ]') + ' ' + t.id + '. ' + t.tekst));\n  const open = taken.filter(t => !t.klaar).length;\n  console.log('Open: ' + open + '/' + taken.length);\n}\nvoegToe('JavaScript oefenen');\nvoegToe('Project afmaken');\nvoegToe('Code testen');\nmaakKlaar(1);\ntoon();"
      },
      {
        "title": "Voeg een taak toe",
        "text": "Vraag om de tekst en voeg die toe met append(). Een lege invoer sla je over, anders krijg je lege regels in je lijst.",
        "code": "// Stap 3: Voeg een taak toe\n// To-do lijst\nconst taken = [];\nfunction voegToe(tekst) {\n  const taak = { id: taken.length + 1, tekst, klaar: false };\n  taken.push(taak);\n  console.log('Toegevoegd: ' + tekst);\n}\nfunction maakKlaar(id) {\n  const taak = taken.find(t => t.id === id);\n  if (taak) { taak.klaar = true; console.log('Klaar: ' + taak.tekst); }\n}\nfunction toon() {\n  console.log('--- Mijn taken ---');\n  taken.forEach(t => console.log((t.klaar ? '[x]' : '[ ]') + ' ' + t.id + '. ' + t.tekst));\n  const open = taken.filter(t => !t.klaar).length;\n  console.log('Open: ' + open + '/' + taken.length);\n}\nvoegToe('JavaScript oefenen');\nvoegToe('Project afmaken');\nvoegToe('Code testen');\nmaakKlaar(1);\ntoon();"
      },
      {
        "title": "Verwijder een taak",
        "text": "De speler kiest een nummer. In JavaScript begint een lijst bij 0, dus trek je 1 af. Controleer eerst of het nummer wel bestaat.",
        "code": "// Stap 4: Verwijder een taak\n// To-do lijst\nconst taken = [];\nfunction voegToe(tekst) {\n  const taak = { id: taken.length + 1, tekst, klaar: false };\n  taken.push(taak);\n  console.log('Toegevoegd: ' + tekst);\n}\nfunction maakKlaar(id) {\n  const taak = taken.find(t => t.id === id);\n  if (taak) { taak.klaar = true; console.log('Klaar: ' + taak.tekst); }\n}\nfunction toon() {\n  console.log('--- Mijn taken ---');\n  taken.forEach(t => console.log((t.klaar ? '[x]' : '[ ]') + ' ' + t.id + '. ' + t.tekst));\n  const open = taken.filter(t => !t.klaar).length;\n  console.log('Open: ' + open + '/' + taken.length);\n}\nvoegToe('JavaScript oefenen');\nvoegToe('Project afmaken');\nvoegToe('Code testen');\nmaakKlaar(1);\ntoon();"
      },
      {
        "title": "Bewaar de taken in een bestand",
        "text": "Met json.dump() schrijf je de lijst naar een bestand en met json.load() lees je hem terug. Bij de start van je programma laad je de lijst, zodat je verder kunt waar je gebleven was.",
        "code": "// Stap 5: Bewaar de taken in een bestand\n// To-do lijst\nconst taken = [];\nfunction voegToe(tekst) {\n  const taak = { id: taken.length + 1, tekst, klaar: false };\n  taken.push(taak);\n  console.log('Toegevoegd: ' + tekst);\n}\nfunction maakKlaar(id) {\n  const taak = taken.find(t => t.id === id);\n  if (taak) { taak.klaar = true; console.log('Klaar: ' + taak.tekst); }\n}\nfunction toon() {\n  console.log('--- Mijn taken ---');\n  taken.forEach(t => console.log((t.klaar ? '[x]' : '[ ]') + ' ' + t.id + '. ' + t.tekst));\n  const open = taken.filter(t => !t.klaar).length;\n  console.log('Open: ' + open + '/' + taken.length);\n}\nvoegToe('JavaScript oefenen');\nvoegToe('Project afmaken');\nvoegToe('Code testen');\nmaakKlaar(1);\ntoon();"
      }
    ],
    "tips": [
      "Gebruik strip() op invoer zodat spaties aan het begin en eind verdwijnen.",
      "Voeg een optie 'klaar' toe met een aparte lijst voor afgeronde taken.",
      "Maak van de menu-acties losse functies zodra je code langer wordt."
    ],
    "next": [
      "wachtwoord-generator",
      "budget-tracker",
      "organiseer-downloads"
    ],
    "custom": false
  },
  {
    "id": "wachtwoord-generator",
    "title": "Wachtwoord-generator",
    "emoji": "🔐",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "30 min",
    "summary": "Maak sterke wachtwoorden en makkelijk te onthouden passzinnen.",
    "description": "Een klein maar nuttig script. Je leert veilige willekeur gebruiken (secrets in plaats van random), werken met strings en controleren of een wachtwoord aan je eisen voldoet.",
    "learn": [
      "secrets",
      "string",
      "join()",
      "comprehensions",
      "prompt()"
    ],
    "steps": [
      {
        "title": "Genereer je eerste wachtwoord",
        "text": "Gebruik secrets in plaats van random: secrets is gemaakt voor wachtwoorden en is niet voorspelbaar. join() plakt de losse tekens aan elkaar.",
        "code": "// Stap 1: Genereer je eerste wachtwoord\n// Wachtwoord generator\nconst letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';\nconst cijfers = '0123456789';\nconst symbolen = '!@#$%&*?';\nfunction maakWachtwoord(lengte = 14) {\n  const alles = letters + cijfers + symbolen;\n  let wachtwoord = '';\n  for (let i = 0; i < lengte; i++) {\n    wachtwoord += alles[Math.floor(Math.random() * alles.length)];\n  }\n  return wachtwoord;\n}\nfunction isSterk(w) {\n  return w.length >= 12 && /[A-Z]/.test(w) && /[0-9]/.test(w) && /[^A-Za-z0-9]/.test(w);\n}\nconsole.log('Wachtwoord generator');\nfor (let i = 0; i < 5; i++) {\n  const w = maakWachtwoord(14);\n  console.log((i + 1) + '. ' + w + (isSterk(w) ? ' (sterk)' : ' (zwak)'));\n}"
      },
      {
        "title": "Zorg dat elk type teken voorkomt",
        "text": "Als je alleen willekeurig kiest, kan het gebeuren dat er geen cijfer in zit. Plaats daarom eerst één teken van elk type en vul de rest willekeurig aan.",
        "code": "// Stap 2: Zorg dat elk type teken voorkomt\n// Wachtwoord generator\nconst letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';\nconst cijfers = '0123456789';\nconst symbolen = '!@#$%&*?';\nfunction maakWachtwoord(lengte = 14) {\n  const alles = letters + cijfers + symbolen;\n  let wachtwoord = '';\n  for (let i = 0; i < lengte; i++) {\n    wachtwoord += alles[Math.floor(Math.random() * alles.length)];\n  }\n  return wachtwoord;\n}\nfunction isSterk(w) {\n  return w.length >= 12 && /[A-Z]/.test(w) && /[0-9]/.test(w) && /[^A-Za-z0-9]/.test(w);\n}\nconsole.log('Wachtwoord generator');\nfor (let i = 0; i < 5; i++) {\n  const w = maakWachtwoord(14);\n  console.log((i + 1) + '. ' + w + (isSterk(w) ? ' (sterk)' : ' (zwak)'));\n}"
      },
      {
        "title": "Maak een passzin",
        "text": "Een passzin van vier willekeurige woorden is sterk én te onthouden. Dit is vaak beter dan een kort wachtwoord met veel symbolen.",
        "code": "// Stap 3: Maak een passzin\n// Wachtwoord generator\nconst letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';\nconst cijfers = '0123456789';\nconst symbolen = '!@#$%&*?';\nfunction maakWachtwoord(lengte = 14) {\n  const alles = letters + cijfers + symbolen;\n  let wachtwoord = '';\n  for (let i = 0; i < lengte; i++) {\n    wachtwoord += alles[Math.floor(Math.random() * alles.length)];\n  }\n  return wachtwoord;\n}\nfunction isSterk(w) {\n  return w.length >= 12 && /[A-Z]/.test(w) && /[0-9]/.test(w) && /[^A-Za-z0-9]/.test(w);\n}\nconsole.log('Wachtwoord generator');\nfor (let i = 0; i < 5; i++) {\n  const w = maakWachtwoord(14);\n  console.log((i + 1) + '. ' + w + (isSterk(w) ? ' (sterk)' : ' (zwak)'));\n}"
      },
      {
        "title": "Kies zelf het soort wachtwoord",
        "text": "Met een klein menu laat je de gebruiker kiezen. Zo oefen je met functies en if-statements tegelijk.",
        "code": "// Stap 4: Kies zelf het soort wachtwoord\n// Wachtwoord generator\nconst letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';\nconst cijfers = '0123456789';\nconst symbolen = '!@#$%&*?';\nfunction maakWachtwoord(lengte = 14) {\n  const alles = letters + cijfers + symbolen;\n  let wachtwoord = '';\n  for (let i = 0; i < lengte; i++) {\n    wachtwoord += alles[Math.floor(Math.random() * alles.length)];\n  }\n  return wachtwoord;\n}\nfunction isSterk(w) {\n  return w.length >= 12 && /[A-Z]/.test(w) && /[0-9]/.test(w) && /[^A-Za-z0-9]/.test(w);\n}\nconsole.log('Wachtwoord generator');\nfor (let i = 0; i < 5; i++) {\n  const w = maakWachtwoord(14);\n  console.log((i + 1) + '. ' + w + (isSterk(w) ? ' (sterk)' : ' (zwak)'));\n}"
      }
    ],
    "tips": [
      "Gebruik nooit random voor wachtwoorden; die reeks is voorspelbaar.",
      "Sla gegenereerde wachtwoorden niet op in een gewoon tekstbestand.",
      "Laat de lengte minimaal 12 zijn en toon een waarschuwing bij korter."
    ],
    "next": [
      "todo-lijst",
      "organiseer-downloads"
    ],
    "custom": false
  },
  {
    "id": "galgje",
    "title": "Galgje",
    "emoji": "🪢",
    "category": "Games",
    "level": "Beginner",
    "time": "60 min",
    "summary": "Raad een woord letter voor letter, met een beperkt aantal levens.",
    "description": "Bouw het klassieke woordspel. Je leert werken met sets (voor geraden letters), strings doorlopen en een loop die stopt bij winst of verlies. Aan het eind kun je het uitbreiden met een echt tekeningetje in ASCII.",
    "learn": [
      "sets",
      "strings",
      "lussen",
      "in",
      "functies"
    ],
    "steps": [
      {
        "title": "Kies een geheim woord",
        "text": "Zet een paar woorden in een lijst en kies er willekeurig één. Houd de geraden letters bij in een set: elk teken komt daar maar één keer in voor.",
        "code": "// Stap 1: Kies een geheim woord\n// Galgje\nconst woord = 'javascript';\nconst geraden = new Set();\nlet levens = 6;\nfunction toonWoord() {\n  return [...woord].map(letter => geraden.has(letter) ? letter : '_').join(' ');\n}\nfunction gok(letter) {\n  letter = letter.toLowerCase();\n  if (woord.includes(letter)) {\n    geraden.add(letter);\n    console.log('Goed: ' + toonWoord());\n  } else {\n    levens--;\n    console.log('Fout! Levens over: ' + levens + ' | ' + toonWoord());\n  }\n  if ([...woord].every(l => geraden.has(l))) console.log('Je hebt gewonnen!');\n  else if (levens <= 0) console.log('Verloren. Het woord was: ' + woord);\n}\nconsole.log('Galgje: ' + toonWoord());\n['a','e','o','j','v','s','c','r','i','p','t'].forEach(gok);"
      },
      {
        "title": "Toon het woord met streepjes",
        "text": "Met een generator-expressie maak je per letter een streepje of de letter zelf. join() zet er spaties tussen.",
        "code": "// Stap 2: Toon het woord met streepjes\n// Galgje\nconst woord = 'javascript';\nconst geraden = new Set();\nlet levens = 6;\nfunction toonWoord() {\n  return [...woord].map(letter => geraden.has(letter) ? letter : '_').join(' ');\n}\nfunction gok(letter) {\n  letter = letter.toLowerCase();\n  if (woord.includes(letter)) {\n    geraden.add(letter);\n    console.log('Goed: ' + toonWoord());\n  } else {\n    levens--;\n    console.log('Fout! Levens over: ' + levens + ' | ' + toonWoord());\n  }\n  if ([...woord].every(l => geraden.has(l))) console.log('Je hebt gewonnen!');\n  else if (levens <= 0) console.log('Verloren. Het woord was: ' + woord);\n}\nconsole.log('Galgje: ' + toonWoord());\n['a','e','o','j','v','s','c','r','i','p','t'].forEach(gok);"
      },
      {
        "title": "Vraag om een letter",
        "text": "Controleer of de letter al geraden is. Zo verspil je geen levens aan dezelfde letter. Voeg de letter daarna toe aan de set.",
        "code": "// Stap 3: Vraag om een letter\n// Galgje\nconst woord = 'javascript';\nconst geraden = new Set();\nlet levens = 6;\nfunction toonWoord() {\n  return [...woord].map(letter => geraden.has(letter) ? letter : '_').join(' ');\n}\nfunction gok(letter) {\n  letter = letter.toLowerCase();\n  if (woord.includes(letter)) {\n    geraden.add(letter);\n    console.log('Goed: ' + toonWoord());\n  } else {\n    levens--;\n    console.log('Fout! Levens over: ' + levens + ' | ' + toonWoord());\n  }\n  if ([...woord].every(l => geraden.has(l))) console.log('Je hebt gewonnen!');\n  else if (levens <= 0) console.log('Verloren. Het woord was: ' + woord);\n}\nconsole.log('Galgje: ' + toonWoord());\n['a','e','o','j','v','s','c','r','i','p','t'].forEach(gok);"
      },
      {
        "title": "Werk met levens",
        "text": "Elke foute letter kost een leven. De loop stopt als de levens op zijn of als alle letters geraden zijn. all() controleert of elke letter in de set zit.",
        "code": "// Stap 4: Werk met levens\n// Galgje\nconst woord = 'javascript';\nconst geraden = new Set();\nlet levens = 6;\nfunction toonWoord() {\n  return [...woord].map(letter => geraden.has(letter) ? letter : '_').join(' ');\n}\nfunction gok(letter) {\n  letter = letter.toLowerCase();\n  if (woord.includes(letter)) {\n    geraden.add(letter);\n    console.log('Goed: ' + toonWoord());\n  } else {\n    levens--;\n    console.log('Fout! Levens over: ' + levens + ' | ' + toonWoord());\n  }\n  if ([...woord].every(l => geraden.has(l))) console.log('Je hebt gewonnen!');\n  else if (levens <= 0) console.log('Verloren. Het woord was: ' + woord);\n}\nconsole.log('Galgje: ' + toonWoord());\n['a','e','o','j','v','s','c','r','i','p','t'].forEach(gok);"
      }
    ],
    "tips": [
      "Test met een kort woord zoals 'kat' voordat je lange woorden gebruikt.",
      "Teken de galg met een lijst strings en print de juiste fase.",
      "Voeg een categorie-hint toe, bijvoorbeeld 'dier' of 'technologie'."
    ],
    "next": [
      "raad-het-getal",
      "boter-kaas-eieren",
      "tekst-avontuur"
    ],
    "custom": false
  },
  {
    "id": "boter-kaas-eieren",
    "title": "Boter-kaas-en-eieren",
    "emoji": "⭕",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Het 3x3-spel met twee spelers of een computertegenstander.",
    "description": "Je bouwt een bord van negen vakjes, wisselt beurten af en controleert alle winnende lijnen. Daarna voeg je een simpele computer toe. Dit project leert je goed nadenken over lijsten en indexen.",
    "learn": [
      "arrays",
      "indexen",
      "functies",
      "loops",
      "random"
    ],
    "steps": [
      {
        "title": "Maak het bord en de weergave",
        "text": "Een lijst van negen spaties is genoeg voor het bord. De functie toon_bord() print het in een 3x3-rooster.",
        "code": "// Stap 1: Maak het bord en de weergave\n// Boter, kaas en eieren\nconst bord = Array(9).fill(' ');\nfunction toon() {\n  console.log('-------------');\n  for (let r = 0; r < 3; r++) {\n    console.log('| ' + bord.slice(r*3, r*3+3).map(v => v === ' ' ? '.' : v).join(' | ') + ' |');\n  }\n  console.log('-------------');\n}\nfunction zet(plek, speler) {\n  if (plek < 0 || plek > 8 || bord[plek] !== ' ') return false;\n  bord[plek] = speler;\n  return true;\n}\nfunction winnaar() {\n  const lijnen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  for (const [a,b,c] of lijnen) if (bord[a] !== ' ' && bord[a]===bord[b] && bord[b]===bord[c]) return bord[a];\n  return null;\n}\nconst zetten = [[0,'X'],[4,'O'],[1,'X'],[7,'O'],[2,'X']];\nfor (const [plek, speler] of zetten) { zet(plek, speler); toon(); const w = winnaar(); if (w) { console.log('Winnaar: ' + w); break; } }"
      },
      {
        "title": "Laat een speler een zet doen",
        "text": "De speler kiest 1 tot 9 en jij rekent dat om naar een index van 0 tot 8. Controleer of het vakje nog leeg is.",
        "code": "// Stap 2: Laat een speler een zet doen\n// Boter, kaas en eieren\nconst bord = Array(9).fill(' ');\nfunction toon() {\n  console.log('-------------');\n  for (let r = 0; r < 3; r++) {\n    console.log('| ' + bord.slice(r*3, r*3+3).map(v => v === ' ' ? '.' : v).join(' | ') + ' |');\n  }\n  console.log('-------------');\n}\nfunction zet(plek, speler) {\n  if (plek < 0 || plek > 8 || bord[plek] !== ' ') return false;\n  bord[plek] = speler;\n  return true;\n}\nfunction winnaar() {\n  const lijnen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  for (const [a,b,c] of lijnen) if (bord[a] !== ' ' && bord[a]===bord[b] && bord[b]===bord[c]) return bord[a];\n  return null;\n}\nconst zetten = [[0,'X'],[4,'O'],[1,'X'],[7,'O'],[2,'X']];\nfor (const [plek, speler] of zetten) { zet(plek, speler); toon(); const w = winnaar(); if (w) { console.log('Winnaar: ' + w); break; } }"
      },
      {
        "title": "Controleer of iemand wint",
        "text": "Er zijn acht winnende lijnen: drie rijen, drie kolommen en twee diagonalen. Loop ze allemaal langs en kijk of de drie vakjes gelijk zijn.",
        "code": "// Stap 3: Controleer of iemand wint\n// Boter, kaas en eieren\nconst bord = Array(9).fill(' ');\nfunction toon() {\n  console.log('-------------');\n  for (let r = 0; r < 3; r++) {\n    console.log('| ' + bord.slice(r*3, r*3+3).map(v => v === ' ' ? '.' : v).join(' | ') + ' |');\n  }\n  console.log('-------------');\n}\nfunction zet(plek, speler) {\n  if (plek < 0 || plek > 8 || bord[plek] !== ' ') return false;\n  bord[plek] = speler;\n  return true;\n}\nfunction winnaar() {\n  const lijnen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  for (const [a,b,c] of lijnen) if (bord[a] !== ' ' && bord[a]===bord[b] && bord[b]===bord[c]) return bord[a];\n  return null;\n}\nconst zetten = [[0,'X'],[4,'O'],[1,'X'],[7,'O'],[2,'X']];\nfor (const [plek, speler] of zetten) { zet(plek, speler); toon(); const w = winnaar(); if (w) { console.log('Winnaar: ' + w); break; } }"
      },
      {
        "title": "Wissel beurten af",
        "text": "Gebruik een for-loop van negen beurten. Na elke zet controleer je op winst. De for-else wordt uitgevoerd als de loop niet is gestopt: dan is het gelijkspel.",
        "code": "// Stap 4: Wissel beurten af\n// Boter, kaas en eieren\nconst bord = Array(9).fill(' ');\nfunction toon() {\n  console.log('-------------');\n  for (let r = 0; r < 3; r++) {\n    console.log('| ' + bord.slice(r*3, r*3+3).map(v => v === ' ' ? '.' : v).join(' | ') + ' |');\n  }\n  console.log('-------------');\n}\nfunction zet(plek, speler) {\n  if (plek < 0 || plek > 8 || bord[plek] !== ' ') return false;\n  bord[plek] = speler;\n  return true;\n}\nfunction winnaar() {\n  const lijnen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  for (const [a,b,c] of lijnen) if (bord[a] !== ' ' && bord[a]===bord[b] && bord[b]===bord[c]) return bord[a];\n  return null;\n}\nconst zetten = [[0,'X'],[4,'O'],[1,'X'],[7,'O'],[2,'X']];\nfor (const [plek, speler] of zetten) { zet(plek, speler); toon(); const w = winnaar(); if (w) { console.log('Winnaar: ' + w); break; } }"
      },
      {
        "title": "Voeg een computer toe",
        "text": "Laat de computer willekeurig een vrij vakje kiezen. Dat is nog niet slim, maar wel een goede eerste stap. Later kun je hem laten blokkeren of winnen.",
        "code": "// Stap 5: Voeg een computer toe\n// Boter, kaas en eieren\nconst bord = Array(9).fill(' ');\nfunction toon() {\n  console.log('-------------');\n  for (let r = 0; r < 3; r++) {\n    console.log('| ' + bord.slice(r*3, r*3+3).map(v => v === ' ' ? '.' : v).join(' | ') + ' |');\n  }\n  console.log('-------------');\n}\nfunction zet(plek, speler) {\n  if (plek < 0 || plek > 8 || bord[plek] !== ' ') return false;\n  bord[plek] = speler;\n  return true;\n}\nfunction winnaar() {\n  const lijnen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  for (const [a,b,c] of lijnen) if (bord[a] !== ' ' && bord[a]===bord[b] && bord[b]===bord[c]) return bord[a];\n  return null;\n}\nconst zetten = [[0,'X'],[4,'O'],[1,'X'],[7,'O'],[2,'X']];\nfor (const [plek, speler] of zetten) { zet(plek, speler); toon(); const w = winnaar(); if (w) { console.log('Winnaar: ' + w); break; } }"
      }
    ],
    "tips": [
      "Print het bord na elke zet, anders zie je niet wat er gebeurt.",
      "Test eerst met twee menselijke spelers voordat je de computer toevoegt.",
      "Een slimme computer kijkt eerst of hij kan winnen, daarna of hij moet blokkeren."
    ],
    "next": [
      "galgje",
      "quiz-spel",
      "pong"
    ],
    "custom": false
  },
  {
    "id": "quiz-spel",
    "title": "Quizspel",
    "emoji": "❓",
    "category": "Games",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Stel meerkeuzevragen, houd de score bij en voeg zelf vragen toe.",
    "description": "Een quiz met vragen als woordenboeken in een lijst. Je leert hoe je gestructureerde data gebruikt en hoe je gebruikersinvoer omzet naar een antwoord. Aan het eind heb je een sjabloon waarmee je elke quiz kunt maken.",
    "learn": [
      "list van dicts",
      "enumerate()",
      "for-loop",
      "prompt()",
      "score"
    ],
    "steps": [
      {
        "title": "Zet je vragen in een lijst",
        "text": "Elke vraag is een woordenboek met de vraag, de opties en het juiste antwoord. Het juiste antwoord is de index van de optie, beginnend bij 0.",
        "code": "// Stap 1: Zet je vragen in een lijst\n// Quiz spel\nconst vragen = [\n  { vraag: 'Welke taal draait in de browser?', antwoord: 'javascript' },\n  { vraag: 'Wat betekent HTML?', antwoord: 'hypertext markup language' },\n  { vraag: 'Hoeveel is 7 * 8?', antwoord: '56' }\n];\nfunction speelQuiz(vragenLijst) {\n  let score = 0;\n  for (const item of vragenLijst) {\n    const gegeven = item.antwoord; // demo: vervang door prompt(item.vraag)\n    const goed = gegeven.toLowerCase().trim() === item.antwoord.toLowerCase().trim();\n    if (goed) { score++; console.log('✅ ' + item.vraag); }\n    else { console.log('❌ ' + item.vraag + ' | Antwoord: ' + item.antwoord); }\n  }\n  console.log('Score: ' + score + '/' + vragenLijst.length);\n  return score;\n}\nspeelQuiz(vragen);"
      },
      {
        "title": "Toon een vraag met genummerde opties",
        "text": "Met enumerate() zet je een nummer voor elke optie. De gebruiker kiest 1, 2 of 3.",
        "code": "// Stap 2: Toon een vraag met genummerde opties\n// Quiz spel\nconst vragen = [\n  { vraag: 'Welke taal draait in de browser?', antwoord: 'javascript' },\n  { vraag: 'Wat betekent HTML?', antwoord: 'hypertext markup language' },\n  { vraag: 'Hoeveel is 7 * 8?', antwoord: '56' }\n];\nfunction speelQuiz(vragenLijst) {\n  let score = 0;\n  for (const item of vragenLijst) {\n    const gegeven = item.antwoord; // demo: vervang door prompt(item.vraag)\n    const goed = gegeven.toLowerCase().trim() === item.antwoord.toLowerCase().trim();\n    if (goed) { score++; console.log('✅ ' + item.vraag); }\n    else { console.log('❌ ' + item.vraag + ' | Antwoord: ' + item.antwoord); }\n  }\n  console.log('Score: ' + score + '/' + vragenLijst.length);\n  return score;\n}\nspeelQuiz(vragen);"
      },
      {
        "title": "Controleer het antwoord en tel de score",
        "text": "Vergelijk de keuze met de opgeslagen index. Geef bij een fout antwoord meteen het juiste antwoord, dat leert het meest.",
        "code": "// Stap 3: Controleer het antwoord en tel de score\n// Quiz spel\nconst vragen = [\n  { vraag: 'Welke taal draait in de browser?', antwoord: 'javascript' },\n  { vraag: 'Wat betekent HTML?', antwoord: 'hypertext markup language' },\n  { vraag: 'Hoeveel is 7 * 8?', antwoord: '56' }\n];\nfunction speelQuiz(vragenLijst) {\n  let score = 0;\n  for (const item of vragenLijst) {\n    const gegeven = item.antwoord; // demo: vervang door prompt(item.vraag)\n    const goed = gegeven.toLowerCase().trim() === item.antwoord.toLowerCase().trim();\n    if (goed) { score++; console.log('✅ ' + item.vraag); }\n    else { console.log('❌ ' + item.vraag + ' | Antwoord: ' + item.antwoord); }\n  }\n  console.log('Score: ' + score + '/' + vragenLijst.length);\n  return score;\n}\nspeelQuiz(vragen);"
      },
      {
        "title": "Toon de eindscore",
        "text": "Bereken het percentage en sluit af met een passende boodschap. Door de score te delen door het aantal vragen krijg je een cijfer.",
        "code": "// Stap 4: Toon de eindscore\n// Quiz spel\nconst vragen = [\n  { vraag: 'Welke taal draait in de browser?', antwoord: 'javascript' },\n  { vraag: 'Wat betekent HTML?', antwoord: 'hypertext markup language' },\n  { vraag: 'Hoeveel is 7 * 8?', antwoord: '56' }\n];\nfunction speelQuiz(vragenLijst) {\n  let score = 0;\n  for (const item of vragenLijst) {\n    const gegeven = item.antwoord; // demo: vervang door prompt(item.vraag)\n    const goed = gegeven.toLowerCase().trim() === item.antwoord.toLowerCase().trim();\n    if (goed) { score++; console.log('✅ ' + item.vraag); }\n    else { console.log('❌ ' + item.vraag + ' | Antwoord: ' + item.antwoord); }\n  }\n  console.log('Score: ' + score + '/' + vragenLijst.length);\n  return score;\n}\nspeelQuiz(vragen);"
      },
      {
        "title": "Hussel de vragen en breid uit",
        "text": "Met random.shuffle() krijgt elke speler een andere volgorde. Voeg daarna je eigen vragen toe; de code verandert niet mee.",
        "code": "// Stap 5: Hussel de vragen en breid uit\n// Quiz spel\nconst vragen = [\n  { vraag: 'Welke taal draait in de browser?', antwoord: 'javascript' },\n  { vraag: 'Wat betekent HTML?', antwoord: 'hypertext markup language' },\n  { vraag: 'Hoeveel is 7 * 8?', antwoord: '56' }\n];\nfunction speelQuiz(vragenLijst) {\n  let score = 0;\n  for (const item of vragenLijst) {\n    const gegeven = item.antwoord; // demo: vervang door prompt(item.vraag)\n    const goed = gegeven.toLowerCase().trim() === item.antwoord.toLowerCase().trim();\n    if (goed) { score++; console.log('✅ ' + item.vraag); }\n    else { console.log('❌ ' + item.vraag + ' | Antwoord: ' + item.antwoord); }\n  }\n  console.log('Score: ' + score + '/' + vragenLijst.length);\n  return score;\n}\nspeelQuiz(vragen);"
      }
    ],
    "tips": [
      "Hussel de opties niet zomaar, tenzij je ook het juiste antwoord bijwerkt.",
      "Vraag om een getal en vang fouten op met try/except.",
      "Bewaar je vragen in een JSON-bestand als je meerdere quizzen wilt."
    ],
    "next": [
      "raad-het-getal",
      "tekst-avontuur",
      "weer-app"
    ],
    "custom": false
  },
  {
    "id": "tekst-avontuur",
    "title": "Tekst-avontuur",
    "emoji": "🗺️",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Bouw een verhaal waarin de speler zelf kiest wat er gebeurt.",
    "description": "Je maakt een interactief verhaal met kamers, keuzes en een schat. Alle scènes staan in een woordenboek, zodat je nieuwe stukken verhaal kunt toevoegen zonder de code te herschrijven. Een geweldig project om logisch te leren denken.",
    "learn": [
      "object",
      "lussen",
      "prompt()",
      "state",
      "functies"
    ],
    "steps": [
      {
        "title": "Beschrijf je scènes als data",
        "text": "Elke scène heeft een tekst en keuzes die naar een andere scène verwijzen. De sleutels van de keuzes zijn de woorden die de speler typt.",
        "code": "// Stap 1: Beschrijf je scènes als data\n// Tekst avontuur"
      },
      {
        "title": "Toon de huidige scène",
        "text": "De variabele huidige onthoudt waar de speler is. Elke ronde zoek je die scène op in het woordenboek en print je de tekst en opties.",
        "code": "// Stap 2: Toon de huidige scène\n// Tekst avontuur\nconst kamers = {\n  hal: { tekst: 'Je staat in een hal. Er is een deur naar links en rechts.', keuzes: { links: 'keuken', rechts: 'tuin' } },\n  keuken: { tekst: 'Je bent in de keuken. Er ligt een sleutel op tafel.', keuzes: { terug: 'hal' } },\n  tuin: { tekst: 'Je bent in de tuin. Je ziet de uitgang!', keuzes: {} }\n};"
      },
      {
        "title": "Voeg levens en voorwerpen toe",
        "text": "Een avontuur wordt spannender met gevolgen. Houd levens en een inventory bij buiten de loop. Een verkeerde keuze kost bijvoorbeeld een leven.",
        "code": "// Stap 3: Voeg levens en voorwerpen toe\n// Tekst avontuur\nconst kamers = {\n  hal: { tekst: 'Je staat in een hal. Er is een deur naar links en rechts.', keuzes: { links: 'keuken', rechts: 'tuin' } },\n  keuken: { tekst: 'Je bent in de keuken. Er ligt een sleutel op tafel.', keuzes: { terug: 'hal' } },\n  tuin: { tekst: 'Je bent in de tuin. Je ziet de uitgang!', keuzes: {} }\n};\nlet kamer = 'hal';"
      },
      {
        "title": "Maak je eigen verhaal",
        "text": "Kopieer het patroon en voeg drie nieuwe scènes toe. Zorg dat elke scène minstens één uitweg heeft, anders zit de speler vast.",
        "code": "// Stap 4: Maak je eigen verhaal\n// Tekst avontuur\nconst kamers = {\n  hal: { tekst: 'Je staat in een hal. Er is een deur naar links en rechts.', keuzes: { links: 'keuken', rechts: 'tuin' } },\n  keuken: { tekst: 'Je bent in de keuken. Er ligt een sleutel op tafel.', keuzes: { terug: 'hal' } },\n  tuin: { tekst: 'Je bent in de tuin. Je ziet de uitgang!', keuzes: {} }\n};\nlet kamer = 'hal';"
      }
    ],
    "tips": [
      "Teken je verhaal eerst op papier; dat voorkomt dat spelers vastlopen.",
      "Lowercase alle invoer met .lower() zodat 'Open' en 'open' hetzelfde werken.",
      "Bewaar scènes in een JSON-bestand als je verhaal heel groot wordt."
    ],
    "next": [
      "quiz-spel",
      "galgje",
      "boter-kaas-eieren"
    ],
    "custom": false
  },
  {
    "id": "weer-app",
    "title": "Weer-app",
    "emoji": "🌤️",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Vraag het actuele weer op voor elke stad — zonder API-sleutel.",
    "description": "Je leert hoe je met een API praat: een verzoek sturen, JSON terugkrijgen en de juiste velden gebruiken. We gebruiken Open-Meteo, een gratis weer-API waarvoor je geen account nodig hebt.",
    "learn": [
      "requests",
      "JSON",
      "API's",
      "params",
      "foutafhandeling"
    ],
    "steps": [
      {
        "title": "Zoek de coördinaten van een stad",
        "text": "Open-Meteo heeft een aparte zoek-API. Stuur de stadsnaam mee als parameter en bekijk wat er terugkomt. Print de JSON eerst volledig, dan zie je de structuur.",
        "code": "// Stap 1: Zoek de coördinaten van een stad\n// Weer app (werkt in de browser met internet)\nasync function haalWeer(stad) {\n  const url = 'https://wttr.in/' + encodeURIComponent(stad) + '?format=j1';\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Netwerkfout: ' + res.status);\n  const data = await res.json();\n  const huidig = data.current_condition[0];\n  return { stad, temp: huidig.temp_C, beschrijving: huidig.weatherDesc[0].value };\n}\nasync function toonWeer(steden) {\n  for (const stad of steden) {\n    try {\n      const weer = await haalWeer(stad);\n      console.log(weer.stad + ': ' + weer.temp + '°C - ' + weer.beschrijving);\n    } catch (e) {\n      console.log(stad + ': kon niet laden (' + e.message + ')');\n    }\n  }\n}\ntoonWeer(['Brussel', 'Amsterdam']);"
      },
      {
        "title": "Haal de juiste gegevens eruit",
        "text": "De API geeft een lijst results terug. Als die leeg is, bestaat de stad niet. Anders pak je het eerste resultaat met naam, land en coördinaten.",
        "code": "// Stap 2: Haal de juiste gegevens eruit\n// Weer app (werkt in de browser met internet)\nasync function haalWeer(stad) {\n  const url = 'https://wttr.in/' + encodeURIComponent(stad) + '?format=j1';\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Netwerkfout: ' + res.status);\n  const data = await res.json();\n  const huidig = data.current_condition[0];\n  return { stad, temp: huidig.temp_C, beschrijving: huidig.weatherDesc[0].value };\n}\nasync function toonWeer(steden) {\n  for (const stad of steden) {\n    try {\n      const weer = await haalWeer(stad);\n      console.log(weer.stad + ': ' + weer.temp + '°C - ' + weer.beschrijving);\n    } catch (e) {\n      console.log(stad + ': kon niet laden (' + e.message + ')');\n    }\n  }\n}\ntoonWeer(['Brussel', 'Amsterdam']);"
      },
      {
        "title": "Vraag het weer op",
        "text": "Met de coördinaten vraag je het actuele weer op. De parameter current bepaalt welke velden je terugkrijgt.",
        "code": "// Stap 3: Vraag het weer op\n// Weer app (werkt in de browser met internet)\nasync function haalWeer(stad) {\n  const url = 'https://wttr.in/' + encodeURIComponent(stad) + '?format=j1';\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Netwerkfout: ' + res.status);\n  const data = await res.json();\n  const huidig = data.current_condition[0];\n  return { stad, temp: huidig.temp_C, beschrijving: huidig.weatherDesc[0].value };\n}\nasync function toonWeer(steden) {\n  for (const stad of steden) {\n    try {\n      const weer = await haalWeer(stad);\n      console.log(weer.stad + ': ' + weer.temp + '°C - ' + weer.beschrijving);\n    } catch (e) {\n      console.log(stad + ': kon niet laden (' + e.message + ')');\n    }\n  }\n}\ntoonWeer(['Brussel', 'Amsterdam']);"
      },
      {
        "title": "Maak de uitvoer leesbaar",
        "text": "De weercode is een getal. Met een kleine functie zet je die om naar gewone taal. Daarna print je één nette zin.",
        "code": "// Stap 4: Maak de uitvoer leesbaar\n// Weer app (werkt in de browser met internet)\nasync function haalWeer(stad) {\n  const url = 'https://wttr.in/' + encodeURIComponent(stad) + '?format=j1';\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Netwerkfout: ' + res.status);\n  const data = await res.json();\n  const huidig = data.current_condition[0];\n  return { stad, temp: huidig.temp_C, beschrijving: huidig.weatherDesc[0].value };\n}\nasync function toonWeer(steden) {\n  for (const stad of steden) {\n    try {\n      const weer = await haalWeer(stad);\n      console.log(weer.stad + ': ' + weer.temp + '°C - ' + weer.beschrijving);\n    } catch (e) {\n      console.log(stad + ': kon niet laden (' + e.message + ')');\n    }\n  }\n}\ntoonWeer(['Brussel', 'Amsterdam']);"
      },
      {
        "title": "Vang netwerkfouten op",
        "text": "Een API kan traag zijn of offline. Met try/except voorkom je dat je programma crasht. Geef een duidelijke melding en stop netjes.",
        "code": "// Stap 5: Vang netwerkfouten op\n// Weer app (werkt in de browser met internet)\nasync function haalWeer(stad) {\n  const url = 'https://wttr.in/' + encodeURIComponent(stad) + '?format=j1';\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Netwerkfout: ' + res.status);\n  const data = await res.json();\n  const huidig = data.current_condition[0];\n  return { stad, temp: huidig.temp_C, beschrijving: huidig.weatherDesc[0].value };\n}\nasync function toonWeer(steden) {\n  for (const stad of steden) {\n    try {\n      const weer = await haalWeer(stad);\n      console.log(weer.stad + ': ' + weer.temp + '°C - ' + weer.beschrijving);\n    } catch (e) {\n      console.log(stad + ': kon niet laden (' + e.message + ')');\n    }\n  }\n}\ntoonWeer(['Brussel', 'Amsterdam']);"
      }
    ],
    "tips": [
      "Print de JSON één keer als je niet weet welk veld je nodig hebt.",
      "Gebruik altijd een timeout, anders kan je script eindeloos wachten.",
      "Open-Meteo vraagt geen sleutel; veel andere API's wel. Bewaar zo'n sleutel nooit in je code."
    ],
    "next": [
      "webscraper",
      "flask-blog"
    ],
    "custom": false
  },
  {
    "id": "pomodoro-timer",
    "title": "Pomodoro-timer",
    "emoji": "🍅",
    "category": "GUI",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Een echte desktop-app met een aftellende klok en start- en stopknop.",
    "description": "Je eerste grafische programma. Met HTML en JavaScript maak je een venster, labels en knoppen. De timer telt af met behulp van setTimeout(), de manier waarop HTML en JavaScript taken uitstelt zonder je venster te bevriezen.",
    "learn": [
      "HTML en JavaScript",
      "setTimeout()",
      "functies",
      "global",
      "event loop"
    ],
    "steps": [
      {
        "title": "Maak je eerste venster",
        "text": "HTML en JavaScript zit standaard bij JavaScript, je hoeft niets te installeren. Elk programma begint met een hoofdvenster en eindigt met de render-lus, dat het venster openhoudt.",
        "code": "// Stap 1: Maak je eerste venster\n// Pomodoro timer\nfunction startTimer(minuten, label = 'Focus') {\n  let resterend = Math.max(1, Math.round(minuten * 60));\n  console.log(label + ' gestart: ' + minuten + ' minuten');\n  const id = setInterval(() => {\n    const m = String(Math.floor(resterend / 60)).padStart(2, '0');\n    const s = String(resterend % 60).padStart(2, '0');\n    console.log(label + ' ' + m + ':' + s);\n    resterend--;\n    if (resterend < 0) { clearInterval(id); console.log(label + ' klaar! Neem pauze.'); }\n  }, 1000);\n  return id;\n}\n// Demo: 5 seconden (gebruik 25 voor echte pomodoro)\nstartTimer(0.1, 'Demo');"
      },
      {
        "title": "Laat de klok aftellen",
        "text": "setTimeout(tick, 1000) vraagt HTML en JavaScript om tick() over één seconde opnieuw aan te roepen. Zo blijft het venster reageren tijdens het aftellen.",
        "code": "// Stap 2: Laat de klok aftellen\n// Pomodoro timer\nfunction startTimer(minuten, label = 'Focus') {\n  let resterend = Math.max(1, Math.round(minuten * 60));\n  console.log(label + ' gestart: ' + minuten + ' minuten');\n  const id = setInterval(() => {\n    const m = String(Math.floor(resterend / 60)).padStart(2, '0');\n    const s = String(resterend % 60).padStart(2, '0');\n    console.log(label + ' ' + m + ':' + s);\n    resterend--;\n    if (resterend < 0) { clearInterval(id); console.log(label + ' klaar! Neem pauze.'); }\n  }, 1000);\n  return id;\n}\n// Demo: 5 seconden (gebruik 25 voor echte pomodoro)\nstartTimer(0.1, 'Demo');"
      },
      {
        "title": "Voeg start- en stopknoppen toe",
        "text": "De knoppen roepen functies aan. Met de variabele loopt voorkom je dat er twee timers tegelijk lopen als je twee keer op start klikt.",
        "code": "// Stap 3: Voeg start- en stopknoppen toe\n// Pomodoro timer\nfunction startTimer(minuten, label = 'Focus') {\n  let resterend = Math.max(1, Math.round(minuten * 60));\n  console.log(label + ' gestart: ' + minuten + ' minuten');\n  const id = setInterval(() => {\n    const m = String(Math.floor(resterend / 60)).padStart(2, '0');\n    const s = String(resterend % 60).padStart(2, '0');\n    console.log(label + ' ' + m + ':' + s);\n    resterend--;\n    if (resterend < 0) { clearInterval(id); console.log(label + ' klaar! Neem pauze.'); }\n  }, 1000);\n  return id;\n}\n// Demo: 5 seconden (gebruik 25 voor echte pomodoro)\nstartTimer(0.1, 'Demo');"
      },
      {
        "title": "Wissel werk en pauze af",
        "text": "Na 25 minuten werken volgt 5 minuten pauze. Houd bij in welke fase je zit en reset de seconden als de fase voorbij is. Zo wordt het een echte pomodoro.",
        "code": "// Stap 4: Wissel werk en pauze af\n// Pomodoro timer\nfunction startTimer(minuten, label = 'Focus') {\n  let resterend = Math.max(1, Math.round(minuten * 60));\n  console.log(label + ' gestart: ' + minuten + ' minuten');\n  const id = setInterval(() => {\n    const m = String(Math.floor(resterend / 60)).padStart(2, '0');\n    const s = String(resterend % 60).padStart(2, '0');\n    console.log(label + ' ' + m + ':' + s);\n    resterend--;\n    if (resterend < 0) { clearInterval(id); console.log(label + ' klaar! Neem pauze.'); }\n  }, 1000);\n  return id;\n}\n// Demo: 5 seconden (gebruik 25 voor echte pomodoro)\nstartTimer(0.1, 'Demo');"
      },
      {
        "title": "Maak het af met een melding",
        "text": "Een venster dat piept of van kleur verandert voelt pas af. Je kunt een geluid afspelen met de Audio API.",
        "code": "// Stap 5: Maak het af met een melding\n// Pomodoro timer\nfunction startTimer(minuten, label = 'Focus') {\n  let resterend = Math.max(1, Math.round(minuten * 60));\n  console.log(label + ' gestart: ' + minuten + ' minuten');\n  const id = setInterval(() => {\n    const m = String(Math.floor(resterend / 60)).padStart(2, '0');\n    const s = String(resterend % 60).padStart(2, '0');\n    console.log(label + ' ' + m + ':' + s);\n    resterend--;\n    if (resterend < 0) { clearInterval(id); console.log(label + ' klaar! Neem pauze.'); }\n  }, 1000);\n  return id;\n}\n// Demo: 5 seconden (gebruik 25 voor echte pomodoro)\nstartTimer(0.1, 'Demo');"
      }
    ],
    "tips": [
      "Gebruik root.after() nooit in een lange while-loop, anders bevriest het venster.",
      "Maak de timer instelbaar met een Entry-veld voor werk- en pauzetijd.",
      "Test de timer met 5 seconden in plaats van 25 minuten."
    ],
    "next": [
      "snake",
      "pong"
    ],
    "custom": false
  },
  {
    "id": "snake",
    "title": "Snake in de browser",
    "emoji": "🐍",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Het slangenspel: eet, groei en bots niet tegen de muur of jezelf.",
    "description": "Je eerste echte spellenproject. Je leert een game-loop opzetten, toetsen lezen, botsingen controleren en tekenen op het scherm. Aan het eind heb je een spel dat je aan vrienden kunt laten zien.",
    "learn": [
      "Canvas",
      "game loop",
      "botsingen",
      "lijsten",
      "tekenen"
    ],
    "steps": [
      {
        "title": "Zet het spelvenster op",
        "text": "Je hoeft niets te installeren; alles werkt direct in je browser. Daarna maak je een venster met een vaste celgrootte, zodat je slang en eten op een raster passen.",
        "code": "// Stap 1: Zet het spelvenster op\n// Snake - spel-logica (console demo)\nconst veld = { breedte: 10, hoogte: 10 };\nlet slang = [{x:4,y:5},{x:3,y:5},{x:2,y:5}];\nlet richting = {x:1,y:0};\nlet eten = {x:7,y:5};\nlet score = 0;\nfunction stap() {\n  const hoofd = { x: slang[0].x + richting.x, y: slang[0].y + richting.y };\n  const botstMuur = hoofd.x < 0 || hoofd.y < 0 || hoofd.x >= veld.breedte || hoofd.y >= veld.hoogte;\n  const botstZichzelf = slang.some(d => d.x === hoofd.x && d.y === hoofd.y);\n  if (botstMuur || botstZichzelf) { console.log('Game over! Score: ' + score); return false; }\n  slang.unshift(hoofd);\n  if (hoofd.x === eten.x && hoofd.y === eten.y) {\n    score++;\n    eten = { x: Math.floor(Math.random()*veld.breedte), y: Math.floor(Math.random()*veld.hoogte) };\n    console.log('Gegeten! Score: ' + score);\n  } else {\n    slang.pop();\n  }\n  console.log('Kop:', hoofd, 'Lengte:', slang.length);\n  return true;\n}\nrichting = {x:1,y:0};\nfor (let i = 0; i < 5; i++) { if (!stap()) break; }"
      },
      {
        "title": "Maak de slang en het eten",
        "text": "De slang is een lijst met coördinaten. Het eerste element is het hoofd. Het eten staat op een willekeurige cel.",
        "code": "// Stap 2: Maak de slang en het eten\n// Snake - spel-logica (console demo)\nconst veld = { breedte: 10, hoogte: 10 };\nlet slang = [{x:4,y:5},{x:3,y:5},{x:2,y:5}];\nlet richting = {x:1,y:0};\nlet eten = {x:7,y:5};\nlet score = 0;\nfunction stap() {\n  const hoofd = { x: slang[0].x + richting.x, y: slang[0].y + richting.y };\n  const botstMuur = hoofd.x < 0 || hoofd.y < 0 || hoofd.x >= veld.breedte || hoofd.y >= veld.hoogte;\n  const botstZichzelf = slang.some(d => d.x === hoofd.x && d.y === hoofd.y);\n  if (botstMuur || botstZichzelf) { console.log('Game over! Score: ' + score); return false; }\n  slang.unshift(hoofd);\n  if (hoofd.x === eten.x && hoofd.y === eten.y) {\n    score++;\n    eten = { x: Math.floor(Math.random()*veld.breedte), y: Math.floor(Math.random()*veld.hoogte) };\n    console.log('Gegeten! Score: ' + score);\n  } else {\n    slang.pop();\n  }\n  console.log('Kop:', hoofd, 'Lengte:', slang.length);\n  return true;\n}\nrichting = {x:1,y:0};\nfor (let i = 0; i < 5; i++) { if (!stap()) break; }"
      },
      {
        "title": "Lees de toetsen",
        "text": "Met een lijst met ingedrukte toetsen lees je alle toetsen tegelijk. De slang mag niet direct omkeren, anders botst hij meteen tegen zichzelf.",
        "code": "// Stap 3: Lees de toetsen\n// Snake - spel-logica (console demo)\nconst veld = { breedte: 10, hoogte: 10 };\nlet slang = [{x:4,y:5},{x:3,y:5},{x:2,y:5}];\nlet richting = {x:1,y:0};\nlet eten = {x:7,y:5};\nlet score = 0;\nfunction stap() {\n  const hoofd = { x: slang[0].x + richting.x, y: slang[0].y + richting.y };\n  const botstMuur = hoofd.x < 0 || hoofd.y < 0 || hoofd.x >= veld.breedte || hoofd.y >= veld.hoogte;\n  const botstZichzelf = slang.some(d => d.x === hoofd.x && d.y === hoofd.y);\n  if (botstMuur || botstZichzelf) { console.log('Game over! Score: ' + score); return false; }\n  slang.unshift(hoofd);\n  if (hoofd.x === eten.x && hoofd.y === eten.y) {\n    score++;\n    eten = { x: Math.floor(Math.random()*veld.breedte), y: Math.floor(Math.random()*veld.hoogte) };\n    console.log('Gegeten! Score: ' + score);\n  } else {\n    slang.pop();\n  }\n  console.log('Kop:', hoofd, 'Lengte:', slang.length);\n  return true;\n}\nrichting = {x:1,y:0};\nfor (let i = 0; i < 5; i++) { if (!stap()) break; }"
      },
      {
        "title": "Beweeg, eet en groei",
        "text": "Bereken eerst de nieuwe kop en controleer botsingen. Daarna schuif je de slang door: een nieuwe kop vooraan en het laatste stukje eraf. Alleen bij eten laat je het staartje staan.",
        "code": "// Stap 4: Beweeg, eet en groei\n// Snake - spel-logica (console demo)\nconst veld = { breedte: 10, hoogte: 10 };\nlet slang = [{x:4,y:5},{x:3,y:5},{x:2,y:5}];\nlet richting = {x:1,y:0};\nlet eten = {x:7,y:5};\nlet score = 0;\nfunction stap() {\n  const hoofd = { x: slang[0].x + richting.x, y: slang[0].y + richting.y };\n  const botstMuur = hoofd.x < 0 || hoofd.y < 0 || hoofd.x >= veld.breedte || hoofd.y >= veld.hoogte;\n  const botstZichzelf = slang.some(d => d.x === hoofd.x && d.y === hoofd.y);\n  if (botstMuur || botstZichzelf) { console.log('Game over! Score: ' + score); return false; }\n  slang.unshift(hoofd);\n  if (hoofd.x === eten.x && hoofd.y === eten.y) {\n    score++;\n    eten = { x: Math.floor(Math.random()*veld.breedte), y: Math.floor(Math.random()*veld.hoogte) };\n    console.log('Gegeten! Score: ' + score);\n  } else {\n    slang.pop();\n  }\n  console.log('Kop:', hoofd, 'Lengte:', slang.length);\n  return true;\n}\nrichting = {x:1,y:0};\nfor (let i = 0; i < 5; i++) { if (!stap()) break; }"
      },
      {
        "title": "Teken alles en houd de snelheid vast",
        "text": "Vul het scherm, teken het eten en daarna elk stuk van de slang. Met klok.tick(10) loopt het spel tien stappen per seconde.",
        "code": "// Stap 5: Teken alles en houd de snelheid vast\n// Snake - spel-logica (console demo)\nconst veld = { breedte: 10, hoogte: 10 };\nlet slang = [{x:4,y:5},{x:3,y:5},{x:2,y:5}];\nlet richting = {x:1,y:0};\nlet eten = {x:7,y:5};\nlet score = 0;\nfunction stap() {\n  const hoofd = { x: slang[0].x + richting.x, y: slang[0].y + richting.y };\n  const botstMuur = hoofd.x < 0 || hoofd.y < 0 || hoofd.x >= veld.breedte || hoofd.y >= veld.hoogte;\n  const botstZichzelf = slang.some(d => d.x === hoofd.x && d.y === hoofd.y);\n  if (botstMuur || botstZichzelf) { console.log('Game over! Score: ' + score); return false; }\n  slang.unshift(hoofd);\n  if (hoofd.x === eten.x && hoofd.y === eten.y) {\n    score++;\n    eten = { x: Math.floor(Math.random()*veld.breedte), y: Math.floor(Math.random()*veld.hoogte) };\n    console.log('Gegeten! Score: ' + score);\n  } else {\n    slang.pop();\n  }\n  console.log('Kop:', hoofd, 'Lengte:', slang.length);\n  return true;\n}\nrichting = {x:1,y:0};\nfor (let i = 0; i < 5; i++) { if (!stap()) break; }"
      }
    ],
    "tips": [
      "Houd de slang in een lijst met tuples; dat is makkelijker dan losse x- en y-variabelen.",
      "Laat de slang niet sneller worden voordat het basisspel werkt.",
      "Toon de score met pygame.font.SysFont()."
    ],
    "next": [
      "pong",
      "boter-kaas-eieren"
    ],
    "custom": false
  },
  {
    "id": "pong",
    "title": "Pong in de browser",
    "emoji": "🏓",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "De retro tennisklassieker met een computertegenstander.",
    "description": "Pong is simpel maar verrassend leerzaam: je werkt met rechthoeken, snelheden, botsingen en een tegenstander die de bal volgt. Perfect als je Snake onder de knie hebt.",
    "learn": [
      "een rechthoek op het canvas",
      "collisions",
      "snelheid",
      "game loop",
      "AI"
    ],
    "steps": [
      {
        "title": "Zet het bord klaar",
        "text": "Met een rechthoek op het canvas maak je rechthoeken voor de twee peddels en de bal. Een Rect heeft handige eigenschappen zoals top, bottom en colliderect().",
        "code": "// Stap 1: Zet het bord klaar\n// Pong - spel-logica (console demo)\nconst veld = { breedte: 80, hoogte: 40 };\nlet bal = { x: 40, y: 20, dx: 2, dy: 1 };\nlet speler = 15;\nlet computer = 15;\nlet score = { speler: 0, computer: 0 };\nfunction stap() {\n  bal.x += bal.dx; bal.y += bal.dy;\n  if (bal.y <= 0 || bal.y >= veld.hoogte) bal.dy *= -1;\n  if (bal.x <= 0) { score.computer++; bal = { x: 40, y: 20, dx: 2, dy: 1 }; console.log('Computer scoort!', score); }\n  if (bal.x >= veld.breedte) { score.speler++; bal = { x: 40, y: 20, dx: -2, dy: 1 }; console.log('Jij scoort!', score); }\n}\nfor (let i = 0; i < 60; i++) stap();\nconsole.log('Eindstand:', score);"
      },
      {
        "title": "Beweeg je peddel",
        "text": "Met W en S bestuur je de linkse peddel. Controleer de randen zodat de peddel niet uit het scherm verdwijnt.",
        "code": "// Stap 2: Beweeg je peddel\n// Pong - spel-logica (console demo)\nconst veld = { breedte: 80, hoogte: 40 };\nlet bal = { x: 40, y: 20, dx: 2, dy: 1 };\nlet speler = 15;\nlet computer = 15;\nlet score = { speler: 0, computer: 0 };\nfunction stap() {\n  bal.x += bal.dx; bal.y += bal.dy;\n  if (bal.y <= 0 || bal.y >= veld.hoogte) bal.dy *= -1;\n  if (bal.x <= 0) { score.computer++; bal = { x: 40, y: 20, dx: 2, dy: 1 }; console.log('Computer scoort!', score); }\n  if (bal.x >= veld.breedte) { score.speler++; bal = { x: 40, y: 20, dx: -2, dy: 1 }; console.log('Jij scoort!', score); }\n}\nfor (let i = 0; i < 60; i++) stap();\nconsole.log('Eindstand:', score);"
      },
      {
        "title": "Laat de bal stuiteren",
        "text": "De bal beweegt elke frame met zijn snelheid. Tegen de boven- of onderkant klapt de verticale snelheid om. Raakt hij een peddel, dan klapt de horizontale snelheid om.",
        "code": "// Stap 3: Laat de bal stuiteren\n// Pong - spel-logica (console demo)\nconst veld = { breedte: 80, hoogte: 40 };\nlet bal = { x: 40, y: 20, dx: 2, dy: 1 };\nlet speler = 15;\nlet computer = 15;\nlet score = { speler: 0, computer: 0 };\nfunction stap() {\n  bal.x += bal.dx; bal.y += bal.dy;\n  if (bal.y <= 0 || bal.y >= veld.hoogte) bal.dy *= -1;\n  if (bal.x <= 0) { score.computer++; bal = { x: 40, y: 20, dx: 2, dy: 1 }; console.log('Computer scoort!', score); }\n  if (bal.x >= veld.breedte) { score.speler++; bal = { x: 40, y: 20, dx: -2, dy: 1 }; console.log('Jij scoort!', score); }\n}\nfor (let i = 0; i < 60; i++) stap();\nconsole.log('Eindstand:', score);"
      },
      {
        "title": "Tel punten en reset de bal",
        "text": "Als de bal links of rechts uit het scherm gaat, krijgt de ander een punt. Zet de bal daarna weer in het midden.",
        "code": "// Stap 4: Tel punten en reset de bal\n// Pong - spel-logica (console demo)\nconst veld = { breedte: 80, hoogte: 40 };\nlet bal = { x: 40, y: 20, dx: 2, dy: 1 };\nlet speler = 15;\nlet computer = 15;\nlet score = { speler: 0, computer: 0 };\nfunction stap() {\n  bal.x += bal.dx; bal.y += bal.dy;\n  if (bal.y <= 0 || bal.y >= veld.hoogte) bal.dy *= -1;\n  if (bal.x <= 0) { score.computer++; bal = { x: 40, y: 20, dx: 2, dy: 1 }; console.log('Computer scoort!', score); }\n  if (bal.x >= veld.breedte) { score.speler++; bal = { x: 40, y: 20, dx: -2, dy: 1 }; console.log('Jij scoort!', score); }\n}\nfor (let i = 0; i < 60; i++) stap();\nconsole.log('Eindstand:', score);"
      },
      {
        "title": "Laat de computer spelen",
        "text": "De computerpeddel volgt de bal met een vaste snelheid. Zo is hij niet onverslaanbaar, maar doet hij wel mee.",
        "code": "// Stap 5: Laat de computer spelen\n// Pong - spel-logica (console demo)\nconst veld = { breedte: 80, hoogte: 40 };\nlet bal = { x: 40, y: 20, dx: 2, dy: 1 };\nlet speler = 15;\nlet computer = 15;\nlet score = { speler: 0, computer: 0 };\nfunction stap() {\n  bal.x += bal.dx; bal.y += bal.dy;\n  if (bal.y <= 0 || bal.y >= veld.hoogte) bal.dy *= -1;\n  if (bal.x <= 0) { score.computer++; bal = { x: 40, y: 20, dx: 2, dy: 1 }; console.log('Computer scoort!', score); }\n  if (bal.x >= veld.breedte) { score.speler++; bal = { x: 40, y: 20, dx: -2, dy: 1 }; console.log('Jij scoort!', score); }\n}\nfor (let i = 0; i < 60; i++) stap();\nconsole.log('Eindstand:', score);"
      }
    ],
    "tips": [
      "Houd de bal net iets langzamer dan de peddels, anders is het spel niet leuk.",
      "Voeg een scorebord toe met pygame.font.SysFont().",
      "Met pijltjes in plaats van W/S kun je ook met twee spelers spelen."
    ],
    "next": [
      "snake",
      "boter-kaas-eieren"
    ],
    "custom": false
  },
  {
    "id": "webscraper",
    "title": "Webscraper voor nieuwskoppen",
    "emoji": "🕷️",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Haal automatisch de nieuwste koppen van een website en bewaar ze als CSV.",
    "description": "Je leert hoe een webpagina in elkaar zit en hoe je met BeautifulSoup informatie eruit haalt. We oefenen op een site die scraping toestaat. Je leert ook waarom je altijd de regels van een site moet respecteren.",
    "learn": [
      "requests",
      "BeautifulSoup",
      "HTML",
      "selectors",
      "CSV"
    ],
    "steps": [
      {
        "title": "Haal een pagina op",
        "text": "Je hoeft niets te installeren; alles werkt direct in je browser. Vraag de pagina op met een herkenbare User-Agent en een timeout.",
        "code": "// Stap 1: Haal een pagina op\n// Web scraper (werkt in browser; sommige sites blokkeren CORS)\nasync function haalTitels(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Kon pagina niet laden: ' + res.status);\n  const html = await res.text();\n  const matches = [...html.matchAll(/<h[12][^>]*>(.*?)<\\/h[12]>/gi)];\n  return matches.map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);\n}\nasync function main() {\n  try {\n    const titels = await haalTitels('https://example.com');\n    console.log('Titels gevonden: ' + titels.length);\n    titels.slice(0, 10).forEach((t, i) => console.log((i + 1) + '. ' + t));\n  } catch (e) {\n    console.log('Fout: ' + e.message);\n    console.log('Tip: sommige websites blokkeren fetch vanuit de browser (CORS).');\n  }\n}\nmain();"
      },
      {
        "title": "Zoek de juiste elementen",
        "text": "Open de pagina in je browser en bekijk de HTML. De koppen staan in een span met class titleline. Met select() zoek je op CSS-selector.",
        "code": "// Stap 2: Zoek de juiste elementen\n// Web scraper (werkt in browser; sommige sites blokkeren CORS)\nasync function haalTitels(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Kon pagina niet laden: ' + res.status);\n  const html = await res.text();\n  const matches = [...html.matchAll(/<h[12][^>]*>(.*?)<\\/h[12]>/gi)];\n  return matches.map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);\n}\nasync function main() {\n  try {\n    const titels = await haalTitels('https://example.com');\n    console.log('Titels gevonden: ' + titels.length);\n    titels.slice(0, 10).forEach((t, i) => console.log((i + 1) + '. ' + t));\n  } catch (e) {\n    console.log('Fout: ' + e.message);\n    console.log('Tip: sommige websites blokkeren fetch vanuit de browser (CORS).');\n  }\n}\nmain();"
      },
      {
        "title": "Bewaar titel en link",
        "text": "Elke titel bevat een link. Met find('a') pak je die link en met ['href'] lees je het adres. Zet de resultaten in een lijst met woordenboeken.",
        "code": "// Stap 3: Bewaar titel en link\n// Web scraper (werkt in browser; sommige sites blokkeren CORS)\nasync function haalTitels(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Kon pagina niet laden: ' + res.status);\n  const html = await res.text();\n  const matches = [...html.matchAll(/<h[12][^>]*>(.*?)<\\/h[12]>/gi)];\n  return matches.map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);\n}\nasync function main() {\n  try {\n    const titels = await haalTitels('https://example.com');\n    console.log('Titels gevonden: ' + titels.length);\n    titels.slice(0, 10).forEach((t, i) => console.log((i + 1) + '. ' + t));\n  } catch (e) {\n    console.log('Fout: ' + e.message);\n    console.log('Tip: sommige websites blokkeren fetch vanuit de browser (CORS).');\n  }\n}\nmain();"
      },
      {
        "title": "Schrijf de resultaten naar CSV",
        "text": "Met de csv-module maak je een bestand dat je in Excel of Google Sheets kunt openen. newline='' voorkomt lege regels op Windows.",
        "code": "// Stap 4: Schrijf de resultaten naar CSV\n// Web scraper (werkt in browser; sommige sites blokkeren CORS)\nasync function haalTitels(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Kon pagina niet laden: ' + res.status);\n  const html = await res.text();\n  const matches = [...html.matchAll(/<h[12][^>]*>(.*?)<\\/h[12]>/gi)];\n  return matches.map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);\n}\nasync function main() {\n  try {\n    const titels = await haalTitels('https://example.com');\n    console.log('Titels gevonden: ' + titels.length);\n    titels.slice(0, 10).forEach((t, i) => console.log((i + 1) + '. ' + t));\n  } catch (e) {\n    console.log('Fout: ' + e.message);\n    console.log('Tip: sommige websites blokkeren fetch vanuit de browser (CORS).');\n  }\n}\nmain();"
      },
      {
        "title": "Respecteer de regels",
        "text": "Niet elke site wil dat je hem automatisch uitleest. Kijk altijd naar robots.txt en de gebruiksvoorwaarden. Doe rustig aan met verzoeken en zet geen persoonlijke gegevens in je User-Agent.",
        "code": "// Stap 5: Respecteer de regels\n// Web scraper (werkt in browser; sommige sites blokkeren CORS)\nasync function haalTitels(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Kon pagina niet laden: ' + res.status);\n  const html = await res.text();\n  const matches = [...html.matchAll(/<h[12][^>]*>(.*?)<\\/h[12]>/gi)];\n  return matches.map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);\n}\nasync function main() {\n  try {\n    const titels = await haalTitels('https://example.com');\n    console.log('Titels gevonden: ' + titels.length);\n    titels.slice(0, 10).forEach((t, i) => console.log((i + 1) + '. ' + t));\n  } catch (e) {\n    console.log('Fout: ' + e.message);\n    console.log('Tip: sommige websites blokkeren fetch vanuit de browser (CORS).');\n  }\n}\nmain();"
      }
    ],
    "tips": [
      "Websites veranderen; als je selector niet werkt, bekijk dan opnieuw de HTML.",
      "Scrape geen persoonlijke data en omzeil geen inlogmuren.",
      "Bewaar ruwe HTML tijdens het ontwikkelen, dan hoef je niet steeds opnieuw te laden."
    ],
    "next": [
      "weer-app",
      "flask-blog"
    ],
    "custom": false
  },
  {
    "id": "flask-blog",
    "title": "Blog",
    "emoji": "📝",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Je eerste echte website met routes, templates en een formulier.",
    "description": "Je bouwt een webpagina met HTML en JavaScript. Je bouwt een blog met een homepagina, detailpagina's en een formulier om nieuwe posts te maken. Zo leer je hoe het web werkt: verzoek, route, antwoord.",
    "learn": [
      "webpagina",
      "routes",
      "Jinja",
      "HTML",
      "POST"
    ],
    "steps": [
      {
        "title": "Start een minimale webpagina",
        "text": "Je hoeft niets te installeren; alles werkt direct in je browser. Elke route is een functie die teruggeeft wat de browser moet tonen. In de browserconsole zie je fouten meteen.",
        "code": "// Stap 1: Start een minimale webpagina\n// Blog-app (JavaScript versie, data in geheugen)\nconst posts = [\n  { id: 1, titel: 'Welkom bij mijn blog', tekst: 'Dit is mijn eerste bericht.', datum: '2026-01-01' },\n  { id: 2, titel: 'JavaScript leren', tekst: 'Vandaag bouwde ik een mini-blog in JS.', datum: '2026-01-02' }\n];\nfunction toonPosts() {\n  console.log('=== Mijn Blog ===');\n  posts.forEach(p => {\n    console.log('\\n# ' + p.titel);\n    console.log(p.datum);\n    console.log(p.tekst);\n  });\n}\nfunction voegPostToe(titel, tekst) {\n  const post = { id: posts.length + 1, titel, tekst, datum: new Date().toISOString().slice(0,10) };\n  posts.push(post);\n  console.log('Post toegevoegd: ' + titel);\n  return post;\n}\nvoegPostToe('Nieuwe post', 'Ik heb een functie toegevoegd om posts te maken.');\ntoonPosts();"
      },
      {
        "title": "Gebruik templates in plaats van HTML-strings",
        "text": "Plaats een bestand index.html in de map templates. Met render_template() geef je JavaScript-data door aan de HTML. Jinja regelt de rest.",
        "code": "// Stap 2: Gebruik templates in plaats van HTML-strings\n// Blog-app (JavaScript versie, data in geheugen)\nconst posts = [\n  { id: 1, titel: 'Welkom bij mijn blog', tekst: 'Dit is mijn eerste bericht.', datum: '2026-01-01' },\n  { id: 2, titel: 'JavaScript leren', tekst: 'Vandaag bouwde ik een mini-blog in JS.', datum: '2026-01-02' }\n];\nfunction toonPosts() {\n  console.log('=== Mijn Blog ===');\n  posts.forEach(p => {\n    console.log('\\n# ' + p.titel);\n    console.log(p.datum);\n    console.log(p.tekst);\n  });\n}\nfunction voegPostToe(titel, tekst) {\n  const post = { id: posts.length + 1, titel, tekst, datum: new Date().toISOString().slice(0,10) };\n  posts.push(post);\n  console.log('Post toegevoegd: ' + titel);\n  return post;\n}\nvoegPostToe('Nieuwe post', 'Ik heb een functie toegevoegd om posts te maken.');\ntoonPosts();"
      },
      {
        "title": "Toon de posts met een loop",
        "text": "In Jinja gebruik je {% for %} en {{ }}. Dit is de index.html in de map templates. De opmaak mag je zo uitgebreid maken als je wilt.",
        "code": "// Stap 3: Toon de posts met een loop\n// Blog-app (JavaScript versie, data in geheugen)\nconst posts = [\n  { id: 1, titel: 'Welkom bij mijn blog', tekst: 'Dit is mijn eerste bericht.', datum: '2026-01-01' },\n  { id: 2, titel: 'JavaScript leren', tekst: 'Vandaag bouwde ik een mini-blog in JS.', datum: '2026-01-02' }\n];\nfunction toonPosts() {\n  console.log('=== Mijn Blog ===');\n  posts.forEach(p => {\n    console.log('\\n# ' + p.titel);\n    console.log(p.datum);\n    console.log(p.tekst);\n  });\n}\nfunction voegPostToe(titel, tekst) {\n  const post = { id: posts.length + 1, titel, tekst, datum: new Date().toISOString().slice(0,10) };\n  posts.push(post);\n  console.log('Post toegevoegd: ' + titel);\n  return post;\n}\nvoegPostToe('Nieuwe post', 'Ik heb een functie toegevoegd om posts te maken.');\ntoonPosts();"
      },
      {
        "title": "Maak een detailpagina",
        "text": "Een route met een variabele noemt de post op. Door <int:nummer> accepteert webpagina alleen getallen. Zo krijg je nette URL's zoals /post/1.",
        "code": "// Stap 4: Maak een detailpagina\n// Blog-app (JavaScript versie, data in geheugen)\nconst posts = [\n  { id: 1, titel: 'Welkom bij mijn blog', tekst: 'Dit is mijn eerste bericht.', datum: '2026-01-01' },\n  { id: 2, titel: 'JavaScript leren', tekst: 'Vandaag bouwde ik een mini-blog in JS.', datum: '2026-01-02' }\n];\nfunction toonPosts() {\n  console.log('=== Mijn Blog ===');\n  posts.forEach(p => {\n    console.log('\\n# ' + p.titel);\n    console.log(p.datum);\n    console.log(p.tekst);\n  });\n}\nfunction voegPostToe(titel, tekst) {\n  const post = { id: posts.length + 1, titel, tekst, datum: new Date().toISOString().slice(0,10) };\n  posts.push(post);\n  console.log('Post toegevoegd: ' + titel);\n  return post;\n}\nvoegPostToe('Nieuwe post', 'Ik heb een functie toegevoegd om posts te maken.');\ntoonPosts();"
      },
      {
        "title": "Voeg een formulier toe",
        "text": "Bij GET toon je het formulier, bij POST verwerk je de invoer. Daarna stuur je de bezoeker terug naar de homepagina met redirect().",
        "code": "// Stap 5: Voeg een formulier toe\n// Blog-app (JavaScript versie, data in geheugen)\nconst posts = [\n  { id: 1, titel: 'Welkom bij mijn blog', tekst: 'Dit is mijn eerste bericht.', datum: '2026-01-01' },\n  { id: 2, titel: 'JavaScript leren', tekst: 'Vandaag bouwde ik een mini-blog in JS.', datum: '2026-01-02' }\n];\nfunction toonPosts() {\n  console.log('=== Mijn Blog ===');\n  posts.forEach(p => {\n    console.log('\\n# ' + p.titel);\n    console.log(p.datum);\n    console.log(p.tekst);\n  });\n}\nfunction voegPostToe(titel, tekst) {\n  const post = { id: posts.length + 1, titel, tekst, datum: new Date().toISOString().slice(0,10) };\n  posts.push(post);\n  console.log('Post toegevoegd: ' + titel);\n  return post;\n}\nvoegPostToe('Nieuwe post', 'Ik heb een functie toegevoegd om posts te maken.');\ntoonPosts();"
      }
    ],
    "tips": [
      "Zet nooit debug=True op een publieke server.",
      "Gebruik url_for() in plaats van hardgecodeerde links.",
      "Posts verdwijnen bij een herstart; later vervang je de lijst door een database."
    ],
    "next": [
      "webscraper",
      "weer-app"
    ],
    "custom": false
  },
  {
    "id": "budget-tracker",
    "title": "Budget-tracker",
    "emoji": "💰",
    "category": "Data & AI",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Houd uitgaven bij in CSV en maak een staafdiagram per categorie.",
    "description": "Je combineert bestanden lezen en schrijven met rekenen en data-visualisatie. Aan het eind heb je een script dat je uitgaven analyseert en laat zien waar je geld naartoe gaat.",
    "learn": [
      "CSV",
      "DictReader",
      "object",
      "Canvas-grafieken",
      "data-analyse"
    ],
    "steps": [
      {
        "title": "Maak een CSV met uitgaven",
        "text": "Een CSV-bestand is platte tekst met komma's. De eerste regel bevat de kolomnamen. Maak dit bestand met de hand of met een kort script.",
        "code": "// Stap 1: Maak een CSV met uitgaven\n// Budget tracker\nconst uitgaven = [];\nfunction voegUitgave(naam, bedrag, categorie = 'algemeen') {\n  uitgaven.push({ naam, bedrag: Number(bedrag), categorie, datum: new Date().toISOString().slice(0,10) });\n}\nfunction totaal(items = uitgaven) {\n  return items.reduce((som, item) => som + item.bedrag, 0);\n}\nfunction overzicht() {\n  console.log('=== Budget overzicht ===');\n  uitgaven.forEach(u => console.log('- ' + u.naam + ' (' + u.categorie + '): € ' + u.bedrag.toFixed(2)));\n  console.log('Totaal: € ' + totaal().toFixed(2));\n}\nvoegUitgave('Boodschappen', 42.5, 'eten');\nvoegUitgave('Buskaart', 15, 'vervoer');\nvoegUitgave('Snack', 3.8, 'eten');\noverzicht();\nconsole.log('Eten: € ' + totaal(uitgaven.filter(u=>u.categorie==='eten')).toFixed(2));"
      },
      {
        "title": "Lees de uitgaven in",
        "text": "DictReader maakt van elke rij een woordenboek met de kolomnamen als sleutels. Zo hoef je geen indexen te onthouden.",
        "code": "// Stap 2: Lees de uitgaven in\n// Budget tracker\nconst uitgaven = [];\nfunction voegUitgave(naam, bedrag, categorie = 'algemeen') {\n  uitgaven.push({ naam, bedrag: Number(bedrag), categorie, datum: new Date().toISOString().slice(0,10) });\n}\nfunction totaal(items = uitgaven) {\n  return items.reduce((som, item) => som + item.bedrag, 0);\n}\nfunction overzicht() {\n  console.log('=== Budget overzicht ===');\n  uitgaven.forEach(u => console.log('- ' + u.naam + ' (' + u.categorie + '): € ' + u.bedrag.toFixed(2)));\n  console.log('Totaal: € ' + totaal().toFixed(2));\n}\nvoegUitgave('Boodschappen', 42.5, 'eten');\nvoegUitgave('Buskaart', 15, 'vervoer');\nvoegUitgave('Snack', 3.8, 'eten');\noverzicht();\nconsole.log('Eten: € ' + totaal(uitgaven.filter(u=>u.categorie==='eten')).toFixed(2));"
      },
      {
        "title": "Bereken het totaal per categorie",
        "text": "Met een woordenboek tel je bedragen op. get() geeft 0 als de categorie nog niet bestaat, zodat je veilig kunt optellen.",
        "code": "// Stap 3: Bereken het totaal per categorie\n// Budget tracker\nconst uitgaven = [];\nfunction voegUitgave(naam, bedrag, categorie = 'algemeen') {\n  uitgaven.push({ naam, bedrag: Number(bedrag), categorie, datum: new Date().toISOString().slice(0,10) });\n}\nfunction totaal(items = uitgaven) {\n  return items.reduce((som, item) => som + item.bedrag, 0);\n}\nfunction overzicht() {\n  console.log('=== Budget overzicht ===');\n  uitgaven.forEach(u => console.log('- ' + u.naam + ' (' + u.categorie + '): € ' + u.bedrag.toFixed(2)));\n  console.log('Totaal: € ' + totaal().toFixed(2));\n}\nvoegUitgave('Boodschappen', 42.5, 'eten');\nvoegUitgave('Buskaart', 15, 'vervoer');\nvoegUitgave('Snack', 3.8, 'eten');\noverzicht();\nconsole.log('Eten: € ' + totaal(uitgaven.filter(u=>u.categorie==='eten')).toFixed(2));"
      },
      {
        "title": "Teken een staafdiagram",
        "text": "Je hoeft niets te installeren; alles werkt direct in je browser. Daarna maak je in drie regels een grafiek. plt.show() opent een venster met de grafiek.",
        "code": "// Stap 4: Teken een staafdiagram\n// Budget tracker\nconst uitgaven = [];\nfunction voegUitgave(naam, bedrag, categorie = 'algemeen') {\n  uitgaven.push({ naam, bedrag: Number(bedrag), categorie, datum: new Date().toISOString().slice(0,10) });\n}\nfunction totaal(items = uitgaven) {\n  return items.reduce((som, item) => som + item.bedrag, 0);\n}\nfunction overzicht() {\n  console.log('=== Budget overzicht ===');\n  uitgaven.forEach(u => console.log('- ' + u.naam + ' (' + u.categorie + '): € ' + u.bedrag.toFixed(2)));\n  console.log('Totaal: € ' + totaal().toFixed(2));\n}\nvoegUitgave('Boodschappen', 42.5, 'eten');\nvoegUitgave('Buskaart', 15, 'vervoer');\nvoegUitgave('Snack', 3.8, 'eten');\noverzicht();\nconsole.log('Eten: € ' + totaal(uitgaven.filter(u=>u.categorie==='eten')).toFixed(2));"
      },
      {
        "title": "Voeg een nieuwe uitgave toe",
        "text": "Vraag de gegevens met prompt() en schrijf één regel bij aan het bestand. Met mode 'a' voeg je toe in plaats van te overschrijven.",
        "code": "// Stap 5: Voeg een nieuwe uitgave toe\n// Budget tracker\nconst uitgaven = [];\nfunction voegUitgave(naam, bedrag, categorie = 'algemeen') {\n  uitgaven.push({ naam, bedrag: Number(bedrag), categorie, datum: new Date().toISOString().slice(0,10) });\n}\nfunction totaal(items = uitgaven) {\n  return items.reduce((som, item) => som + item.bedrag, 0);\n}\nfunction overzicht() {\n  console.log('=== Budget overzicht ===');\n  uitgaven.forEach(u => console.log('- ' + u.naam + ' (' + u.categorie + '): € ' + u.bedrag.toFixed(2)));\n  console.log('Totaal: € ' + totaal().toFixed(2));\n}\nvoegUitgave('Boodschappen', 42.5, 'eten');\nvoegUitgave('Buskaart', 15, 'vervoer');\nvoegUitgave('Snack', 3.8, 'eten');\noverzicht();\nconsole.log('Eten: € ' + totaal(uitgaven.filter(u=>u.categorie==='eten')).toFixed(2));"
      }
    ],
    "tips": [
      "Gebruik Decimal in plaats van float als je met echt geld rekenen moet.",
      "Maak een maandfilter met rij['datum'].startswith('2026-11').",
      "Bewaar een budget per categorie en kleur de balken rood als je eroverheen gaat."
    ],
    "next": [
      "todo-lijst",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "organiseer-downloads",
    "title": "Organiseer je Downloads-map",
    "emoji": "🗂️",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Sorteer bestanden automatisch in mappen op basis van hun extensie.",
    "description": "Een script dat je echt kunt gebruiken. Je leert werken met pathlib, bestanden verplaatsen en — heel belangrijk — eerst een droge run doen voordat je iets aanraakt. Veiligheid boven alles.",
    "learn": [
      "pathlib",
      "bestanden",
      "extensies",
      "dry-run",
      "csv-log"
    ],
    "steps": [
      {
        "title": "Bekijk wat er in de map staat",
        "text": "Path.home() geeft je gebruikersmap. Met iterdir() loop je door de inhoud. Print eerst alleen de namen: nog niets verplaatsen.",
        "code": "// Stap 1: Bekijk wat er in de map staat\n// Organiseer je Downloads-map\n// Sorteer bestanden automatisch in mappen op basis van hun extensie.\n// Categorie: Handige tools"
      },
      {
        "title": "Bepaal de doelmap per extensie",
        "text": "Een woordenboek koppelt elke extensie aan een mapnaam. Bestanden met een onbekende extensie laat je staan.",
        "code": "// Stap 2: Bepaal de doelmap per extensie\n// Organiseer je Downloads-map\n// Sorteer bestanden automatisch in mappen op basis van hun extensie.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Organiseer je Downloads-map',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Doe eerst een droge run",
        "text": "Print wat je zou verplaatsen zonder het echt te doen. Controleer de lijst goed. Dit voorkomt dat je per ongeluk bestanden kwijtraakt.",
        "code": "// Stap 3: Doe eerst een droge run\n// Organiseer je Downloads-map\n// Sorteer bestanden automatisch in mappen op basis van hun extensie.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Organiseer je Downloads-map',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Sorteer bestanden automatisch in mappen op basis van hun extensie.');\n  // Stap 1: Bekijk wat er in de map staat\n  // Stap 2: Bepaal de doelmap per extensie\n  // Stap 3: Doe eerst een droge run\n  // Stap 4: Verplaats de bestanden\n  // Stap 5: Maak een logboek\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Verplaats de bestanden",
        "text": "Maak de doelmap aan met mkdir(exist_ok=True) en verplaats daarna elk bestand met rename(). Test dit eerst op een kopie van je map.",
        "code": "// Stap 4: Verplaats de bestanden\n// Organiseer je Downloads-map\n// Sorteer bestanden automatisch in mappen op basis van hun extensie.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Organiseer je Downloads-map',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Sorteer bestanden automatisch in mappen op basis van hun extensie.');\n  // Stap 1: Bekijk wat er in de map staat\n  // Stap 2: Bepaal de doelmap per extensie\n  // Stap 3: Doe eerst een droge run\n  // Stap 4: Verplaats de bestanden\n  // Stap 5: Maak een logboek\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een logboek",
        "text": "Schrijf voor elk verplaatst bestand de oude en nieuwe locatie naar een CSV. Zo kun je later terugzoeken waar iets naartoe is gegaan.",
        "code": "// Stap 5: Maak een logboek\n// Organiseer je Downloads-map\n// Sorteer bestanden automatisch in mappen op basis van hun extensie.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Organiseer je Downloads-map',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Sorteer bestanden automatisch in mappen op basis van hun extensie.');\n  // Stap 1: Bekijk wat er in de map staat\n  // Stap 2: Bepaal de doelmap per extensie\n  // Stap 3: Doe eerst een droge run\n  // Stap 4: Verplaats de bestanden\n  // Stap 5: Maak een logboek\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test altijd op een tijdelijke map voordat je je echte Downloads-map sorteert.",
      "Sla verborgen bestanden over, zoals .gitignore of configuratiebestanden.",
      "Maak een undo-script dat het CSV-logboek terugleest."
    ],
    "next": [
      "todo-lijst",
      "markdown-html"
    ],
    "custom": false
  },
  {
    "id": "markdown-html",
    "title": "Markdown naar HTML",
    "emoji": "📄",
    "category": "Handige tools",
    "level": "Gemiddeld",
    "time": "50 min",
    "summary": "Zet een eenvoudig Markdown-bestand om naar een webpagina.",
    "description": "Je leert hoe tekstverwerking werkt met reguliere expressies. Je leest een .md-bestand, vervangt koppen en vetgedrukte tekst door HTML en schrijft een complete webpagina weg.",
    "learn": [
      "re",
      "regex",
      "Path",
      "tekstverwerking",
      "HTML"
    ],
    "steps": [
      {
        "title": "Lees een Markdown-bestand",
        "text": "Maak een bestand notitie.md met een paar regels tekst. Path leest het bestand in één keer als string.",
        "code": "// Stap 1: Lees een Markdown-bestand\n// Markdown naar HTML\n// Zet een eenvoudig Markdown-bestand om naar een webpagina.\n// Categorie: Handige tools"
      },
      {
        "title": "Vervang koppen",
        "text": "Met re.sub() vervang je een patroon. De vlag re.MULTILINE zorgt dat ^ aan het begin van elke regel matcht. De \\1 in de vervanging is de tekst tussen haakjes.",
        "code": "// Stap 2: Vervang koppen\n// Markdown naar HTML\n// Zet een eenvoudig Markdown-bestand om naar een webpagina.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Markdown naar HTML',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak tekst vet",
        "text": "Twee sterretjes rond tekst wordt <strong>. Het vraagteken in (.+?) zorgt dat de match zo kort mogelijk is, zodat twee vetgedrukte stukken op één regel niet samensmelten.",
        "code": "// Stap 3: Maak tekst vet\n// Markdown naar HTML\n// Zet een eenvoudig Markdown-bestand om naar een webpagina.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Markdown naar HTML',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een eenvoudig Markdown-bestand om naar een webpagina.');\n  // Stap 1: Lees een Markdown-bestand\n  // Stap 2: Vervang koppen\n  // Stap 3: Maak tekst vet\n  // Stap 4: Maak er een complete pagina van\n  // Stap 5: Test met lastige tekst\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak er een complete pagina van",
        "text": "Plak de omgezette tekst tussen HTML-tags en schrijf het resultaat naar een .html-bestand. Open dat bestand daarna in je browser.",
        "code": "// Stap 4: Maak er een complete pagina van\n// Markdown naar HTML\n// Zet een eenvoudig Markdown-bestand om naar een webpagina.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Markdown naar HTML',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een eenvoudig Markdown-bestand om naar een webpagina.');\n  // Stap 1: Lees een Markdown-bestand\n  // Stap 2: Vervang koppen\n  // Stap 3: Maak tekst vet\n  // Stap 4: Maak er een complete pagina van\n  // Stap 5: Test met lastige tekst\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test met lastige tekst",
        "text": "Probeer koppen, vetgedrukte woorden en lege regels door elkaar. Reguliere expressies zijn krachtig, maar je moet randgevallen testen. Voor serieus werk gebruik je de markdown-bibliotheek.",
        "code": "// Stap 5: Test met lastige tekst\n// Markdown naar HTML\n// Zet een eenvoudig Markdown-bestand om naar een webpagina.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Markdown naar HTML',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een eenvoudig Markdown-bestand om naar een webpagina.');\n  // Stap 1: Lees een Markdown-bestand\n  // Stap 2: Vervang koppen\n  // Stap 3: Maak tekst vet\n  // Stap 4: Maak er een complete pagina van\n  // Stap 5: Test met lastige tekst\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Begin met één soort opmaak tegelijk; test na elke toevoeging.",
      "Gebruik een online regex-tester om je patronen te controleren.",
      "Voor productiegebruik is de markdown-bibliotheek betrouwbaarder dan zelf schrijven."
    ],
    "next": [
      "webscraper",
      "flask-blog",
      "organiseer-downloads"
    ],
    "custom": false
  },
  {
    "id": "sudoku-oplosser",
    "title": "Sudoku-oplosser",
    "emoji": "🧩",
    "category": "Data & AI",
    "level": "Gevorderd",
    "time": "90 min",
    "summary": "Laat JavaScript elke sudoku oplossen met backtracking.",
    "description": "Dit is een echte algoritme-uitdaging. Je leert recursie en backtracking: proberen, vastlopen en teruggaan. Het is misschien het slimste kleine programma dat je tot nu toe schrijft.",
    "learn": [
      "recursie",
      "backtracking",
      "2D-lijsten",
      "algoritmes",
      "functies"
    ],
    "steps": [
      {
        "title": "Zet de sudoku in een 2D-lijst",
        "text": "Een sudoku is een lijst van negen rijen, elk met negen getallen. Nul betekent een leeg vakje. Print het bord in een leesbaar rooster.",
        "code": "// Stap 1: Zet de sudoku in een 2D-lijst\n// Sudoku-oplosser\n// Laat JavaScript elke sudoku oplossen met backtracking.\n// Categorie: Data & AI"
      },
      {
        "title": "Controleer of een getal mag",
        "text": "Een getal mag niet twee keer in dezelfde rij, kolom of 3x3-box staan. Bereken eerst waar de box begint en loop die daarna door.",
        "code": "// Stap 2: Controleer of een getal mag\n// Sudoku-oplosser\n// Laat JavaScript elke sudoku oplossen met backtracking.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sudoku-oplosser',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Schrijf de backtracking-oplosser",
        "text": "Zoek een leeg vakje. Probeer de getallen 1 tot 9. Als een getal mag, zet je het neer en roep je de functie opnieuw aan. Loopt dat vast, dan zet je het vakje terug op 0. Dat is backtracking.",
        "code": "// Stap 3: Schrijf de backtracking-oplosser\n// Sudoku-oplosser\n// Laat JavaScript elke sudoku oplossen met backtracking.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sudoku-oplosser',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript elke sudoku oplossen met backtracking.');\n  // Stap 1: Zet de sudoku in een 2D-lijst\n  // Stap 2: Controleer of een getal mag\n  // Stap 3: Schrijf de backtracking-oplosser\n  // Stap 4: Los het bord op\n  // Stap 5: Maak een sudoku-generator\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Los het bord op",
        "text": "Roep de functie aan en print het resultaat. Als er geen oplossing is, krijg je False terug. Probeer daarna een leeg bord of een moeilijkere sudoku.",
        "code": "// Stap 4: Los het bord op\n// Sudoku-oplosser\n// Laat JavaScript elke sudoku oplossen met backtracking.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sudoku-oplosser',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript elke sudoku oplossen met backtracking.');\n  // Stap 1: Zet de sudoku in een 2D-lijst\n  // Stap 2: Controleer of een getal mag\n  // Stap 3: Schrijf de backtracking-oplosser\n  // Stap 4: Los het bord op\n  // Stap 5: Maak een sudoku-generator\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een sudoku-generator",
        "text": "Als bonus kun je een sudoku maken: vul een leeg bord met de oplosser en haal daarna willekeurig cijfers weg. Controleer dat er nog steeds precies één oplossing is.",
        "code": "// Stap 5: Maak een sudoku-generator\n// Sudoku-oplosser\n// Laat JavaScript elke sudoku oplossen met backtracking.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sudoku-oplosser',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript elke sudoku oplossen met backtracking.');\n  // Stap 1: Zet de sudoku in een 2D-lijst\n  // Stap 2: Controleer of een getal mag\n  // Stap 3: Schrijf de backtracking-oplosser\n  // Stap 4: Los het bord op\n  // Stap 5: Maak een sudoku-generator\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Print het bord na elke stap tijdens het debuggen, dan zie je wat de recursie doet.",
      "Begin met een bijna-af bord; dat is sneller te testen.",
      "Een echte puzzelgenerator moet controleren of er nog maar één oplossing is."
    ],
    "next": [
      "budget-tracker",
      "csv-analyse"
    ],
    "custom": false
  },
  {
    "id": "memorie",
    "title": "Memorie",
    "emoji": "🃏",
    "category": "Games",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Draai kaartjes om en vind alle paren.",
    "description": "Je bouwt een tekstversie van memorie. De computer schudt een lijst met paren en jij draait steeds twee kaartjes om. Je leert lijsten, random.shuffle() en het vergelijken van waarden.",
    "learn": [
      "arrays",
      "random.shuffle",
      "for",
      "functies"
    ],
    "steps": [
      {
        "title": "Maak een geschudde stapel",
        "text": "Bouw een lijst met elk symbool twee keer en schud hem. Zo liggen de paren willekeurig door elkaar.",
        "code": "// Stap 1: Maak een geschudde stapel\n// Memorie\n// Draai kaartjes om en vind alle paren.\n// Categorie: Games"
      },
      {
        "title": "Draai twee kaarten om",
        "text": "Vraag de speler om twee posities. Controleer daarna of de symbolen gelijk zijn.",
        "code": "// Stap 2: Draai twee kaarten om\n// Memorie\n// Draai kaartjes om en vind alle paren.\n// Categorie: Games\n\nconst state = {\n  project: 'Memorie',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Draai kaartjes om en vind alle paren.');\n  // Stap 1: Maak een geschudde stapel\n  // Stap 2: Draai twee kaarten om\n  // Stap 3: Ga door tot alle paren gevonden zijn\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Ga door tot alle paren gevonden zijn",
        "text": "Houd bij welke paren al gevonden zijn en stop wanneer alles open is.",
        "code": "// Stap 3: Ga door tot alle paren gevonden zijn\n// Memorie\n// Draai kaartjes om en vind alle paren.\n// Categorie: Games\n\nconst state = {\n  project: 'Memorie',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Draai kaartjes om en vind alle paren.');\n  // Stap 1: Maak een geschudde stapel\n  // Stap 2: Draai twee kaarten om\n  // Stap 3: Ga door tot alle paren gevonden zijn\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Print de stapel tijdens het testen, dan zie je of het schudden werkt.",
      "Voeg een beurtenteller toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "woord-raden",
    "title": "Woord raden",
    "emoji": "🔤",
    "category": "Games",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Raad een geheim woord letter voor letter.",
    "description": "Een variant op galgje waarbij je met een set bijhoudt welke letters al geraden zijn. Je leert sets, strings en lussen combineren.",
    "learn": [
      "set",
      "strings",
      "lussen",
      "if / else"
    ],
    "steps": [
      {
        "title": "Kies een woord en maak het geheim",
        "text": "Vervang nog niet geraden letters door streepjes. Dat maakt de voortgang zichtbaar.",
        "code": "// Stap 1: Kies een woord en maak het geheim\n// Woord raden\n// Raad een geheim woord letter voor letter.\n// Categorie: Games"
      },
      {
        "title": "Verwerk een letter",
        "text": "Voeg de letter toe aan de set en controleer of hij in het woord zit.",
        "code": "// Stap 2: Verwerk een letter\n// Woord raden\n// Raad een geheim woord letter voor letter.\n// Categorie: Games\n\nconst state = {\n  project: 'Woord raden',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een geheim woord letter voor letter.');\n  // Stap 1: Kies een woord en maak het geheim\n  // Stap 2: Verwerk een letter\n  // Stap 3: Stop als het woord compleet is\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Stop als het woord compleet is",
        "text": "Blijf vragen tot elke letter geraden is. Tel ook de fouten mee.",
        "code": "// Stap 3: Stop als het woord compleet is\n// Woord raden\n// Raad een geheim woord letter voor letter.\n// Categorie: Games\n\nconst state = {\n  project: 'Woord raden',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een geheim woord letter voor letter.');\n  // Stap 1: Kies een woord en maak het geheim\n  // Stap 2: Verwerk een letter\n  // Stap 3: Stop als het woord compleet is\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik een lijst met woorden en random.choice() voor meer variatie.",
      "Toon de gebruikte letters apart."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "dobbelsteen-simulator",
    "title": "Dobbelsteen-simulator",
    "emoji": "🎲",
    "category": "Games",
    "level": "Beginner",
    "time": "25 min",
    "summary": "Gooi virtuele dobbelstenen en bekijk de verdeling.",
    "description": "Je simuleert duizenden worpen en telt hoe vaak elk getal voorkomt. Daarmee leer je random, dictionaries en tellen.",
    "learn": [
      "Math.random",
      "object",
      "for",
      "template strings"
    ],
    "steps": [
      {
        "title": "Gooi één dobbelsteen",
        "text": "Math.random(1, 6) geeft een geheel getal van 1 tot en met 6.",
        "code": "// Stap 1: Gooi één dobbelsteen\n// Dobbelsteen-simulator\n// Gooi virtuele dobbelstenen en bekijk de verdeling.\n// Categorie: Games"
      },
      {
        "title": "Simuleer duizend worpen",
        "text": "Gebruik een dictionary om per uitkomst te tellen hoe vaak die voorkomt.",
        "code": "// Stap 2: Simuleer duizend worpen\n// Dobbelsteen-simulator\n// Gooi virtuele dobbelstenen en bekijk de verdeling.\n// Categorie: Games\n\nconst state = {\n  project: 'Dobbelsteen-simulator',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Gooi virtuele dobbelstenen en bekijk de verdeling.');\n  // Stap 1: Gooi één dobbelsteen\n  // Stap 2: Simuleer duizend worpen\n  // Stap 3: Toon de verdeling\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon de verdeling",
        "text": "Print per getal een eenvoudige balk. Zo zie je meteen of de verdeling ongeveer gelijk is.",
        "code": "// Stap 3: Toon de verdeling\n// Dobbelsteen-simulator\n// Gooi virtuele dobbelstenen en bekijk de verdeling.\n// Categorie: Games\n\nconst state = {\n  project: 'Dobbelsteen-simulator',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Gooi virtuele dobbelstenen en bekijk de verdeling.');\n  // Stap 1: Gooi één dobbelsteen\n  // Stap 2: Simuleer duizend worpen\n  // Stap 3: Toon de verdeling\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gooi eerst 10 keer en daarna 10000 keer; vergelijk de verdeling.",
      "Voeg meerdere dobbelstenen toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "hoger-lager",
    "title": "Hoger of lager",
    "emoji": "🔼",
    "category": "Games",
    "level": "Beginner",
    "time": "30 min",
    "summary": "Raad of de volgende kaart hoger of lager is.",
    "description": "Een kaartspel met een oneindige score. Je leert random, vergelijken en een while-loop met een teller.",
    "learn": [
      "random",
      "lussen",
      "if / else",
      "score"
    ],
    "steps": [
      {
        "title": "Trek een kaart",
        "text": "Simuleer een kaart met een getal van 1 tot en met 13.",
        "code": "// Stap 1: Trek een kaart\n// Hoger of lager\n// Raad of de volgende kaart hoger of lager is.\n// Categorie: Games"
      },
      {
        "title": "Vraag hoger of lager",
        "text": "Lees de keuze en trek daarna de volgende kaart.",
        "code": "// Stap 2: Vraag hoger of lager\n// Hoger of lager\n// Raad of de volgende kaart hoger of lager is.\n// Categorie: Games\n\nconst state = {\n  project: 'Hoger of lager',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad of de volgende kaart hoger of lager is.');\n  // Stap 1: Trek een kaart\n  // Stap 2: Vraag hoger of lager\n  // Stap 3: Houd de score bij\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Houd de score bij",
        "text": "Vergelijk de kaarten en ga door zolang de speler goed raadt.",
        "code": "// Stap 3: Houd de score bij\n// Hoger of lager\n// Raad of de volgende kaart hoger of lager is.\n// Categorie: Games\n\nconst state = {\n  project: 'Hoger of lager',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad of de volgende kaart hoger of lager is.');\n  // Stap 1: Trek een kaart\n  // Stap 2: Vraag hoger of lager\n  // Stap 3: Houd de score bij\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Behandel gelijke kaarten als een nieuwe ronde.",
      "Voeg een maximumaantal rondes toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "snake-ai",
    "title": "Snake met een computertegenstander",
    "emoji": "🐍",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Laat een simpele AI Snake spelen.",
    "description": "Je bouwt eerst een tekstversie van Snake en daarna een eenvoudige strategie die naar het voedsel toe beweegt. Zo combineer je spelregels met algoritmisch denken.",
    "learn": [
      "grid",
      "BFS",
      "collections.deque",
      "algoritme"
    ],
    "steps": [
      {
        "title": "Bouw een tekstgrid",
        "text": "Een lijst met lijsten is een simpel bord. Zet de slang en het voedsel erin.",
        "code": "// Stap 1: Bouw een tekstgrid\n// Snake met een computertegenstander\n// Laat een simpele AI Snake spelen.\n// Categorie: Games"
      },
      {
        "title": "Beweeg de slang",
        "text": "Voeg een nieuwe kop toe en verwijder de staart. Zo groeit de slang alleen als hij eet.",
        "code": "// Stap 2: Beweeg de slang\n// Snake met een computertegenstander\n// Laat een simpele AI Snake spelen.\n// Categorie: Games\n\nconst state = {\n  project: 'Snake met een computertegenstander',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een simpele AI Snake spelen.');\n  // Stap 1: Bouw een tekstgrid\n  // Stap 2: Beweeg de slang\n  // Stap 3: Kies een eenvoudige AI-richting\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Kies een eenvoudige AI-richting",
        "text": "Bereken het verschil tussen de kop en het voedsel. De AI kiest eerst de horizontale richting en daarna de verticale.",
        "code": "// Stap 3: Kies een eenvoudige AI-richting\n// Snake met een computertegenstander\n// Laat een simpele AI Snake spelen.\n// Categorie: Games\n\nconst state = {\n  project: 'Snake met een computertegenstander',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een simpele AI Snake spelen.');\n  // Stap 1: Bouw een tekstgrid\n  // Stap 2: Beweeg de slang\n  // Stap 3: Kies een eenvoudige AI-richting\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Voorkom dat de slang tegen de muur of zichzelf botsen.",
      "Gebruik daarna BFS voor een slimmere route."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "asteroids-spel",
    "title": "Asteroïden",
    "emoji": "☄️",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "2 uur",
    "summary": "Beweeg een schip tussen vallende rotsen.",
    "description": "Met Canvas maak je een klein arcadespel. Je leert game loops, toetsenbordinvoer, botsingen en het tekenen van vormen.",
    "learn": [
      "Canvas",
      "game loop",
      "collision",
      "klassen"
    ],
    "steps": [
      {
        "title": "Start een canvas",
        "text": "Canvas tekent alles in een loop. De klok houdt de snelheid stabiel.",
        "code": "// Stap 1: Start een canvas\n// Asteroïden\n// Beweeg een schip tussen vallende rotsen.\n// Categorie: Games"
      },
      {
        "title": "Teken en bestuur het schip",
        "text": "Houd de positie bij en pas die aan op basis van ingedrukte toetsen.",
        "code": "// Stap 2: Teken en bestuur het schip\n// Asteroïden\n// Beweeg een schip tussen vallende rotsen.\n// Categorie: Games\n\nconst state = {\n  project: 'Asteroïden',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beweeg een schip tussen vallende rotsen.');\n  // Stap 1: Start een canvas\n  // Stap 2: Teken en bestuur het schip\n  // Stap 3: Laat rotsen vallen en test botsingen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat rotsen vallen en test botsingen",
        "text": "Beweeg de rotsen naar beneden en vergelijk de afstand met het schip.",
        "code": "// Stap 3: Laat rotsen vallen en test botsingen\n// Asteroïden\n// Beweeg een schip tussen vallende rotsen.\n// Categorie: Games\n\nconst state = {\n  project: 'Asteroïden',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beweeg een schip tussen vallende rotsen.');\n  // Stap 1: Start een canvas\n  // Stap 2: Teken en bestuur het schip\n  // Stap 3: Laat rotsen vallen en test botsingen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Begin met één rots en voeg er daarna meer toe.",
      "Gebruik een lijst met dictionaries voor alle rotsen."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "breakout",
    "title": "Breakout",
    "emoji": "🧱",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Kaats een bal en breek alle blokken.",
    "description": "Je bouwt de klassieke muur van blokken. Je leert een bal laten stuiteren, een paddle besturen en blokken verwijderen bij een botsing.",
    "learn": [
      "Canvas",
      "collision",
      "lijsten",
      "game loop"
    ],
    "steps": [
      {
        "title": "Teken de bal en paddle",
        "text": "Begin met een bal en een paddle onderaan het scherm.",
        "code": "// Stap 1: Teken de bal en paddle\n// Breakout\n// Kaats een bal en breek alle blokken.\n// Categorie: Games"
      },
      {
        "title": "Beweeg en laat de bal stuiteren",
        "text": "De bal kaatst tegen de randen en tegen de paddle.",
        "code": "// Stap 2: Beweeg en laat de bal stuiteren\n// Breakout\n// Kaats een bal en breek alle blokken.\n// Categorie: Games\n\nconst state = {\n  project: 'Breakout',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Kaats een bal en breek alle blokken.');\n  // Stap 1: Teken de bal en paddle\n  // Stap 2: Beweeg en laat de bal stuiteren\n  // Stap 3: Maak blokken die verdwijnen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak blokken die verdwijnen",
        "text": "Bewaar de blokken in een lijst en verwijder een blok bij een botsing.",
        "code": "// Stap 3: Maak blokken die verdwijnen\n// Breakout\n// Kaats een bal en breek alle blokken.\n// Categorie: Games\n\nconst state = {\n  project: 'Breakout',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Kaats een bal en breek alle blokken.');\n  // Stap 1: Teken de bal en paddle\n  // Stap 2: Beweeg en laat de bal stuiteren\n  // Stap 3: Maak blokken die verdwijnen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Houd de bal onder de paddle als hij valt; voeg een levenenteller toe.",
      "Laat de bal sneller worden na elke botsing."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "flappy-bird",
    "title": "Flappy Bird",
    "emoji": "🐤",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Laat een vogel door buizen vliegen.",
    "description": "Een klein spel met zwaartekracht en buizen. Je leert physics, score en een eenvoudige game loop.",
    "learn": [
      "Canvas",
      "zwaartekracht",
      "collision",
      "score"
    ],
    "steps": [
      {
        "title": "Laat de vogel vallen",
        "text": "Zwaartekracht verhoogt de valsnelheid. Een sprong zet de snelheid omlaag.",
        "code": "// Stap 1: Laat de vogel vallen\n// Flappy Bird\n// Laat een vogel door buizen vliegen.\n// Categorie: Games"
      },
      {
        "title": "Spring met de spatiebalk",
        "text": "Bij een toetsaanslag krijgt de vogel een negatieve snelheid.",
        "code": "// Stap 2: Spring met de spatiebalk\n// Flappy Bird\n// Laat een vogel door buizen vliegen.\n// Categorie: Games\n\nconst state = {\n  project: 'Flappy Bird',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een vogel door buizen vliegen.');\n  // Stap 1: Laat de vogel vallen\n  // Stap 2: Spring met de spatiebalk\n  // Stap 3: Voeg buizen en een score toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voeg buizen en een score toe",
        "text": "Beweeg buizen naar links en tel een punt als de vogel er langs komt.",
        "code": "// Stap 3: Voeg buizen en een score toe\n// Flappy Bird\n// Laat een vogel door buizen vliegen.\n// Categorie: Games\n\nconst state = {\n  project: 'Flappy Bird',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een vogel door buizen vliegen.');\n  // Stap 1: Laat de vogel vallen\n  // Stap 2: Spring met de spatiebalk\n  // Stap 3: Voeg buizen en een score toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Begin zonder buizen en test eerst alleen de sprong.",
      "Gebruik een lijst met dictionaries voor buisposities."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "tetris",
    "title": "Tetris",
    "emoji": "🧩",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Laat blokken vallen en maak volledige rijen.",
    "description": "Tetris vraagt een grid, vallende stukken en rij-detectie. Je leert een 2D-rooster en het roteren van vormen.",
    "learn": [
      "grid",
      "2D-lijsten",
      "collision",
      "rotatie"
    ],
    "steps": [
      {
        "title": "Maak een leeg bord",
        "text": "Een lijst met rijen vormt het bord. 0 betekent leeg.",
        "code": "// Stap 1: Maak een leeg bord\n// Tetris\n// Laat blokken vallen en maak volledige rijen.\n// Categorie: Games"
      },
      {
        "title": "Plaats een vallend blok",
        "text": "Een T-vorm bestaat uit vier coördinaten. Teken ze in het bord.",
        "code": "// Stap 2: Plaats een vallend blok\n// Tetris\n// Laat blokken vallen en maak volledige rijen.\n// Categorie: Games\n\nconst state = {\n  project: 'Tetris',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat blokken vallen en maak volledige rijen.');\n  // Stap 1: Maak een leeg bord\n  // Stap 2: Plaats een vallend blok\n  // Stap 3: Laat het blok zakken en wis rijen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat het blok zakken en wis rijen",
        "text": "Verschuif het blok omlaag tot het ergens op stuit. Daarna verwijder je volledige rijen.",
        "code": "// Stap 3: Laat het blok zakken en wis rijen\n// Tetris\n// Laat blokken vallen en maak volledige rijen.\n// Categorie: Games\n\nconst state = {\n  project: 'Tetris',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat blokken vallen en maak volledige rijen.');\n  // Stap 1: Maak een leeg bord\n  // Stap 2: Plaats een vallend blok\n  // Stap 3: Laat het blok zakken en wis rijen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Begin met één soort blok voordat je rotaties toevoegt.",
      "Test rij-detectie met een handmatig gevuld bord."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "minesweeper",
    "title": "Mijnenveger",
    "emoji": "💣",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Ontdek veilige vakjes zonder op een mijn te klikken.",
    "description": "Je bouwt een tekstversie van mijnenveger. Je leert een grid vullen, buren tellen en invoer verwerken.",
    "learn": [
      "grid",
      "random",
      "buren",
      "sets"
    ],
    "steps": [
      {
        "title": "Plaats mijnen",
        "text": "Kies willekeurige posities en bewaar ze in een set.",
        "code": "// Stap 1: Plaats mijnen\n// Mijnenveger\n// Ontdek veilige vakjes zonder op een mijn te klikken.\n// Categorie: Games"
      },
      {
        "title": "Tel de mijnen rond een vakje",
        "text": "Loop over de acht buren en tel hoeveel mijnen er staan.",
        "code": "// Stap 2: Tel de mijnen rond een vakje\n// Mijnenveger\n// Ontdek veilige vakjes zonder op een mijn te klikken.\n// Categorie: Games\n\nconst state = {\n  project: 'Mijnenveger',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek veilige vakjes zonder op een mijn te klikken.');\n  // Stap 1: Plaats mijnen\n  // Stap 2: Tel de mijnen rond een vakje\n  // Stap 3: Voer het spel uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voer het spel uit",
        "text": "Vraag om een vakje en stop bij een mijn. Houd gevonden veilige vakjes bij.",
        "code": "// Stap 3: Voer het spel uit\n// Mijnenveger\n// Ontdek veilige vakjes zonder op een mijn te klikken.\n// Categorie: Games\n\nconst state = {\n  project: 'Mijnenveger',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek veilige vakjes zonder op een mijn te klikken.');\n  // Stap 1: Plaats mijnen\n  // Stap 2: Tel de mijnen rond een vakje\n  // Stap 3: Voer het spel uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Teken het bord met vraagtekens en laat gevonden getallen zien.",
      "Voeg een vlaggenfunctie toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "simon-says",
    "title": "Simon Says",
    "emoji": "🔴",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Onthoud en herhaal een steeds langere reeks.",
    "description": "Het spel voegt elke ronde een kleur toe. De speler moet de hele reeks herhalen. Je leert lijsten, random.choice en invoer valideren.",
    "learn": [
      "arrays",
      "random.choice",
      "lussen",
      "validatie"
    ],
    "steps": [
      {
        "title": "Maak een beginkleur",
        "text": "Kies willekeurig uit vier kleuren en toon de reeks.",
        "code": "// Stap 1: Maak een beginkleur\n// Simon Says\n// Onthoud en herhaal een steeds langere reeks.\n// Categorie: Games"
      },
      {
        "title": "Laat de speler herhalen",
        "text": "Vraag de speler om de kleuren in de juiste volgorde te typen.",
        "code": "// Stap 2: Laat de speler herhalen\n// Simon Says\n// Onthoud en herhaal een steeds langere reeks.\n// Categorie: Games\n\nconst state = {\n  project: 'Simon Says',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Onthoud en herhaal een steeds langere reeks.');\n  // Stap 1: Maak een beginkleur\n  // Stap 2: Laat de speler herhalen\n  // Stap 3: Maak de reeks langer\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak de reeks langer",
        "text": "Bij een goed antwoord voeg je een kleur toe en ga je door.",
        "code": "// Stap 3: Maak de reeks langer\n// Simon Says\n// Onthoud en herhaal een steeds langere reeks.\n// Categorie: Games\n\nconst state = {\n  project: 'Simon Says',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Onthoud en herhaal een steeds langere reeks.');\n  // Stap 1: Maak een beginkleur\n  // Stap 2: Laat de speler herhalen\n  // Stap 3: Maak de reeks langer\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Toon de reeks met een korte pauze tussen de kleuren.",
      "Voeg een moeilijkheidsgraad toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "emoji-raden",
    "title": "Emoji raden",
    "emoji": "😀",
    "category": "Games",
    "level": "Beginner",
    "time": "30 min",
    "summary": "Raad welk woord bij een reeks emoji's hoort.",
    "description": "Een quizspel met emoji's als hints. Je leert dictionaries, random.choice en een score bijhouden.",
    "learn": [
      "object",
      "random.choice",
      "for",
      "score"
    ],
    "steps": [
      {
        "title": "Maak een quizvragenlijst",
        "text": "Koppel elke emoji-hint aan het juiste antwoord.",
        "code": "// Stap 1: Maak een quizvragenlijst\n// Emoji raden\n// Raad welk woord bij een reeks emoji\\'s hoort.\n// Categorie: Games"
      },
      {
        "title": "Stel één vraag",
        "text": "Kies een willekeurige vraag en vergelijk het antwoord.",
        "code": "// Stap 2: Stel één vraag\n// Emoji raden\n// Raad welk woord bij een reeks emoji\\'s hoort.\n// Categorie: Games\n\nconst state = {\n  project: 'Emoji raden',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad welk woord bij een reeks emoji\\'s hoort.');\n  // Stap 1: Maak een quizvragenlijst\n  // Stap 2: Stel één vraag\n  // Stap 3: Doorloop meerdere rondes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Doorloop meerdere rondes",
        "text": "Houd de score bij en stop na vijf vragen.",
        "code": "// Stap 3: Doorloop meerdere rondes\n// Emoji raden\n// Raad welk woord bij een reeks emoji\\'s hoort.\n// Categorie: Games\n\nconst state = {\n  project: 'Emoji raden',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad welk woord bij een reeks emoji\\'s hoort.');\n  // Stap 1: Maak een quizvragenlijst\n  // Stap 2: Stel één vraag\n  // Stap 3: Doorloop meerdere rondes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak de antwoorden niet hoofdlettergevoelig.",
      "Voeg zelf emoji-hints toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "woordketting",
    "title": "Woordketting",
    "emoji": "🔗",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "45 min",
    "summary": "Maak een ketting van woorden die op elkaar aansluiten.",
    "description": "De speler en de computer noemen om de beurt een woord dat begint met de laatste letter van het vorige woord. Je leert sets en stringbewerkingen.",
    "learn": [
      "strings",
      "set",
      "lussen",
      "validatie"
    ],
    "steps": [
      {
        "title": "Controleer de laatste letter",
        "text": "Met [-1] pak je de laatste letter van een woord.",
        "code": "// Stap 1: Controleer de laatste letter\n// Woordketting\n// Maak een ketting van woorden die op elkaar aansluiten.\n// Categorie: Games"
      },
      {
        "title": "Controleer of een woord geldig is",
        "text": "Het nieuwe woord moet met de juiste letter beginnen en nog niet gebruikt zijn.",
        "code": "// Stap 2: Controleer of een woord geldig is\n// Woordketting\n// Maak een ketting van woorden die op elkaar aansluiten.\n// Categorie: Games\n\nconst state = {\n  project: 'Woordketting',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een ketting van woorden die op elkaar aansluiten.');\n  // Stap 1: Controleer de laatste letter\n  // Stap 2: Controleer of een woord geldig is\n  // Stap 3: Laat de computer meedoen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat de computer meedoen",
        "text": "Kies een woord uit een lijst dat met de juiste letter begint.",
        "code": "// Stap 3: Laat de computer meedoen\n// Woordketting\n// Maak een ketting van woorden die op elkaar aansluiten.\n// Categorie: Games\n\nconst state = {\n  project: 'Woordketting',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een ketting van woorden die op elkaar aansluiten.');\n  // Stap 1: Controleer de laatste letter\n  // Stap 2: Controleer of een woord geldig is\n  // Stap 3: Laat de computer meedoen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik een grotere woordenlijst uit een tekstbestand.",
      "Voeg een timer per beurt toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "eenentwintigen",
    "title": "Eenentwintigen",
    "emoji": "🃏",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "50 min",
    "summary": "Probeer 21 tegen de computer te winnen.",
    "description": "Je simuleert kaarten en een dealer. Je leert lijsten, functies en de spelregels van blackjack vereenvoudigen.",
    "learn": [
      "arrays",
      "random.choice",
      "functies",
      "lussen"
    ],
    "steps": [
      {
        "title": "Trek een kaart",
        "text": "Gebruik een lijst met kaartwaarden en trek willekeurig.",
        "code": "// Stap 1: Trek een kaart\n// Eenentwintigen\n// Probeer 21 tegen de computer te winnen.\n// Categorie: Games"
      },
      {
        "title": "Bereken de score",
        "text": "Tel de kaarten op en verlaag een aas van 11 naar 1 als de score boven 21 komt.",
        "code": "// Stap 2: Bereken de score\n// Eenentwintigen\n// Probeer 21 tegen de computer te winnen.\n// Categorie: Games\n\nconst state = {\n  project: 'Eenentwintigen',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Probeer 21 tegen de computer te winnen.');\n  // Stap 1: Trek een kaart\n  // Stap 2: Bereken de score\n  // Stap 3: Voer een ronde uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voer een ronde uit",
        "text": "De speler mag kaarten blijven trekken. Daarna is de dealer aan de beurt.",
        "code": "// Stap 3: Voer een ronde uit\n// Eenentwintigen\n// Probeer 21 tegen de computer te winnen.\n// Categorie: Games\n\nconst state = {\n  project: 'Eenentwintigen',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Probeer 21 tegen de computer te winnen.');\n  // Stap 1: Trek een kaart\n  // Stap 2: Bereken de score\n  // Stap 3: Voer een ronde uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik een volledig kaartspel met kleuren.",
      "Voeg inzetten en meerdere rondes toe."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "bingo",
    "title": "Bingo",
    "emoji": "🎟️",
    "category": "Games",
    "level": "Beginner",
    "time": "35 min",
    "summary": "Trek nummers en controleer je kaart.",
    "description": "Je genereert een bingokaart en trekt willekeurige nummers. Je leert sets, random.sample en controleren of een rij vol is.",
    "learn": [
      "set",
      "random.sample",
      "for",
      "voorwaarden"
    ],
    "steps": [
      {
        "title": "Maak een bingokaart",
        "text": "Kies 25 unieke nummers voor een 5x5-kaart.",
        "code": "// Stap 1: Maak een bingokaart\n// Bingo\n// Trek nummers en controleer je kaart.\n// Categorie: Games"
      },
      {
        "title": "Trek een nummer",
        "text": "Houd getrokken nummers bij in een set.",
        "code": "// Stap 2: Trek een nummer\n// Bingo\n// Trek nummers en controleer je kaart.\n// Categorie: Games\n\nconst state = {\n  project: 'Bingo',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Trek nummers en controleer je kaart.');\n  // Stap 1: Maak een bingokaart\n  // Stap 2: Trek een nummer\n  // Stap 3: Controleer of je bingo hebt\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Controleer of je bingo hebt",
        "text": "Kijk of een hele rij van de kaart in de getrokken set zit.",
        "code": "// Stap 3: Controleer of je bingo hebt\n// Bingo\n// Trek nummers en controleer je kaart.\n// Categorie: Games\n\nconst state = {\n  project: 'Bingo',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Trek nummers en controleer je kaart.');\n  // Stap 1: Maak een bingokaart\n  // Stap 2: Trek een nummer\n  // Stap 3: Controleer of je bingo hebt\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Probeer met meerdere kaarten.",
      "Controleer ook kolommen en diagonalen."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "doolhof",
    "title": "Doolhof oplossen",
    "emoji": "🧭",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Zoek de uitgang in een doolhof.",
    "description": "Je leert een doolhof als grid voorstellen en zoeken met een stack. Dit is een klassiek algoritme dat je ook buiten games gebruikt.",
    "learn": [
      "grid",
      "DFS",
      "stack",
      "algoritme"
    ],
    "steps": [
      {
        "title": "Maak een doolhof",
        "text": "Een # is een muur en een punt is een vrije plek.",
        "code": "// Stap 1: Maak een doolhof\n// Doolhof oplossen\n// Zoek de uitgang in een doolhof.\n// Categorie: Games"
      },
      {
        "title": "Zoek de buurvakjes",
        "text": "Vanuit een positie kun je naar boven, onder, links en rechts.",
        "code": "// Stap 2: Zoek de buurvakjes\n// Doolhof oplossen\n// Zoek de uitgang in een doolhof.\n// Categorie: Games\n\nconst state = {\n  project: 'Doolhof oplossen',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zoek de uitgang in een doolhof.');\n  // Stap 1: Maak een doolhof\n  // Stap 2: Zoek de buurvakjes\n  // Stap 3: Zoek met een stack\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Zoek met een stack",
        "text": "Depth-first search probeert steeds een nieuwe buur. Houd bezochte vakjes bij.",
        "code": "// Stap 3: Zoek met een stack\n// Doolhof oplossen\n// Zoek de uitgang in een doolhof.\n// Categorie: Games\n\nconst state = {\n  project: 'Doolhof oplossen',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zoek de uitgang in een doolhof.');\n  // Stap 1: Maak een doolhof\n  // Stap 2: Zoek de buurvakjes\n  // Stap 3: Zoek met een stack\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Print het pad in het doolhof.",
      "Probeer daarna BFS voor de kortste route."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "platformer",
    "title": "Platformspel",
    "emoji": "🏃",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Spring over platforms naar de finish.",
    "description": "Een zijwaarts platformspel met zwaartekracht en platforms. Je leert collision detection en een camera volgen.",
    "learn": [
      "Canvas",
      "zwaartekracht",
      "collision",
      "camera"
    ],
    "steps": [
      {
        "title": "Beweeg de speler",
        "text": "Met pijltjes verander je de horizontale snelheid.",
        "code": "// Stap 1: Beweeg de speler\n// Platformspel\n// Spring over platforms naar de finish.\n// Categorie: Games"
      },
      {
        "title": "Voeg zwaartekracht toe",
        "text": "De speler valt omlaag tot hij op een platform staat.",
        "code": "// Stap 2: Voeg zwaartekracht toe\n// Platformspel\n// Spring over platforms naar de finish.\n// Categorie: Games\n\nconst state = {\n  project: 'Platformspel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Spring over platforms naar de finish.');\n  // Stap 1: Beweeg de speler\n  // Stap 2: Voeg zwaartekracht toe\n  // Stap 3: Laat de speler springen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat de speler springen",
        "text": "Een sprong mag alleen als de speler op de grond staat.",
        "code": "// Stap 3: Laat de speler springen\n// Platformspel\n// Spring over platforms naar de finish.\n// Categorie: Games\n\nconst state = {\n  project: 'Platformspel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Spring over platforms naar de finish.');\n  // Stap 1: Beweeg de speler\n  // Stap 2: Voeg zwaartekracht toe\n  // Stap 3: Laat de speler springen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak een level als lijst met rechthoeken.",
      "Laat de camera meebewegen als de speler naar rechts loopt."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "quizduel",
    "title": "Quizduel",
    "emoji": "⚔️",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "50 min",
    "summary": "Neem het op tegen de computer in een quiz.",
    "description": "Je maakt een quiz met punten voor jou en de computer. Je leert dictionaries, random en een beurtensysteem.",
    "learn": [
      "object",
      "random",
      "lussen",
      "score"
    ],
    "steps": [
      {
        "title": "Maak vragen met antwoorden",
        "text": "Bewaar de vraag, opties en het juiste antwoord in een dictionary.",
        "code": "// Stap 1: Maak vragen met antwoorden\n// Quizduel\n// Neem het op tegen de computer in een quiz.\n// Categorie: Games"
      },
      {
        "title": "Stel een vraag aan de speler",
        "text": "Toon de vraag en vergelijk het antwoord.",
        "code": "// Stap 2: Stel een vraag aan de speler\n// Quizduel\n// Neem het op tegen de computer in een quiz.\n// Categorie: Games\n\nconst state = {\n  project: 'Quizduel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Neem het op tegen de computer in een quiz.');\n  // Stap 1: Maak vragen met antwoorden\n  // Stap 2: Stel een vraag aan de speler\n  // Stap 3: Doorloop meerdere rondes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Doorloop meerdere rondes",
        "text": "Houd de scores bij en stop na vijf vragen.",
        "code": "// Stap 3: Doorloop meerdere rondes\n// Quizduel\n// Neem het op tegen de computer in een quiz.\n// Categorie: Games\n\nconst state = {\n  project: 'Quizduel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Neem het op tegen de computer in een quiz.');\n  // Stap 1: Maak vragen met antwoorden\n  // Stap 2: Stel een vraag aan de speler\n  // Stap 3: Doorloop meerdere rondes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Voeg meerkeuzevragen met vier opties toe.",
      "Maak de antwoorden minder streng met synonyms."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "life-simulator",
    "title": "Game of Life",
    "emoji": "🧬",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Simuleer cellen die leven, sterven en geboren worden.",
    "description": "Conway's Game of Life is een grid met simpele regels die verrassend complexe patronen maakt. Je leert 2D-lijsten en buren tellen.",
    "learn": [
      "2D-lijsten",
      "buren",
      "simulatie",
      "print"
    ],
    "steps": [
      {
        "title": "Maak een startgrid",
        "text": "Een paar levende cellen is genoeg om te beginnen.",
        "code": "// Stap 1: Maak een startgrid\n// Game of Life\n// Simuleer cellen die leven, sterven en geboren worden.\n// Categorie: Games"
      },
      {
        "title": "Tel de levende buren",
        "text": "Elke cel kijkt naar de acht omliggende cellen.",
        "code": "// Stap 2: Tel de levende buren\n// Game of Life\n// Simuleer cellen die leven, sterven en geboren worden.\n// Categorie: Games\n\nconst state = {\n  project: 'Game of Life',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer cellen die leven, sterven en geboren worden.');\n  // Stap 1: Maak een startgrid\n  // Stap 2: Tel de levende buren\n  // Stap 3: Bereken de volgende generatie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bereken de volgende generatie",
        "text": "Pas de drie regels toe en print het nieuwe grid.",
        "code": "// Stap 3: Bereken de volgende generatie\n// Game of Life\n// Simuleer cellen die leven, sterven en geboren worden.\n// Categorie: Games\n\nconst state = {\n  project: 'Game of Life',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer cellen die leven, sterven en geboren worden.');\n  // Stap 1: Maak een startgrid\n  // Stap 2: Tel de levende buren\n  // Stap 3: Bereken de volgende generatie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Begin met een blok, een knipperlicht en een glider.",
      "Maak een oneindig grid met wrap-around randen."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "slimme-boter-kaas-eieren",
    "title": "Slimme boter-kaas-eieren",
    "emoji": "❌",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Laat de computer nooit verliezen.",
    "description": "Je breidt boter-kaas-eieren uit met een tegenstander die wint of blokkeert. Je leert een grid evalueren en een eenvoudige minimax-strategie.",
    "learn": [
      "2D-lijsten",
      "minimax",
      "recursie",
      "algoritme"
    ],
    "steps": [
      {
        "title": "Maak het bord en de wincheck",
        "text": "Een 3x3-grid en een functie die kijkt of iemand drie op een rij heeft.",
        "code": "// Stap 1: Maak het bord en de wincheck\n// Slimme boter-kaas-eieren\n// Laat de computer nooit verliezen.\n// Categorie: Games"
      },
      {
        "title": "Zoek een winnende zet",
        "text": "Probeer elke lege plek en kijk of de computer daarmee wint.",
        "code": "// Stap 2: Zoek een winnende zet\n// Slimme boter-kaas-eieren\n// Laat de computer nooit verliezen.\n// Categorie: Games\n\nconst state = {\n  project: 'Slimme boter-kaas-eieren',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat de computer nooit verliezen.');\n  // Stap 1: Maak het bord en de wincheck\n  // Stap 2: Zoek een winnende zet\n  // Stap 3: Blokkeer de tegenstander\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Blokkeer de tegenstander",
        "text": "Als de computer niet kan winnen, kijk dan of de speler dreigt te winnen.",
        "code": "// Stap 3: Blokkeer de tegenstander\n// Slimme boter-kaas-eieren\n// Laat de computer nooit verliezen.\n// Categorie: Games\n\nconst state = {\n  project: 'Slimme boter-kaas-eieren',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat de computer nooit verliezen.');\n  // Stap 1: Maak het bord en de wincheck\n  // Stap 2: Zoek een winnende zet\n  // Stap 3: Blokkeer de tegenstander\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de blokkering met een bijna-vol bord.",
      "Breid later uit naar echte minimax."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "priemgetallen",
    "title": "Priemgetallen zoeken",
    "emoji": "🔢",
    "category": "Wetenschap",
    "level": "Beginner",
    "time": "Beginner",
    "summary": "Vind alle priemgetallen tot een grens.",
    "description": "Je schrijft een efficiënte zeef van Eratosthenes. Je leert lijsten, bereik en wiskundig redeneren.",
    "learn": [
      "arrays",
      "for",
      "wiskunde",
      "algoritme"
    ],
    "steps": [
      {
        "title": "Maak een lijst met kandidaten",
        "text": "Begin met alle getallen van 2 tot en met de grens.",
        "code": "// Stap 1: Maak een lijst met kandidaten\n// Priemgetallen zoeken\n// Vind alle priemgetallen tot een grens.\n// Categorie: Wetenschap"
      },
      {
        "title": "Streep veelvouden weg",
        "text": "Voor elk priemgetal streep je alle veelvouden weg.",
        "code": "// Stap 2: Streep veelvouden weg\n// Priemgetallen zoeken\n// Vind alle priemgetallen tot een grens.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Priemgetallen zoeken',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vind alle priemgetallen tot een grens.');\n  // Stap 1: Maak een lijst met kandidaten\n  // Stap 2: Streep veelvouden weg\n  // Stap 3: Tel en print de priemgetallen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Tel en print de priemgetallen",
        "text": "Toon hoeveel priemgetallen je hebt gevonden.",
        "code": "// Stap 3: Tel en print de priemgetallen\n// Priemgetallen zoeken\n// Vind alle priemgetallen tot een grens.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Priemgetallen zoeken',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vind alle priemgetallen tot een grens.');\n  // Stap 1: Maak een lijst met kandidaten\n  // Stap 2: Streep veelvouden weg\n  // Stap 3: Tel en print de priemgetallen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Vergelijk de zeef met een simpele deler-test.",
      "Probeer de grens 100000 en meet de tijd."
    ],
    "next": [
      "fibonacci",
      "mandelbrot"
    ],
    "custom": false
  },
  {
    "id": "fibonacci",
    "title": "Fibonacci en de gulden snede",
    "emoji": "🌀",
    "category": "Wetenschap",
    "level": "Beginner",
    "time": "30 min",
    "summary": "Genereer de Fibonacci-reeks en onderzoek de verhouding.",
    "description": "Je berekent de reeks met een loop en bekijkt hoe de verhouding naar de gulden snede groeit.",
    "learn": [
      "lussen",
      "arrays",
      "float",
      "wiskunde"
    ],
    "steps": [
      {
        "title": "Genereer de reeks",
        "text": "Elk getal is de som van de twee vorige.",
        "code": "// Stap 1: Genereer de reeks\n// Fibonacci en de gulden snede\n// Genereer de Fibonacci-reeks en onderzoek de verhouding.\n// Categorie: Wetenschap"
      },
      {
        "title": "Bereken de verhouding",
        "text": "Deel elk getal door het vorige en print het resultaat.",
        "code": "// Stap 2: Bereken de verhouding\n// Fibonacci en de gulden snede\n// Genereer de Fibonacci-reeks en onderzoek de verhouding.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Fibonacci en de gulden snede',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer de Fibonacci-reeks en onderzoek de verhouding.');\n  // Stap 1: Genereer de reeks\n  // Stap 2: Bereken de verhouding\n  // Stap 3: Vergelijk met de gulden snede\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Vergelijk met de gulden snede",
        "text": "De verhouding nadert 1,6180339887.",
        "code": "// Stap 3: Vergelijk met de gulden snede\n// Fibonacci en de gulden snede\n// Genereer de Fibonacci-reeks en onderzoek de verhouding.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Fibonacci en de gulden snede',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer de Fibonacci-reeks en onderzoek de verhouding.');\n  // Stap 1: Genereer de reeks\n  // Stap 2: Bereken de verhouding\n  // Stap 3: Vergelijk met de gulden snede\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Probeer ook een recursieve versie en vergelijk de snelheid.",
      "Maak een grafiek van de verhouding."
    ],
    "next": [
      "priemgetallen",
      "mandelbrot"
    ],
    "custom": false
  },
  {
    "id": "mandelbrot",
    "title": "Mandelbrot-verkenner",
    "emoji": "🌈",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Teken een fractal met tekst of pixels.",
    "description": "Je berekent voor elk punt of het binnen de Mandelbrot-set valt. Je leert complexe getallen, loops en visualisatie.",
    "learn": [
      "complex",
      "for",
      "fractal",
      "visualisatie"
    ],
    "steps": [
      {
        "title": "Bereken één punt",
        "text": "Herhaal de formule z = z*z + c en kijk of z ontsnapt.",
        "code": "// Stap 1: Bereken één punt\n// Mandelbrot-verkenner\n// Teken een fractal met tekst of pixels.\n// Categorie: Wetenschap"
      },
      {
        "title": "Teken een tekstfractal",
        "text": "Loop over een rooster en print een teken voor elk punt.",
        "code": "// Stap 2: Teken een tekstfractal\n// Mandelbrot-verkenner\n// Teken een fractal met tekst of pixels.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Mandelbrot-verkenner',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken een fractal met tekst of pixels.');\n  // Stap 1: Bereken één punt\n  // Stap 2: Teken een tekstfractal\n  // Stap 3: Maak het fijner\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak het fijner",
        "text": "Vergroot het aantal iteraties en het bereik voor meer detail.",
        "code": "// Stap 3: Maak het fijner\n// Mandelbrot-verkenner\n// Teken een fractal met tekst of pixels.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Mandelbrot-verkenner',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken een fractal met tekst of pixels.');\n  // Stap 1: Bereken één punt\n  // Stap 2: Teken een tekstfractal\n  // Stap 3: Maak het fijner\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik matplotlib voor een kleurenversie.",
      "Zoom in op een interessant randgebied."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "planeten-simulatie",
    "title": "Planeten-simulatie",
    "emoji": "🪐",
    "category": "Wetenschap",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Laat planeten rond een ster bewegen.",
    "description": "Je simuleert zwaartekracht met eenvoudige natuurkunde. Je leert vectoren, klassen en numerieke integratie.",
    "learn": [
      "klassen",
      "wiskunde",
      "simulatie",
      "vectoren"
    ],
    "steps": [
      {
        "title": "Maak een planeet",
        "text": "Een planeet heeft een positie, snelheid en massa.",
        "code": "// Stap 1: Maak een planeet\n// Planeten-simulatie\n// Laat planeten rond een ster bewegen.\n// Categorie: Wetenschap"
      },
      {
        "title": "Bereken de zwaartekracht",
        "text": "De kracht wijst naar de ster en wordt sterker als de afstand kleiner is.",
        "code": "// Stap 2: Bereken de zwaartekracht\n// Planeten-simulatie\n// Laat planeten rond een ster bewegen.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Planeten-simulatie',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat planeten rond een ster bewegen.');\n  // Stap 1: Maak een planeet\n  // Stap 2: Bereken de zwaartekracht\n  // Stap 3: Laat de planeet bewegen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat de planeet bewegen",
        "text": "Werk de positie bij en print de baan als tekst.",
        "code": "// Stap 3: Laat de planeet bewegen\n// Planeten-simulatie\n// Laat planeten rond een ster bewegen.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Planeten-simulatie',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat planeten rond een ster bewegen.');\n  // Stap 1: Maak een planeet\n  // Stap 2: Bereken de zwaartekracht\n  // Stap 3: Laat de planeet bewegen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Teken de baan met matplotlib.",
      "Voeg meerdere planeten met verschillende massa's toe."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "dna-analyse",
    "title": "DNA-analyse",
    "emoji": "🧬",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "50 min",
    "summary": "Tel basen en zoek patronen in een DNA-string.",
    "description": "Je analyseert een DNA-sequentie met tekstfuncties. Je leert strings, dictionaries en zoeken naar patronen.",
    "learn": [
      "strings",
      "object",
      "count",
      "bio-informatica"
    ],
    "steps": [
      {
        "title": "Tel de basen",
        "text": "Met count() tel je hoe vaak A, C, G en T voorkomen.",
        "code": "// Stap 1: Tel de basen\n// DNA-analyse\n// Tel basen en zoek patronen in een DNA-string.\n// Categorie: Wetenschap"
      },
      {
        "title": "Zoek een patroon",
        "text": "Met find() vind je de eerste positie van een stukje DNA.",
        "code": "// Stap 2: Zoek een patroon\n// DNA-analyse\n// Tel basen en zoek patronen in een DNA-string.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'DNA-analyse',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel basen en zoek patronen in een DNA-string.');\n  // Stap 1: Tel de basen\n  // Stap 2: Zoek een patroon\n  // Stap 3: Bereken de GC-inhoud\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bereken de GC-inhoud",
        "text": "Het percentage G en C zegt iets over de stabiliteit van DNA.",
        "code": "// Stap 3: Bereken de GC-inhoud\n// DNA-analyse\n// Tel basen en zoek patronen in een DNA-string.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'DNA-analyse',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel basen en zoek patronen in een DNA-string.');\n  // Stap 1: Tel de basen\n  // Stap 2: Zoek een patroon\n  // Stap 3: Bereken de GC-inhoud\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Lees een FASTA-bestand in.",
      "Zoek naar open reading frames met start- en stopcodons."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "temperatuurgrafiek",
    "title": "Temperatuurgrafiek",
    "emoji": "🌡️",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "45 min",
    "summary": "Lees temperatuurmetingen in en maak een grafiek.",
    "description": "Je leert data inlezen uit een lijst en visualiseren met Canvas-grafieken. Daarna bereken je gemiddelde en extremen.",
    "learn": [
      "Canvas-grafieken",
      "arrays",
      "statistiek",
      "csv"
    ],
    "steps": [
      {
        "title": "Maak meetgegevens",
        "text": "Begin met een lijst met dagen en temperaturen.",
        "code": "// Stap 1: Maak meetgegevens\n// Temperatuurgrafiek\n// Lees temperatuurmetingen in en maak een grafiek.\n// Categorie: Wetenschap"
      },
      {
        "title": "Teken de grafiek",
        "text": "Canvas-grafieken maakt van de lijsten een lijngrafiek.",
        "code": "// Stap 2: Teken de grafiek\n// Temperatuurgrafiek\n// Lees temperatuurmetingen in en maak een grafiek.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Temperatuurgrafiek',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Lees temperatuurmetingen in en maak een grafiek.');\n  // Stap 1: Maak meetgegevens\n  // Stap 2: Teken de grafiek\n  // Stap 3: Bereken het gemiddelde\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bereken het gemiddelde",
        "text": "Gebruik sum() en len() voor het gemiddelde en print de extremen.",
        "code": "// Stap 3: Bereken het gemiddelde\n// Temperatuurgrafiek\n// Lees temperatuurmetingen in en maak een grafiek.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Temperatuurgrafiek',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Lees temperatuurmetingen in en maak een grafiek.');\n  // Stap 1: Maak meetgegevens\n  // Stap 2: Teken de grafiek\n  // Stap 3: Bereken het gemiddelde\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Lees echte metingen uit een CSV-bestand.",
      "Voeg een tweede lijn toe voor een andere stad."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "vallende-bal",
    "title": "Vallende bal",
    "emoji": "🎾",
    "category": "Wetenschap",
    "level": "Beginner",
    "time": "35 min",
    "summary": "Simuleer een stuiterende bal met zwaartekracht.",
    "description": "Je modelleert positie en snelheid in kleine stappen. Zo leer je hoe simulaties met een loop werken.",
    "learn": [
      "lussen",
      "float",
      "simulatie",
      "print"
    ],
    "steps": [
      {
        "title": "Start de simulatie",
        "text": "De bal begint hoog met snelheid nul.",
        "code": "// Stap 1: Start de simulatie\n// Vallende bal\n// Simuleer een stuiterende bal met zwaartekracht.\n// Categorie: Wetenschap"
      },
      {
        "title": "Werk de beweging bij",
        "text": "Elke stap verandert de snelheid en daarna de hoogte.",
        "code": "// Stap 2: Werk de beweging bij\n// Vallende bal\n// Simuleer een stuiterende bal met zwaartekracht.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Vallende bal',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een stuiterende bal met zwaartekracht.');\n  // Stap 1: Start de simulatie\n  // Stap 2: Werk de beweging bij\n  // Stap 3: Laat de bal stuiteren\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat de bal stuiteren",
        "text": "Keer de snelheid om bij de grond en verlies een beetje energie.",
        "code": "// Stap 3: Laat de bal stuiteren\n// Vallende bal\n// Simuleer een stuiterende bal met zwaartekracht.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Vallende bal',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een stuiterende bal met zwaartekracht.');\n  // Stap 1: Start de simulatie\n  // Stap 2: Werk de beweging bij\n  // Stap 3: Laat de bal stuiteren\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak een grafiek van de hoogte.",
      "Voeg luchtweerstand toe."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "statistiek-tool",
    "title": "Statistiek-tool",
    "emoji": "📊",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "45 min",
    "summary": "Bereken gemiddelde, mediaan en spreiding.",
    "description": "Je leest getallen in en berekent de belangrijkste statistieken. Je leert sorteren, dictionaries en formatteren.",
    "learn": [
      "statistiek",
      "sorted",
      "arrays",
      "template strings"
    ],
    "steps": [
      {
        "title": "Lees getallen in",
        "text": "Gebruik split() om meerdere getallen in één keer te lezen.",
        "code": "// Stap 1: Lees getallen in\n// Statistiek-tool\n// Bereken gemiddelde, mediaan en spreiding.\n// Categorie: Wetenschap"
      },
      {
        "title": "Bereken gemiddelde en mediaan",
        "text": "Sorteer de lijst en pak het middelste element.",
        "code": "// Stap 2: Bereken gemiddelde en mediaan\n// Statistiek-tool\n// Bereken gemiddelde, mediaan en spreiding.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Statistiek-tool',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken gemiddelde, mediaan en spreiding.');\n  // Stap 1: Lees getallen in\n  // Stap 2: Bereken gemiddelde en mediaan\n  // Stap 3: Bereken de standaardafwijking\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bereken de standaardafwijking",
        "text": "De spreiding laat zien hoe ver de getallen van het gemiddelde liggen.",
        "code": "// Stap 3: Bereken de standaardafwijking\n// Statistiek-tool\n// Bereken gemiddelde, mediaan en spreiding.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Statistiek-tool',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken gemiddelde, mediaan en spreiding.');\n  // Stap 1: Lees getallen in\n  // Stap 2: Bereken gemiddelde en mediaan\n  // Stap 3: Bereken de standaardafwijking\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Voeg min, max en kwartielen toe.",
      "Lees de getallen uit een CSV-bestand."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "sterrenkaart",
    "title": "Sterrenkaart",
    "emoji": "🌌",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Teken sterren op basis van helderheid en positie.",
    "description": "Je maakt een eenvoudige sterrenkaart met Canvas-grafieken. Je leert scatterplots en het omzetten van coördinaten.",
    "learn": [
      "Canvas-grafieken",
      "scatter",
      "arrays",
      "visualisatie"
    ],
    "steps": [
      {
        "title": "Maak stergegevens",
        "text": "Elke ster heeft een x-, y- en helderheidswaarde.",
        "code": "// Stap 1: Maak stergegevens\n// Sterrenkaart\n// Teken sterren op basis van helderheid en positie.\n// Categorie: Wetenschap"
      },
      {
        "title": "Teken de sterren",
        "text": "Gebruik een scatterplot met de helderheid als grootte.",
        "code": "// Stap 2: Teken de sterren\n// Sterrenkaart\n// Teken sterren op basis van helderheid en positie.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Sterrenkaart',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken sterren op basis van helderheid en positie.');\n  // Stap 1: Maak stergegevens\n  // Stap 2: Teken de sterren\n  // Stap 3: Maak het mooier\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak het mooier",
        "text": "Voeg een titel en een donkere achtergrond toe en verberg de assen.",
        "code": "// Stap 3: Maak het mooier\n// Sterrenkaart\n// Teken sterren op basis van helderheid en positie.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Sterrenkaart',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken sterren op basis van helderheid en positie.');\n  // Stap 1: Maak stergegevens\n  // Stap 2: Teken de sterren\n  // Stap 3: Maak het mooier\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Lees echte sterrendata uit een CSV-bestand.",
      "Kleur sterren op basis van temperatuur."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "chemie-tabel",
    "title": "Periodiek systeem",
    "emoji": "⚗️",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Zoek elementen op in een dictionary.",
    "description": "Je bouwt een kleine chemie-tool met elementgegevens. Je leert dictionaries, invoer en formatteren.",
    "learn": [
      "object",
      "input",
      "template strings",
      "chemie"
    ],
    "steps": [
      {
        "title": "Maak een elementendatabase",
        "text": "Koppel elk symbool aan naam en atoomnummer.",
        "code": "// Stap 1: Maak een elementendatabase\n// Periodiek systeem\n// Zoek elementen op in een dictionary.\n// Categorie: Wetenschap"
      },
      {
        "title": "Zoek een element",
        "text": "Vraag om een symbool en toon de gegevens.",
        "code": "// Stap 2: Zoek een element\n// Periodiek systeem\n// Zoek elementen op in een dictionary.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Periodiek systeem',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zoek elementen op in een dictionary.');\n  // Stap 1: Maak een elementendatabase\n  // Stap 2: Zoek een element\n  // Stap 3: Bereken de molaire massa\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bereken de molaire massa",
        "text": "Tel de atoommassa's van de elementen in een formule.",
        "code": "// Stap 3: Bereken de molaire massa\n// Periodiek systeem\n// Zoek elementen op in een dictionary.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Periodiek systeem',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zoek elementen op in een dictionary.');\n  // Stap 1: Maak een elementendatabase\n  // Stap 2: Zoek een element\n  // Stap 3: Bereken de molaire massa\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Breid de database uit met alle elementen.",
      "Parse een formule zoals C6H12O6 echt."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "weer-dashboard",
    "title": "Weer-dashboard",
    "emoji": "🌦️",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Bouw een kleine website die het actuele weer toont.",
    "description": "Je maakt een webpagina die live weerdata ophaalt bij Open-Meteo. Je leert routes, API's aanroepen en JSON omzetten naar HTML.",
    "learn": [
      "webpagina",
      "requests",
      "json",
      "html"
    ],
    "steps": [
      {
        "title": "Start een webpagina",
        "text": "Je bouwt een webpagina met HTML en JavaScript. Deze route geeft een eenvoudige pagina terug.",
        "code": "// Stap 1: Start een webpagina\n// Weer-dashboard\n// Bouw een kleine website die het actuele weer toont.\n// Categorie: Web"
      },
      {
        "title": "Haal de temperatuur op",
        "text": "Open-Meteo is gratis en vraagt geen sleutel. Met requests haal je JSON op.",
        "code": "// Stap 2: Haal de temperatuur op\n// Weer-dashboard\n// Bouw een kleine website die het actuele weer toont.\n// Categorie: Web\n\nconst state = {\n  project: 'Weer-dashboard',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een kleine website die het actuele weer toont.');\n  // Stap 1: Start een webpagina\n  // Stap 2: Haal de temperatuur op\n  // Stap 3: Toon het weer op de pagina\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon het weer op de pagina",
        "text": "Combineer de route en de API. Vang netwerkfouten op zodat je site niet crasht.",
        "code": "// Stap 3: Toon het weer op de pagina\n// Weer-dashboard\n// Bouw een kleine website die het actuele weer toont.\n// Categorie: Web\n\nconst state = {\n  project: 'Weer-dashboard',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een kleine website die het actuele weer toont.');\n  // Stap 1: Start een webpagina\n  // Stap 2: Haal de temperatuur op\n  // Stap 3: Toon het weer op de pagina\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test je route eerst zonder API en voeg daarna pas de fetch toe.",
      "Gebruik een cache of sla de laatste meting op als je de API niet te vaak wilt aanroepen."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "flask-takenlijst",
    "title": "Online takenlijst",
    "emoji": "✅",
    "category": "Web",
    "level": "Beginner",
    "time": "60 min",
    "summary": "Maak een takenlijst die je in de browser kunt bijwerken.",
    "description": "Je bouwt een kleine webpagina met een formulier en een lijst in het geheugen. Je leert POST-verzoeken en formuliervelden lezen.",
    "learn": [
      "webpagina",
      "post",
      "forms",
      "lijsten"
    ],
    "steps": [
      {
        "title": "Toon de takenlijst",
        "text": "Bewaar de taken in een lijst en render ze met een eenvoudige HTML-string.",
        "code": "// Stap 1: Toon de takenlijst\n// Online takenlijst\n// Maak een takenlijst die je in de browser kunt bijwerken.\n// Categorie: Web"
      },
      {
        "title": "Voeg een formulier toe",
        "text": "Een POST-formulier stuurt de invoer naar dezelfde route.",
        "code": "// Stap 2: Voeg een formulier toe\n// Online takenlijst\n// Maak een takenlijst die je in de browser kunt bijwerken.\n// Categorie: Web\n\nconst state = {\n  project: 'Online takenlijst',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een takenlijst die je in de browser kunt bijwerken.');\n  // Stap 1: Toon de takenlijst\n  // Stap 2: Voeg een formulier toe\n  // Stap 3: Verwijder een taak\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Verwijder een taak",
        "text": "Geef elke taak een nummer en laat de gebruiker dat nummer verwijderen.",
        "code": "// Stap 3: Verwijder een taak\n// Online takenlijst\n// Maak een takenlijst die je in de browser kunt bijwerken.\n// Categorie: Web\n\nconst state = {\n  project: 'Online takenlijst',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een takenlijst die je in de browser kunt bijwerken.');\n  // Stap 1: Toon de takenlijst\n  // Stap 2: Voeg een formulier toe\n  // Stap 3: Verwijder een taak\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik redirect na een POST, anders voegt verversen de taak opnieuw toe.",
      "Bewaar taken later in een JSON-bestand als je ze wilt onthouden."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "url-shortener",
    "title": "Linkverkorter",
    "emoji": "🔗",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Maak korte links die doorverwijzen naar een lange URL.",
    "description": "Je bouwt een URL-shortener met een dictionary en een redirect-route. Je leert willekeurige codes maken en HTTP-redirects gebruiken.",
    "learn": [
      "webpagina",
      "object",
      "random",
      "redirect"
    ],
    "steps": [
      {
        "title": "Maak een korte code",
        "text": "Gebruik letters en cijfers om een unieke code te maken.",
        "code": "// Stap 1: Maak een korte code\n// Linkverkorter\n// Maak korte links die doorverwijzen naar een lange URL.\n// Categorie: Web"
      },
      {
        "title": "Bewaar de link",
        "text": "Een dictionary koppelt de korte code aan de lange URL.",
        "code": "// Stap 2: Bewaar de link\n// Linkverkorter\n// Maak korte links die doorverwijzen naar een lange URL.\n// Categorie: Web\n\nconst state = {\n  project: 'Linkverkorter',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Verwijs door",
        "text": "De route leest de code en stuurt de browser naar de opgeslagen URL.",
        "code": "// Stap 3: Verwijs door\n// Linkverkorter\n// Maak korte links die doorverwijzen naar een lange URL.\n// Categorie: Web\n\nconst state = {\n  project: 'Linkverkorter',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak korte links die doorverwijzen naar een lange URL.');\n  // Stap 1: Maak een korte code\n  // Stap 2: Bewaar de link\n  // Stap 3: Verwijs door\n  // Stap 4: Valideer de URL\n  // Stap 5: Laat de dictionary zien\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Valideer de URL",
        "text": "Controleer of de invoer met http:// of https:// begint voordat je hem opslaat.",
        "code": "// Stap 4: Valideer de URL\n// Linkverkorter\n// Maak korte links die doorverwijzen naar een lange URL.\n// Categorie: Web\n\nconst state = {\n  project: 'Linkverkorter',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak korte links die doorverwijzen naar een lange URL.');\n  // Stap 1: Maak een korte code\n  // Stap 2: Bewaar de link\n  // Stap 3: Verwijs door\n  // Stap 4: Valideer de URL\n  // Stap 5: Laat de dictionary zien\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Laat de dictionary zien",
        "text": "Een beheerpagina maakt je project makkelijker te testen.",
        "code": "// Stap 5: Laat de dictionary zien\n// Linkverkorter\n// Maak korte links die doorverwijzen naar een lange URL.\n// Categorie: Web\n\nconst state = {\n  project: 'Linkverkorter',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak korte links die doorverwijzen naar een lange URL.');\n  // Stap 1: Maak een korte code\n  // Stap 2: Bewaar de link\n  // Stap 3: Verwijs door\n  // Stap 4: Valideer de URL\n  // Stap 5: Laat de dictionary zien\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik geen echte wachtwoorden of privélinks in je testdata.",
      "Een echte dienst zou links in een database opslaan."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "markdown-blog",
    "title": "Markdown-blog",
    "emoji": "📝",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Toon je eigen teksten als een eenvoudige blog.",
    "description": "Je leest Markdown-bestanden uit een map en toont ze als HTML. Je leert bestanden lezen, koppen omzetten en routes met variabelen maken.",
    "learn": [
      "webpagina",
      "markdown",
      "bestanden",
      "routes"
    ],
    "steps": [
      {
        "title": "Bewaar een blogpost",
        "text": "Maak een map posts en zet daarin een bestand zoals hallo.md met een titel en tekst.",
        "code": "// Stap 1: Bewaar een blogpost\n// Markdown-blog\n// Toon je eigen teksten als een eenvoudige blog.\n// Categorie: Web"
      },
      {
        "title": "Lees de bestanden",
        "text": "Glob vindt alle Markdown-bestanden in een map.",
        "code": "// Stap 2: Lees de bestanden\n// Markdown-blog\n// Toon je eigen teksten als een eenvoudige blog.\n// Categorie: Web\n\nconst state = {\n  project: 'Markdown-blog',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Zet Markdown om naar HTML",
        "text": "Voor een simpele blog vervang je koppen, vet en regels zelf.",
        "code": "// Stap 3: Zet Markdown om naar HTML\n// Markdown-blog\n// Toon je eigen teksten als een eenvoudige blog.\n// Categorie: Web\n\nconst state = {\n  project: 'Markdown-blog',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon je eigen teksten als een eenvoudige blog.');\n  // Stap 1: Bewaar een blogpost\n  // Stap 2: Lees de bestanden\n  // Stap 3: Zet Markdown om naar HTML\n  // Stap 4: Maak een postroute\n  // Stap 5: Toon een index\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een postroute",
        "text": "De slug uit de URL bepaalt welk bestand je opent.",
        "code": "// Stap 4: Maak een postroute\n// Markdown-blog\n// Toon je eigen teksten als een eenvoudige blog.\n// Categorie: Web\n\nconst state = {\n  project: 'Markdown-blog',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon je eigen teksten als een eenvoudige blog.');\n  // Stap 1: Bewaar een blogpost\n  // Stap 2: Lees de bestanden\n  // Stap 3: Zet Markdown om naar HTML\n  // Stap 4: Maak een postroute\n  // Stap 5: Toon een index\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon een index",
        "text": "Een overzichtspagina linkt naar alle posts.",
        "code": "// Stap 5: Toon een index\n// Markdown-blog\n// Toon je eigen teksten als een eenvoudige blog.\n// Categorie: Web\n\nconst state = {\n  project: 'Markdown-blog',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon je eigen teksten als een eenvoudige blog.');\n  // Stap 1: Bewaar een blogpost\n  // Stap 2: Lees de bestanden\n  // Stap 3: Zet Markdown om naar HTML\n  // Stap 4: Maak een postroute\n  // Stap 5: Toon een index\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik nooit bestandsnamen rechtstreeks uit de URL zonder controle.",
      "Voeg een datum aan de bestandsnaam toe om posts te sorteren."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "stem-app",
    "title": "Stem-app",
    "emoji": "🗳️",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Laat bezoekers stemmen en toon de resultaten.",
    "description": "Je bouwt een kleine peiling met webpagina. Je leert POST-data verwerken, stemmen tellen en resultaten veilig tonen.",
    "learn": [
      "webpagina",
      "object",
      "post",
      "html"
    ],
    "steps": [
      {
        "title": "Maak de opties",
        "text": "Bewaar de stemmen in een dictionary met een beginwaarde.",
        "code": "// Stap 1: Maak de opties\n// Stem-app\n// Laat bezoekers stemmen en toon de resultaten.\n// Categorie: Web"
      },
      {
        "title": "Toon het formulier",
        "text": "Elke optie wordt een knop met dezelfde naam.",
        "code": "// Stap 2: Toon het formulier\n// Stem-app\n// Laat bezoekers stemmen en toon de resultaten.\n// Categorie: Web\n\nconst state = {\n  project: 'Stem-app',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat bezoekers stemmen en toon de resultaten.');\n  // Stap 1: Maak de opties\n  // Stap 2: Toon het formulier\n  // Stap 3: Tel de stem\n  // Stap 4: Toon de resultaten\n}"
      },
      {
        "title": "Tel de stem",
        "text": "Lees de keuze uit het formulier en verhoog de teller.",
        "code": "// Stap 3: Tel de stem\n// Stem-app\n// Laat bezoekers stemmen en toon de resultaten.\n// Categorie: Web\n\nconst state = {\n  project: 'Stem-app',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat bezoekers stemmen en toon de resultaten.');\n  // Stap 1: Maak de opties\n  // Stap 2: Toon het formulier\n  // Stap 3: Tel de stem\n  // Stap 4: Toon de resultaten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon de resultaten",
        "text": "Bereken het totaal en toon percentages.",
        "code": "// Stap 4: Toon de resultaten\n// Stem-app\n// Laat bezoekers stemmen en toon de resultaten.\n// Categorie: Web\n\nconst state = {\n  project: 'Stem-app',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat bezoekers stemmen en toon de resultaten.');\n  // Stap 1: Maak de opties\n  // Stap 2: Toon het formulier\n  // Stap 3: Tel de stem\n  // Stap 4: Toon de resultaten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Iedereen kan meerdere keren stemmen; dat is voor een leersite prima.",
      "Bewaar stemmen in een bestand als je ze wilt bewaren na een herstart."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "contactformulier",
    "title": "Contactformulier",
    "emoji": "✉️",
    "category": "Web",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Ontvang een bericht via een formulier en toon een bevestiging.",
    "description": "Je leert formulieren verwerken, invoer controleren en foutmeldingen tonen zonder de pagina te laten crashen.",
    "learn": [
      "webpagina",
      "forms",
      "validatie",
      "html"
    ],
    "steps": [
      {
        "title": "Bouw het formulier",
        "text": "Gebruik namen en een verplicht e-mailveld.",
        "code": "// Stap 1: Bouw het formulier\n// Contactformulier\n// Ontvang een bericht via een formulier en toon een bevestiging.\n// Categorie: Web"
      },
      {
        "title": "Lees en controleer de invoer",
        "text": "Verwijder spaties en controleer of alle velden gevuld zijn.",
        "code": "// Stap 2: Lees en controleer de invoer\n// Contactformulier\n// Ontvang een bericht via een formulier en toon een bevestiging.\n// Categorie: Web\n\nconst state = {\n  project: 'Contactformulier',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontvang een bericht via een formulier en toon een bevestiging.');\n  // Stap 1: Bouw het formulier\n  // Stap 2: Lees en controleer de invoer\n  // Stap 3: Toon een nette bevestiging\n  // Stap 4: Beperk de lengte\n}"
      },
      {
        "title": "Toon een nette bevestiging",
        "text": "Escape de invoer voordat je hem in HTML zet.",
        "code": "// Stap 3: Toon een nette bevestiging\n// Contactformulier\n// Ontvang een bericht via een formulier en toon een bevestiging.\n// Categorie: Web\n\nconst state = {\n  project: 'Contactformulier',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontvang een bericht via een formulier en toon een bevestiging.');\n  // Stap 1: Bouw het formulier\n  // Stap 2: Lees en controleer de invoer\n  // Stap 3: Toon een nette bevestiging\n  // Stap 4: Beperk de lengte\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Beperk de lengte",
        "text": "Lange berichten kunnen je opslag of e-mail vol maken.",
        "code": "// Stap 4: Beperk de lengte\n// Contactformulier\n// Ontvang een bericht via een formulier en toon een bevestiging.\n// Categorie: Web\n\nconst state = {\n  project: 'Contactformulier',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontvang een bericht via een formulier en toon een bevestiging.');\n  // Stap 1: Bouw het formulier\n  // Stap 2: Lees en controleer de invoer\n  // Stap 3: Toon een nette bevestiging\n  // Stap 4: Beperk de lengte\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik escape() bij elke gebruikersinvoer die je in HTML toont.",
      "Verstuur nog geen echte e-mail tijdens het testen."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "rest-api",
    "title": "REST API voor taken",
    "emoji": "🔌",
    "category": "Web",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Bouw een JSON-API die je met fetch kunt gebruiken.",
    "description": "Je maakt een API met GET, POST, PUT en DELETE. Je leert statuscodes, JSON-antwoorden en het scheiden van data en presentatie.",
    "learn": [
      "webpagina",
      "json",
      "http",
      "crud"
    ],
    "steps": [
      {
        "title": "Maak een JSON-endpoint",
        "text": "webpagina zet een dictionary automatisch om naar JSON.",
        "code": "// Stap 1: Maak een JSON-endpoint\n// REST API voor taken\n// Bouw een JSON-API die je met fetch kunt gebruiken.\n// Categorie: Web"
      },
      {
        "title": "Voeg een taak toe",
        "text": "Lees JSON uit het verzoek en geef een 201-status terug.",
        "code": "// Stap 2: Voeg een taak toe\n// REST API voor taken\n// Bouw een JSON-API die je met fetch kunt gebruiken.\n// Categorie: Web\n\nconst state = {\n  project: 'REST API voor taken',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Werk een taak bij",
        "text": "Met PUT vervang je de velden van een bestaande taak.",
        "code": "// Stap 3: Werk een taak bij\n// REST API voor taken\n// Bouw een JSON-API die je met fetch kunt gebruiken.\n// Categorie: Web\n\nconst state = {\n  project: 'REST API voor taken',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een JSON-API die je met fetch kunt gebruiken.');\n  // Stap 1: Maak een JSON-endpoint\n  // Stap 2: Voeg een taak toe\n  // Stap 3: Werk een taak bij\n  // Stap 4: Verwijder een taak\n  // Stap 5: Test met fetch\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Verwijder een taak",
        "text": "DELETE geeft vaak 204 terug: gelukt, maar geen inhoud.",
        "code": "// Stap 4: Verwijder een taak\n// REST API voor taken\n// Bouw een JSON-API die je met fetch kunt gebruiken.\n// Categorie: Web\n\nconst state = {\n  project: 'REST API voor taken',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een JSON-API die je met fetch kunt gebruiken.');\n  // Stap 1: Maak een JSON-endpoint\n  // Stap 2: Voeg een taak toe\n  // Stap 3: Werk een taak bij\n  // Stap 4: Verwijder een taak\n  // Stap 5: Test met fetch\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test met fetch",
        "text": "Vanuit de browser kun je de API testen zonder extra tool.",
        "code": "// Stap 5: Test met fetch\n// REST API voor taken\n// Bouw een JSON-API die je met fetch kunt gebruiken.\n// Categorie: Web\n\nconst state = {\n  project: 'REST API voor taken',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een JSON-API die je met fetch kunt gebruiken.');\n  // Stap 1: Maak een JSON-endpoint\n  // Stap 2: Voeg een taak toe\n  // Stap 3: Werk een taak bij\n  // Stap 4: Verwijder een taak\n  // Stap 5: Test met fetch\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test elke statuscode: 200, 201, 400, 404 en 204.",
      "Een echte API gebruikt een database en authenticatie."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "login-systeem",
    "title": "Login-systeem",
    "emoji": "🔑",
    "category": "Web",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Bouw een veilige login met gehashte wachtwoorden.",
    "description": "Je leert wachtwoorden hashen met een salt, sessies gebruiken en controleren of iemand ingelogd is. Je slaat nooit platte wachtwoorden op.",
    "learn": [
      "hashlib",
      "salt",
      "sessies",
      "security"
    ],
    "steps": [
      {
        "title": "Hash een wachtwoord",
        "text": "Een salt maakt elke hash uniek, ook bij hetzelfde wachtwoord.",
        "code": "// Stap 1: Hash een wachtwoord\n// Login-systeem\n// Bouw een veilige login met gehashte wachtwoorden.\n// Categorie: Web"
      },
      {
        "title": "Controleer een wachtwoord",
        "text": "Hash de invoer opnieuw met de opgeslagen salt en vergelijk.",
        "code": "// Stap 2: Controleer een wachtwoord\n// Login-systeem\n// Bouw een veilige login met gehashte wachtwoorden.\n// Categorie: Web\n\nconst state = {\n  project: 'Login-systeem',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Log de gebruiker in",
        "text": "Bewaar alleen een gebruikersnaam in de sessie, nooit het wachtwoord.",
        "code": "// Stap 3: Log de gebruiker in\n// Login-systeem\n// Bouw een veilige login met gehashte wachtwoorden.\n// Categorie: Web\n\nconst state = {\n  project: 'Login-systeem',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een veilige login met gehashte wachtwoorden.');\n  // Stap 1: Hash een wachtwoord\n  // Stap 2: Controleer een wachtwoord\n  // Stap 3: Log de gebruiker in\n  // Stap 4: Bescherm een pagina\n  // Stap 5: Stel een geheime sleutel in\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bescherm een pagina",
        "text": "Controleer de sessie voordat je privé-inhoud toont.",
        "code": "// Stap 4: Bescherm een pagina\n// Login-systeem\n// Bouw een veilige login met gehashte wachtwoorden.\n// Categorie: Web\n\nconst state = {\n  project: 'Login-systeem',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een veilige login met gehashte wachtwoorden.');\n  // Stap 1: Hash een wachtwoord\n  // Stap 2: Controleer een wachtwoord\n  // Stap 3: Log de gebruiker in\n  // Stap 4: Bescherm een pagina\n  // Stap 5: Stel een geheime sleutel in\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Stel een geheime sleutel in",
        "text": "Zonder geheime sleutel kan webpagina sessies niet veilig ondertekenen.",
        "code": "// Stap 5: Stel een geheime sleutel in\n// Login-systeem\n// Bouw een veilige login met gehashte wachtwoorden.\n// Categorie: Web\n\nconst state = {\n  project: 'Login-systeem',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een veilige login met gehashte wachtwoorden.');\n  // Stap 1: Hash een wachtwoord\n  // Stap 2: Controleer een wachtwoord\n  // Stap 3: Log de gebruiker in\n  // Stap 4: Bescherm een pagina\n  // Stap 5: Stel een geheime sleutel in\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik nooit een echt wachtwoord in testdata.",
      "Sla de secret key op in een omgevingsvariabele, niet in je code."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "portfolio-generator",
    "title": "Portfolio-generator",
    "emoji": "🖼️",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Maak een portfolio-website uit een JSON-bestand.",
    "description": "Je leest projectgegevens uit JSON en genereert een complete HTML-pagina. Je leert templates, escaping en bestanden schrijven.",
    "learn": [
      "json",
      "html",
      "templates",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Beschrijf je projecten",
        "text": "Een lijst met dictionaries is makkelijk aan te passen.",
        "code": "// Stap 1: Beschrijf je projecten\n// Portfolio-generator\n// Maak een portfolio-website uit een JSON-bestand.\n// Categorie: Web"
      },
      {
        "title": "Bouw de HTML",
        "text": "Genereer per project een kaart met een link en tags.",
        "code": "// Stap 2: Bouw de HTML\n// Portfolio-generator\n// Maak een portfolio-website uit een JSON-bestand.\n// Categorie: Web\n\nconst state = {\n  project: 'Portfolio-generator',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Schrijf de pagina",
        "text": "Met een volledige HTML-wrapper schrijf je alles naar index.html.",
        "code": "// Stap 3: Schrijf de pagina\n// Portfolio-generator\n// Maak een portfolio-website uit een JSON-bestand.\n// Categorie: Web\n\nconst state = {\n  project: 'Portfolio-generator',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een portfolio-website uit een JSON-bestand.');\n  // Stap 1: Beschrijf je projecten\n  // Stap 2: Bouw de HTML\n  // Stap 3: Schrijf de pagina\n  // Stap 4: Escape de invoer\n  // Stap 5: Lees uit JSON\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Escape de invoer",
        "text": "Gebruik html.escape zodat een titel met < of > de pagina niet breekt.",
        "code": "// Stap 4: Escape de invoer\n// Portfolio-generator\n// Maak een portfolio-website uit een JSON-bestand.\n// Categorie: Web\n\nconst state = {\n  project: 'Portfolio-generator',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een portfolio-website uit een JSON-bestand.');\n  // Stap 1: Beschrijf je projecten\n  // Stap 2: Bouw de HTML\n  // Stap 3: Schrijf de pagina\n  // Stap 4: Escape de invoer\n  // Stap 5: Lees uit JSON\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Lees uit JSON",
        "text": "Zo kun je de inhoud aanpassen zonder JavaScript te wijzigen.",
        "code": "// Stap 5: Lees uit JSON\n// Portfolio-generator\n// Maak een portfolio-website uit een JSON-bestand.\n// Categorie: Web\n\nconst state = {\n  project: 'Portfolio-generator',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een portfolio-website uit een JSON-bestand.');\n  // Stap 1: Beschrijf je projecten\n  // Stap 2: Bouw de HTML\n  // Stap 3: Schrijf de pagina\n  // Stap 4: Escape de invoer\n  // Stap 5: Lees uit JSON\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Open de gegenereerde pagina in je browser en controleer alle links.",
      "Houd de generator gescheiden van de data."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "flask-fotogalerij",
    "title": "Fotogalerij",
    "emoji": "📷",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Upload foto's en toon ze in een galerij.",
    "description": "Je leert bestanden uploaden, bestandsnamen veilig maken en afbeeldingen tonen. Dit is een basis voor elke media-app.",
    "learn": [
      "webpagina",
      "upload",
      "bestanden",
      "html"
    ],
    "steps": [
      {
        "title": "Maak een uploadformulier",
        "text": "Een formulier met enctype multipart verstuurt bestanden.",
        "code": "// Stap 1: Maak een uploadformulier\n// Fotogalerij\n// Upload foto\\'s en toon ze in een galerij.\n// Categorie: Web"
      },
      {
        "title": "Ontvang het bestand",
        "text": "Controleer de extensie en sla het op in een uploads-map.",
        "code": "// Stap 2: Ontvang het bestand\n// Fotogalerij\n// Upload foto\\'s en toon ze in een galerij.\n// Categorie: Web\n\nconst state = {\n  project: 'Fotogalerij',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Toon de galerij",
        "text": "Loop over de map en maak een img-tag per bestand.",
        "code": "// Stap 3: Toon de galerij\n// Fotogalerij\n// Upload foto\\'s en toon ze in een galerij.\n// Categorie: Web\n\nconst state = {\n  project: 'Fotogalerij',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Upload foto\\'s en toon ze in een galerij.');\n  // Stap 1: Maak een uploadformulier\n  // Stap 2: Ontvang het bestand\n  // Stap 3: Toon de galerij\n  // Stap 4: Serveer de afbeeldingen\n  // Stap 5: Beperk de bestandsgrootte\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Serveer de afbeeldingen",
        "text": "webpagina kan een map met statische bestanden serveren.",
        "code": "// Stap 4: Serveer de afbeeldingen\n// Fotogalerij\n// Upload foto\\'s en toon ze in een galerij.\n// Categorie: Web\n\nconst state = {\n  project: 'Fotogalerij',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Upload foto\\'s en toon ze in een galerij.');\n  // Stap 1: Maak een uploadformulier\n  // Stap 2: Ontvang het bestand\n  // Stap 3: Toon de galerij\n  // Stap 4: Serveer de afbeeldingen\n  // Stap 5: Beperk de bestandsgrootte\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Beperk de bestandsgrootte",
        "text": "Grote uploads kunnen je schijf vullen.",
        "code": "// Stap 5: Beperk de bestandsgrootte\n// Fotogalerij\n// Upload foto\\'s en toon ze in een galerij.\n// Categorie: Web\n\nconst state = {\n  project: 'Fotogalerij',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Upload foto\\'s en toon ze in een galerij.');\n  // Stap 1: Maak een uploadformulier\n  // Stap 2: Ontvang het bestand\n  // Stap 3: Toon de galerij\n  // Stap 4: Serveer de afbeeldingen\n  // Stap 5: Beperk de bestandsgrootte\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met een kleine afbeelding.",
      "Gebruik nooit de originele bestandsnaam zonder secure_filename()."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "flask-quiz",
    "title": "Online quiz",
    "emoji": "🧠",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Stel vragen via de browser en houd de score bij.",
    "description": "Je combineert een vragenlijst, een POST-formulier en een sessie. Je leert state bewaren tussen requests.",
    "learn": [
      "webpagina",
      "sessies",
      "forms",
      "score"
    ],
    "steps": [
      {
        "title": "Maak de vragen",
        "text": "Bewaar vraag, opties en het juiste antwoord.",
        "code": "// Stap 1: Maak de vragen\n// Online quiz\n// Stel vragen via de browser en houd de score bij.\n// Categorie: Web"
      },
      {
        "title": "Toon één vraag",
        "text": "Gebruik de sessie om de huidige vraag bij te houden.",
        "code": "// Stap 2: Toon één vraag\n// Online quiz\n// Stel vragen via de browser en houd de score bij.\n// Categorie: Web\n\nconst state = {\n  project: 'Online quiz',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Stel vragen via de browser en houd de score bij.');\n  // Stap 1: Maak de vragen\n  // Stap 2: Toon één vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Start opnieuw\n}"
      },
      {
        "title": "Controleer het antwoord",
        "text": "Vergelijk zonder hoofdletters en spaties en werk de score bij.",
        "code": "// Stap 3: Controleer het antwoord\n// Online quiz\n// Stel vragen via de browser en houd de score bij.\n// Categorie: Web\n\nconst state = {\n  project: 'Online quiz',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Stel vragen via de browser en houd de score bij.');\n  // Stap 1: Maak de vragen\n  // Stap 2: Toon één vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Start opnieuw\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Start opnieuw",
        "text": "Een reset-route maakt de quiz opnieuw bruikbaar voor de volgende gebruiker.",
        "code": "// Stap 4: Start opnieuw\n// Online quiz\n// Stel vragen via de browser en houd de score bij.\n// Categorie: Web\n\nconst state = {\n  project: 'Online quiz',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Stel vragen via de browser en houd de score bij.');\n  // Stap 1: Maak de vragen\n  // Stap 2: Toon één vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Start opnieuw\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Toon na elk antwoord of het goed was.",
      "Voeg meerkeuzevragen toe met radio buttons."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "recepten-app",
    "title": "Recepten-app",
    "emoji": "🍳",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Bewaar en bekijk recepten in een kleine webapp.",
    "description": "Je leert gegevens laden uit JSON, een formulier verwerken en een lijst met details tonen. Je werkt met een echte bestandsopslag.",
    "learn": [
      "webpagina",
      "json",
      "crud",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Laad de recepten",
        "text": "Lees bij het starten een JSON-bestand of begin met een lege lijst.",
        "code": "// Stap 1: Laad de recepten\n// Recepten-app\n// Bewaar en bekijk recepten in een kleine webapp.\n// Categorie: Web"
      },
      {
        "title": "Toon het overzicht",
        "text": "Maak een lijst met links naar elk recept.",
        "code": "// Stap 2: Toon het overzicht\n// Recepten-app\n// Bewaar en bekijk recepten in een kleine webapp.\n// Categorie: Web\n\nconst state = {\n  project: 'Recepten-app',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg een recept toe",
        "text": "Lees de velden en voeg een dictionary toe aan de lijst.",
        "code": "// Stap 3: Voeg een recept toe\n// Recepten-app\n// Bewaar en bekijk recepten in een kleine webapp.\n// Categorie: Web\n\nconst state = {\n  project: 'Recepten-app',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar en bekijk recepten in een kleine webapp.');\n  // Stap 1: Laad de recepten\n  // Stap 2: Toon het overzicht\n  // Stap 3: Voeg een recept toe\n  // Stap 4: Toon een detailpagina\n  // Stap 5: Maak een formulier\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon een detailpagina",
        "text": "Controleer de index voordat je een recept opzoekt.",
        "code": "// Stap 4: Toon een detailpagina\n// Recepten-app\n// Bewaar en bekijk recepten in een kleine webapp.\n// Categorie: Web\n\nconst state = {\n  project: 'Recepten-app',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar en bekijk recepten in een kleine webapp.');\n  // Stap 1: Laad de recepten\n  // Stap 2: Toon het overzicht\n  // Stap 3: Voeg een recept toe\n  // Stap 4: Toon een detailpagina\n  // Stap 5: Maak een formulier\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een formulier",
        "text": "Een klein formulier op de homepage maakt toevoegen mogelijk.",
        "code": "// Stap 5: Maak een formulier\n// Recepten-app\n// Bewaar en bekijk recepten in een kleine webapp.\n// Categorie: Web\n\nconst state = {\n  project: 'Recepten-app',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar en bekijk recepten in een kleine webapp.');\n  // Stap 1: Laad de recepten\n  // Stap 2: Toon het overzicht\n  // Stap 3: Voeg een recept toe\n  // Stap 4: Toon een detailpagina\n  // Stap 5: Maak een formulier\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak een back-up van recepten.json voordat je het formaat wijzigt.",
      "Valideer invoer ook als je later een echte database gebruikt."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "bezoekers-teller",
    "title": "Bezoekers-teller",
    "emoji": "📈",
    "category": "Web",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Tel hoe vaak een pagina in deze sessie is bekeken.",
    "description": "Je leert cookies en sessies gebruiken. De teller staat per browser, niet per server, en dat is precies het verschil dat je wilt begrijpen.",
    "learn": [
      "webpagina",
      "sessies",
      "cookies",
      "teller"
    ],
    "steps": [
      {
        "title": "Zet een teller in de sessie",
        "text": "Bij het eerste bezoek bestaat de teller nog niet.",
        "code": "// Stap 1: Zet een teller in de sessie\n// Bezoekers-teller\n// Tel hoe vaak een pagina in deze sessie is bekeken.\n// Categorie: Web"
      },
      {
        "title": "Voeg een reset toe",
        "text": "Met een aparte route wis je de sessie.",
        "code": "// Stap 2: Voeg een reset toe\n// Bezoekers-teller\n// Tel hoe vaak een pagina in deze sessie is bekeken.\n// Categorie: Web\n\nconst state = {\n  project: 'Bezoekers-teller',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel hoe vaak een pagina in deze sessie is bekeken.');\n  // Stap 1: Zet een teller in de sessie\n  // Stap 2: Voeg een reset toe\n  // Stap 3: Toon een unieke bezoeker\n  // Stap 4: Leg het verschil uit\n}"
      },
      {
        "title": "Toon een unieke bezoeker",
        "text": "Een willekeurig id in de sessie laat zien dat cookies per browser werken.",
        "code": "// Stap 3: Toon een unieke bezoeker\n// Bezoekers-teller\n// Tel hoe vaak een pagina in deze sessie is bekeken.\n// Categorie: Web\n\nconst state = {\n  project: 'Bezoekers-teller',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel hoe vaak een pagina in deze sessie is bekeken.');\n  // Stap 1: Zet een teller in de sessie\n  // Stap 2: Voeg een reset toe\n  // Stap 3: Toon een unieke bezoeker\n  // Stap 4: Leg het verschil uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Leg het verschil uit",
        "text": "Een serverteller voor alle bezoekers vraagt gedeelde opslag, zoals een database.",
        "code": "// Stap 4: Leg het verschil uit\n// Bezoekers-teller\n// Tel hoe vaak een pagina in deze sessie is bekeken.\n// Categorie: Web\n\nconst state = {\n  project: 'Bezoekers-teller',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel hoe vaak een pagina in deze sessie is bekeken.');\n  // Stap 1: Zet een teller in de sessie\n  // Stap 2: Voeg een reset toe\n  // Stap 3: Toon een unieke bezoeker\n  // Stap 4: Leg het verschil uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Sessies verdwijnen als je de cookie verwijdert.",
      "Gebruik geen sessieteller voor echte analytics."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "wachtwoord-sterkt",
    "title": "Wachtwoordsterkte meten",
    "emoji": "🔒",
    "category": "Security",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Beoordeel hoe sterk een wachtwoord is.",
    "description": "Je schrijft een functie die lengte, cijfers, hoofdletters en symbolen controleert. Je leert waarom sommige wachtwoorden snel te raden zijn.",
    "learn": [
      "strings",
      "functies",
      "regex",
      "security"
    ],
    "steps": [
      {
        "title": "Controleer de lengte",
        "text": "Lengte is de belangrijkste factor, maar niet de enige.",
        "code": "// Stap 1: Controleer de lengte\n// Wachtwoordsterkte meten\n// Beoordeel hoe sterk een wachtwoord is.\n// Categorie: Security"
      },
      {
        "title": "Controleer de tekens",
        "text": "Gebruik any() om te kijken of er cijfers, hoofdletters en symbolen zijn.",
        "code": "// Stap 2: Controleer de tekens\n// Wachtwoordsterkte meten\n// Beoordeel hoe sterk een wachtwoord is.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordsterkte meten',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een eindscore",
        "text": "Tel de soorten tekens op en geef een label terug.",
        "code": "// Stap 3: Maak een eindscore\n// Wachtwoordsterkte meten\n// Beoordeel hoe sterk een wachtwoord is.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordsterkte meten',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beoordeel hoe sterk een wachtwoord is.');\n  // Stap 1: Controleer de lengte\n  // Stap 2: Controleer de tekens\n  // Stap 3: Maak een eindscore\n  // Stap 4: Herken veelgebruikte wachtwoorden\n  // Stap 5: Toon advies\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Herken veelgebruikte wachtwoorden",
        "text": "Een lang wachtwoord kan alsnog in een lijst met bekende wachtwoorden staan.",
        "code": "// Stap 4: Herken veelgebruikte wachtwoorden\n// Wachtwoordsterkte meten\n// Beoordeel hoe sterk een wachtwoord is.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordsterkte meten',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beoordeel hoe sterk een wachtwoord is.');\n  // Stap 1: Controleer de lengte\n  // Stap 2: Controleer de tekens\n  // Stap 3: Maak een eindscore\n  // Stap 4: Herken veelgebruikte wachtwoorden\n  // Stap 5: Toon advies\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon advies",
        "text": "Geef concrete tips in plaats van alleen een cijfer.",
        "code": "// Stap 5: Toon advies\n// Wachtwoordsterkte meten\n// Beoordeel hoe sterk een wachtwoord is.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordsterkte meten',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beoordeel hoe sterk een wachtwoord is.');\n  // Stap 1: Controleer de lengte\n  // Stap 2: Controleer de tekens\n  // Stap 3: Maak een eindscore\n  // Stap 4: Herken veelgebruikte wachtwoorden\n  // Stap 5: Toon advies\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met een paar voorbeelden en controleer de uitkomst handmatig.",
      "Gebruik nooit een echt wachtwoord in je testbestand."
    ],
    "next": [
      "caesar-cipher",
      "hash-vergelijker"
    ],
    "custom": false
  },
  {
    "id": "caesar-cipher",
    "title": "Caesar-vercijfering",
    "emoji": "🏛️",
    "category": "Security",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Vercijfer en ontsleutel tekst met een verschuiving.",
    "description": "Je leert hoe klassieke encryptie werkt en waarom een vaste verschuiving niet veilig is. Je oefent met strings, ord() en chr().",
    "learn": [
      "strings",
      "ord",
      "chr",
      "encryptie"
    ],
    "steps": [
      {
        "title": "Verschuif één letter",
        "text": "ord() geeft de lettercode en chr() maakt er weer een letter van.",
        "code": "// Stap 1: Verschuif één letter\n// Caesar-vercijfering\n// Vercijfer en ontsleutel tekst met een verschuiving.\n// Categorie: Security"
      },
      {
        "title": "Vercijfer een hele tekst",
        "text": "Pas de verschuiving toe op elke letter.",
        "code": "// Stap 2: Vercijfer een hele tekst\n// Caesar-vercijfering\n// Vercijfer en ontsleutel tekst met een verschuiving.\n// Categorie: Security\n\nconst state = {\n  project: 'Caesar-vercijfering',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Ontsleutel met dezelfde functie",
        "text": "Terugdraaien is verschuiven met het tegenovergestelde aantal.",
        "code": "// Stap 3: Ontsleutel met dezelfde functie\n// Caesar-vercijfering\n// Vercijfer en ontsleutel tekst met een verschuiving.\n// Categorie: Security\n\nconst state = {\n  project: 'Caesar-vercijfering',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vercijfer en ontsleutel tekst met een verschuiving.');\n  // Stap 1: Verschuif één letter\n  // Stap 2: Vercijfer een hele tekst\n  // Stap 3: Ontsleutel met dezelfde functie\n  // Stap 4: Probeer alle sleutels\n  // Stap 5: Voeg cijfers en leestekens toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Probeer alle sleutels",
        "text": "Met 26 mogelijkheden kun je een onbekende tekst brute-forcen.",
        "code": "// Stap 4: Probeer alle sleutels\n// Caesar-vercijfering\n// Vercijfer en ontsleutel tekst met een verschuiving.\n// Categorie: Security\n\nconst state = {\n  project: 'Caesar-vercijfering',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vercijfer en ontsleutel tekst met een verschuiving.');\n  // Stap 1: Verschuif één letter\n  // Stap 2: Vercijfer een hele tekst\n  // Stap 3: Ontsleutel met dezelfde functie\n  // Stap 4: Probeer alle sleutels\n  // Stap 5: Voeg cijfers en leestekens toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg cijfers en leestekens toe",
        "text": "Alleen letters verschuiven; de rest blijft staan.",
        "code": "// Stap 5: Voeg cijfers en leestekens toe\n// Caesar-vercijfering\n// Vercijfer en ontsleutel tekst met een verschuiving.\n// Categorie: Security\n\nconst state = {\n  project: 'Caesar-vercijfering',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vercijfer en ontsleutel tekst met een verschuiving.');\n  // Stap 1: Verschuif één letter\n  // Stap 2: Vercijfer een hele tekst\n  // Stap 3: Ontsleutel met dezelfde functie\n  // Stap 4: Probeer alle sleutels\n  // Stap 5: Voeg cijfers en leestekens toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik deze techniek alleen om te leren, niet voor echte geheimen.",
      "Test met hoofdletters en spaties."
    ],
    "next": [
      "wachtwoord-sterkt",
      "hash-vergelijker"
    ],
    "custom": false
  },
  {
    "id": "hash-vergelijker",
    "title": "Hashes vergelijken",
    "emoji": "#️⃣",
    "category": "Security",
    "level": "Gemiddeld",
    "time": "45 min",
    "summary": "Ontdek hoe hashing werkt en waarom een salt nodig is.",
    "description": "Je berekent SHA-256-hashes en ziet dat hetzelfde wachtwoord zonder salt steeds dezelfde hash geeft. Daarna voeg je een salt toe.",
    "learn": [
      "hashlib",
      "sha256",
      "salt",
      "security"
    ],
    "steps": [
      {
        "title": "Hash een tekst",
        "text": "Een hash is een vaste vingerafdruk van je invoer.",
        "code": "// Stap 1: Hash een tekst\n// Hashes vergelijken\n// Ontdek hoe hashing werkt en waarom een salt nodig is.\n// Categorie: Security"
      },
      {
        "title": "Vergelijk twee invoeren",
        "text": "Kleine verschillen geven een compleet andere hash.",
        "code": "// Stap 2: Vergelijk twee invoeren\n// Hashes vergelijken\n// Ontdek hoe hashing werkt en waarom een salt nodig is.\n// Categorie: Security\n\nconst state = {\n  project: 'Hashes vergelijken',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg een salt toe",
        "text": "Door een willekeurige salt toe te voegen wordt elke hash anders.",
        "code": "// Stap 3: Voeg een salt toe\n// Hashes vergelijken\n// Ontdek hoe hashing werkt en waarom een salt nodig is.\n// Categorie: Security\n\nconst state = {\n  project: 'Hashes vergelijken',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek hoe hashing werkt en waarom een salt nodig is.');\n  // Stap 1: Hash een tekst\n  // Stap 2: Vergelijk twee invoeren\n  // Stap 3: Voeg een salt toe\n  // Stap 4: Controleer een wachtwoord\n  // Stap 5: Gebruik PBKDF2\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Controleer een wachtwoord",
        "text": "Bewaar de salt en hash samen en vergelijk opnieuw.",
        "code": "// Stap 4: Controleer een wachtwoord\n// Hashes vergelijken\n// Ontdek hoe hashing werkt en waarom een salt nodig is.\n// Categorie: Security\n\nconst state = {\n  project: 'Hashes vergelijken',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek hoe hashing werkt en waarom een salt nodig is.');\n  // Stap 1: Hash een tekst\n  // Stap 2: Vergelijk twee invoeren\n  // Stap 3: Voeg een salt toe\n  // Stap 4: Controleer een wachtwoord\n  // Stap 5: Gebruik PBKDF2\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Gebruik PBKDF2",
        "text": "Voor wachtwoorden is een langzame hash met veel iteraties beter.",
        "code": "// Stap 5: Gebruik PBKDF2\n// Hashes vergelijken\n// Ontdek hoe hashing werkt en waarom een salt nodig is.\n// Categorie: Security\n\nconst state = {\n  project: 'Hashes vergelijken',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek hoe hashing werkt en waarom een salt nodig is.');\n  // Stap 1: Hash een tekst\n  // Stap 2: Vergelijk twee invoeren\n  // Stap 3: Voeg een salt toe\n  // Stap 4: Controleer een wachtwoord\n  // Stap 5: Gebruik PBKDF2\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik hashes om te controleren, niet om tekst terug te lezen.",
      "Voor echte wachtwoorden gebruik je een gespecialiseerde library of PBKDF2/argon2."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "wachtwoordkluis",
    "title": "Lokale wachtwoordkluis",
    "emoji": "🗄️",
    "category": "Security",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Bewaar geheimen versleuteld in een lokaal bestand.",
    "description": "Je leert sleutelafleiding met PBKDF2, versleuteling met een keystream en veilig opslaan. Dit is een leerproject, geen productiekluis.",
    "learn": [
      "pbkdf2",
      "xor",
      "json",
      "encryptie"
    ],
    "steps": [
      {
        "title": "Leid een sleutel af",
        "text": "De master password wordt nooit opgeslagen; alleen de salt.",
        "code": "// Stap 1: Leid een sleutel af\n// Lokale wachtwoordkluis\n// Bewaar geheimen versleuteld in een lokaal bestand.\n// Categorie: Security"
      },
      {
        "title": "Maak een keystream",
        "text": "Voor een leerproject kun je een eenvoudige XOR-keystream gebruiken.",
        "code": "// Stap 2: Maak een keystream\n// Lokale wachtwoordkluis\n// Bewaar geheimen versleuteld in een lokaal bestand.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale wachtwoordkluis',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Versleutel tekst",
        "text": "XOR de bytes van de tekst met de keystream.",
        "code": "// Stap 3: Versleutel tekst\n// Lokale wachtwoordkluis\n// Bewaar geheimen versleuteld in een lokaal bestand.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale wachtwoordkluis',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar geheimen versleuteld in een lokaal bestand.');\n  // Stap 1: Leid een sleutel af\n  // Stap 2: Maak een keystream\n  // Stap 3: Versleutel tekst\n  // Stap 4: Ontsleutel tekst\n  // Stap 5: Sla de kluis op\n  // Stap 6: Waarschuw de gebruiker\n}"
      },
      {
        "title": "Ontsleutel tekst",
        "text": "Dezelfde bewerking draait XOR weer terug.",
        "code": "// Stap 4: Ontsleutel tekst\n// Lokale wachtwoordkluis\n// Bewaar geheimen versleuteld in een lokaal bestand.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale wachtwoordkluis',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar geheimen versleuteld in een lokaal bestand.');\n  // Stap 1: Leid een sleutel af\n  // Stap 2: Maak een keystream\n  // Stap 3: Versleutel tekst\n  // Stap 4: Ontsleutel tekst\n  // Stap 5: Sla de kluis op\n  // Stap 6: Waarschuw de gebruiker\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Sla de kluis op",
        "text": "Bewaar alleen salt en versleutelde gegevens in JSON.",
        "code": "// Stap 5: Sla de kluis op\n// Lokale wachtwoordkluis\n// Bewaar geheimen versleuteld in een lokaal bestand.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale wachtwoordkluis',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar geheimen versleuteld in een lokaal bestand.');\n  // Stap 1: Leid een sleutel af\n  // Stap 2: Maak een keystream\n  // Stap 3: Versleutel tekst\n  // Stap 4: Ontsleutel tekst\n  // Stap 5: Sla de kluis op\n  // Stap 6: Waarschuw de gebruiker\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Waarschuw de gebruiker",
        "text": "XOR met een zelfgemaakte keystream is niet bestand tegen echte aanvallen.",
        "code": "// Stap 6: Waarschuw de gebruiker\n// Lokale wachtwoordkluis\n// Bewaar geheimen versleuteld in een lokaal bestand.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale wachtwoordkluis',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar geheimen versleuteld in een lokaal bestand.');\n  // Stap 1: Leid een sleutel af\n  // Stap 2: Maak een keystream\n  // Stap 3: Versleutel tekst\n  // Stap 4: Ontsleutel tekst\n  // Stap 5: Sla de kluis op\n  // Stap 6: Waarschuw de gebruiker\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Verlies je master password niet: er is geen herstel.",
      "Gebruik voor productie een bibliotheek zoals cryptography of een echte wachtwoordmanager."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "portscanner",
    "title": "Lokale poortscanner",
    "emoji": "🛰️",
    "category": "Security",
    "level": "Gevorderd",
    "time": "90 min",
    "summary": "Ontdek welke poorten op je eigen computer openstaan.",
    "description": "Je leert sockets en netwerkpoorten. Je test uitsluitend je eigen machine, met een korte time-out en duidelijke waarschuwing.",
    "learn": [
      "socket",
      "netwerk",
      "poorten",
      "time-out"
    ],
    "steps": [
      {
        "title": "Test één poort",
        "text": "connect_ex geeft 0 als de verbinding lukt.",
        "code": "// Stap 1: Test één poort\n// Lokale poortscanner\n// Ontdek welke poorten op je eigen computer openstaan.\n// Categorie: Security"
      },
      {
        "title": "Scan een kleine lijst",
        "text": "Beperk het aantal poorten zodat je niet onbedoeld veel verkeer maakt.",
        "code": "// Stap 2: Scan een kleine lijst\n// Lokale poortscanner\n// Ontdek welke poorten op je eigen computer openstaan.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale poortscanner',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Gebruik een time-out",
        "text": "Zonder time-out kan een scan lang blijven hangen.",
        "code": "// Stap 3: Gebruik een time-out\n// Lokale poortscanner\n// Ontdek welke poorten op je eigen computer openstaan.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale poortscanner',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek welke poorten op je eigen computer openstaan.');\n  // Stap 1: Test één poort\n  // Stap 2: Scan een kleine lijst\n  // Stap 3: Gebruik een time-out\n  // Stap 4: Maak een rapport\n  // Stap 5: Voeg een waarschuwing toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een rapport",
        "text": "Sla de resultaten overzichtelijk op.",
        "code": "// Stap 4: Maak een rapport\n// Lokale poortscanner\n// Ontdek welke poorten op je eigen computer openstaan.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale poortscanner',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek welke poorten op je eigen computer openstaan.');\n  // Stap 1: Test één poort\n  // Stap 2: Scan een kleine lijst\n  // Stap 3: Gebruik een time-out\n  // Stap 4: Maak een rapport\n  // Stap 5: Voeg een waarschuwing toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een waarschuwing toe",
        "text": "Scannen mag alleen op systemen die je bezit of waarvoor je toestemming hebt.",
        "code": "// Stap 5: Voeg een waarschuwing toe\n// Lokale poortscanner\n// Ontdek welke poorten op je eigen computer openstaan.\n// Categorie: Security\n\nconst state = {\n  project: 'Lokale poortscanner',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontdek welke poorten op je eigen computer openstaan.');\n  // Stap 1: Test één poort\n  // Stap 2: Scan een kleine lijst\n  // Stap 3: Gebruik een time-out\n  // Stap 4: Maak een rapport\n  // Stap 5: Voeg een waarschuwing toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Scan nooit willekeurige websites of netwerken.",
      "Een firewall kan een open poort alsnog blokkeren."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "bestand-integriteit",
    "title": "Bestandsintegriteit",
    "emoji": "🧾",
    "category": "Security",
    "level": "Gemiddeld",
    "time": "45 min",
    "summary": "Controleer of een bestand ongewijzigd is met een hash.",
    "description": "Je berekent een SHA-256-hash van een bestand en vergelijkt die later opnieuw. Zo ontdek je wijzigingen of beschadigde downloads.",
    "learn": [
      "hashlib",
      "bestanden",
      "sha256",
      "vergelijken"
    ],
    "steps": [
      {
        "title": "Hash een bestand",
        "text": "Lees het bestand in blokken, zodat grote bestanden niet in één keer in het geheugen passen.",
        "code": "// Stap 1: Hash een bestand\n// Bestandsintegriteit\n// Controleer of een bestand ongewijzigd is met een hash.\n// Categorie: Security"
      },
      {
        "title": "Bewaar de hash",
        "text": "Sla de hash op naast de download.",
        "code": "// Stap 2: Bewaar de hash\n// Bestandsintegriteit\n// Controleer of een bestand ongewijzigd is met een hash.\n// Categorie: Security\n\nconst state = {\n  project: 'Bestandsintegriteit',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Controleer later",
        "text": "Vergelijk de nieuwe hash met de opgeslagen waarde.",
        "code": "// Stap 3: Controleer later\n// Bestandsintegriteit\n// Controleer of een bestand ongewijzigd is met een hash.\n// Categorie: Security\n\nconst state = {\n  project: 'Bestandsintegriteit',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Controleer of een bestand ongewijzigd is met een hash.');\n  // Stap 1: Hash een bestand\n  // Stap 2: Bewaar de hash\n  // Stap 3: Controleer later\n  // Stap 4: Maak een rapport\n  // Stap 5: Test met een wijziging\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een rapport",
        "text": "Toon een duidelijke melding bij een verschil.",
        "code": "// Stap 4: Maak een rapport\n// Bestandsintegriteit\n// Controleer of een bestand ongewijzigd is met een hash.\n// Categorie: Security\n\nconst state = {\n  project: 'Bestandsintegriteit',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Controleer of een bestand ongewijzigd is met een hash.');\n  // Stap 1: Hash een bestand\n  // Stap 2: Bewaar de hash\n  // Stap 3: Controleer later\n  // Stap 4: Maak een rapport\n  // Stap 5: Test met een wijziging\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test met een wijziging",
        "text": "Pas een kopie aan en kijk of de controle faalt.",
        "code": "// Stap 5: Test met een wijziging\n// Bestandsintegriteit\n// Controleer of een bestand ongewijzigd is met een hash.\n// Categorie: Security\n\nconst state = {\n  project: 'Bestandsintegriteit',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Controleer of een bestand ongewijzigd is met een hash.');\n  // Stap 1: Hash een bestand\n  // Stap 2: Bewaar de hash\n  // Stap 3: Controleer later\n  // Stap 4: Maak een rapport\n  // Stap 5: Test met een wijziging\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Een hash bewijst integriteit, niet wie het bestand heeft gemaakt.",
      "Gebruik een aparte kopie voor je test, niet je originele bestand."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "phishing-quiz",
    "title": "Phishing-quiz",
    "emoji": "🎣",
    "category": "Security",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Leer phishingberichten herkennen met een quiz.",
    "description": "Je bouwt een quiz met voorbeeldberichten en uitleg per antwoord. Je leert letten op afzender, links, haast en vreemde verzoeken.",
    "learn": [
      "lijsten",
      "object",
      "quiz",
      "security"
    ],
    "steps": [
      {
        "title": "Verzamel voorbeelden",
        "text": "Gebruik verzonnen berichten, nooit echte slachtoffers.",
        "code": "// Stap 1: Verzamel voorbeelden\n// Phishing-quiz\n// Leer phishingberichten herkennen met een quiz.\n// Categorie: Security"
      },
      {
        "title": "Stel een vraag",
        "text": "Toon het bericht en vraag of het phishing is.",
        "code": "// Stap 2: Stel een vraag\n// Phishing-quiz\n// Leer phishingberichten herkennen met een quiz.\n// Categorie: Security\n\nconst state = {\n  project: 'Phishing-quiz',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Toon uitleg",
        "text": "Uitleg is belangrijker dan de score.",
        "code": "// Stap 3: Toon uitleg\n// Phishing-quiz\n// Leer phishingberichten herkennen met een quiz.\n// Categorie: Security\n\nconst state = {\n  project: 'Phishing-quiz',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Leer phishingberichten herkennen met een quiz.');\n  // Stap 1: Verzamel voorbeelden\n  // Stap 2: Stel een vraag\n  // Stap 3: Toon uitleg\n  // Stap 4: Houd de score bij\n  // Stap 5: Voeg een leermoment toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Houd de score bij",
        "text": "Tel goede antwoorden en toon een eindscore.",
        "code": "// Stap 4: Houd de score bij\n// Phishing-quiz\n// Leer phishingberichten herkennen met een quiz.\n// Categorie: Security\n\nconst state = {\n  project: 'Phishing-quiz',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Leer phishingberichten herkennen met een quiz.');\n  // Stap 1: Verzamel voorbeelden\n  // Stap 2: Stel een vraag\n  // Stap 3: Toon uitleg\n  // Stap 4: Houd de score bij\n  // Stap 5: Voeg een leermoment toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een leermoment toe",
        "text": "Bespreek één regel die altijd helpt.",
        "code": "// Stap 5: Voeg een leermoment toe\n// Phishing-quiz\n// Leer phishingberichten herkennen met een quiz.\n// Categorie: Security\n\nconst state = {\n  project: 'Phishing-quiz',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Leer phishingberichten herkennen met een quiz.');\n  // Stap 1: Verzamel voorbeelden\n  // Stap 2: Stel een vraag\n  // Stap 3: Toon uitleg\n  // Stap 4: Houd de score bij\n  // Stap 5: Voeg een leermoment toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik geen echte e-mailadressen of namen.",
      "Voeg berichten toe die juist betrouwbaar lijken."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "wachtwoordbeleid",
    "title": "Wachtwoordbeleid controleren",
    "emoji": "📋",
    "category": "Security",
    "level": "Gemiddeld",
    "time": "50 min",
    "summary": "Controleer een lijst wachtwoorden tegen een beleid.",
    "description": "Je leest wachtwoorden in, controleert regels en schrijft een rapport. Je leert veilig omgaan met gevoelige invoer en duidelijke foutmeldingen.",
    "learn": [
      "validatie",
      "lijsten",
      "rapport",
      "security"
    ],
    "steps": [
      {
        "title": "Definieer het beleid",
        "text": "Maak de regels expliciet en testbaar.",
        "code": "// Stap 1: Definieer het beleid\n// Wachtwoordbeleid controleren\n// Controleer een lijst wachtwoorden tegen een beleid.\n// Categorie: Security"
      },
      {
        "title": "Controleer één wachtwoord",
        "text": "Toon welke regels niet kloppen.",
        "code": "// Stap 2: Controleer één wachtwoord\n// Wachtwoordbeleid controleren\n// Controleer een lijst wachtwoorden tegen een beleid.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordbeleid controleren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Verwerk een lijst",
        "text": "Lees nooit wachtwoorden uit een bestand dat je gaat delen.",
        "code": "// Stap 3: Verwerk een lijst\n// Wachtwoordbeleid controleren\n// Controleer een lijst wachtwoorden tegen een beleid.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordbeleid controleren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Controleer een lijst wachtwoorden tegen een beleid.');\n  // Stap 1: Definieer het beleid\n  // Stap 2: Controleer één wachtwoord\n  // Stap 3: Verwerk een lijst\n  // Stap 4: Tel de resultaten\n  // Stap 5: Geef geen wachtwoord terug\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Tel de resultaten",
        "text": "Een samenvatting maakt het rapport bruikbaar.",
        "code": "// Stap 4: Tel de resultaten\n// Wachtwoordbeleid controleren\n// Controleer een lijst wachtwoorden tegen een beleid.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordbeleid controleren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Controleer een lijst wachtwoorden tegen een beleid.');\n  // Stap 1: Definieer het beleid\n  // Stap 2: Controleer één wachtwoord\n  // Stap 3: Verwerk een lijst\n  // Stap 4: Tel de resultaten\n  // Stap 5: Geef geen wachtwoord terug\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Geef geen wachtwoord terug",
        "text": "Print nooit het wachtwoord zelf in een log.",
        "code": "// Stap 5: Geef geen wachtwoord terug\n// Wachtwoordbeleid controleren\n// Controleer een lijst wachtwoorden tegen een beleid.\n// Categorie: Security\n\nconst state = {\n  project: 'Wachtwoordbeleid controleren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Controleer een lijst wachtwoorden tegen een beleid.');\n  // Stap 1: Definieer het beleid\n  // Stap 2: Controleer één wachtwoord\n  // Stap 3: Verwerk een lijst\n  // Stap 4: Tel de resultaten\n  // Stap 5: Geef geen wachtwoord terug\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik verzonnen testwachtwoorden.",
      "Een wachtwoordbeleid alleen is niet genoeg; gebruik ook een wachtwoordmanager."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "sleutel-uitwisseling",
    "title": "Sleutel uitwisselen",
    "emoji": "🤝",
    "category": "Security",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Simuleer Diffie-Hellman met kleine getallen.",
    "description": "Je leert hoe twee partijen een gedeelde sleutel kunnen maken zonder die over het netwerk te sturen. Je gebruikt machtsverheffing modulo een priemgetal.",
    "learn": [
      "modulo",
      "priemgetallen",
      "encryptie",
      "wiskunde"
    ],
    "steps": [
      {
        "title": "Kies publieke waarden",
        "text": "Een priemgetal en een grondtal mogen openbaar zijn.",
        "code": "// Stap 1: Kies publieke waarden\n// Sleutel uitwisselen\n// Simuleer Diffie-Hellman met kleine getallen.\n// Categorie: Security"
      },
      {
        "title": "Kies privésleutels",
        "text": "Alice en Bob houden hun eigen getal geheim.",
        "code": "// Stap 2: Kies privésleutels\n// Sleutel uitwisselen\n// Simuleer Diffie-Hellman met kleine getallen.\n// Categorie: Security\n\nconst state = {\n  project: 'Sleutel uitwisselen',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken de publieke sleutels",
        "text": "Stuur alleen deze waarden over het netwerk.",
        "code": "// Stap 3: Bereken de publieke sleutels\n// Sleutel uitwisselen\n// Simuleer Diffie-Hellman met kleine getallen.\n// Categorie: Security\n\nconst state = {\n  project: 'Sleutel uitwisselen',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer Diffie-Hellman met kleine getallen.');\n  // Stap 1: Kies publieke waarden\n  // Stap 2: Kies privésleutels\n  // Stap 3: Bereken de publieke sleutels\n  // Stap 4: Bereken de gedeelde sleutel\n  // Stap 5: Maak het groter\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bereken de gedeelde sleutel",
        "text": "Beide partijen komen op hetzelfde getal uit.",
        "code": "// Stap 4: Bereken de gedeelde sleutel\n// Sleutel uitwisselen\n// Simuleer Diffie-Hellman met kleine getallen.\n// Categorie: Security\n\nconst state = {\n  project: 'Sleutel uitwisselen',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer Diffie-Hellman met kleine getallen.');\n  // Stap 1: Kies publieke waarden\n  // Stap 2: Kies privésleutels\n  // Stap 3: Bereken de publieke sleutels\n  // Stap 4: Bereken de gedeelde sleutel\n  // Stap 5: Maak het groter\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak het groter",
        "text": "Kleine getallen zijn makkelijk te kraken; echte systemen gebruiken enorme priemgetallen.",
        "code": "// Stap 5: Maak het groter\n// Sleutel uitwisselen\n// Simuleer Diffie-Hellman met kleine getallen.\n// Categorie: Security\n\nconst state = {\n  project: 'Sleutel uitwisselen',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer Diffie-Hellman met kleine getallen.');\n  // Stap 1: Kies publieke waarden\n  // Stap 2: Kies privésleutels\n  // Stap 3: Bereken de publieke sleutels\n  // Stap 4: Bereken de gedeelde sleutel\n  // Stap 5: Maak het groter\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Laat zien dat een meeluisteraar de publieke waarden ziet maar de geheimen niet.",
      "Gebruik geen zelfgemaakte crypto in echte toepassingen."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "log-analyse",
    "title": "Verdachte logins vinden",
    "emoji": "🕵️",
    "category": "Security",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Analyseer een logbestand op mislukte inlogpogingen.",
    "description": "Je leert logregels parseren, tellen per IP en een eenvoudige drempel instellen. Dit is een eerste stap richting security monitoring.",
    "learn": [
      "bestanden",
      "object",
      "parsen",
      "security"
    ],
    "steps": [
      {
        "title": "Maak testlogregels",
        "text": "Gebruik verzonnen regels met tijd, IP en resultaat.",
        "code": "// Stap 1: Maak testlogregels\n// Verdachte logins vinden\n// Analyseer een logbestand op mislukte inlogpogingen.\n// Categorie: Security"
      },
      {
        "title": "Tel mislukte pogingen per IP",
        "text": "Splits de regel en gebruik een dictionary als teller.",
        "code": "// Stap 2: Tel mislukte pogingen per IP\n// Verdachte logins vinden\n// Analyseer een logbestand op mislukte inlogpogingen.\n// Categorie: Security\n\nconst state = {\n  project: 'Verdachte logins vinden',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Stel een drempel in",
        "text": "Meld alleen IP's met drie of meer mislukte pogingen.",
        "code": "// Stap 3: Stel een drempel in\n// Verdachte logins vinden\n// Analyseer een logbestand op mislukte inlogpogingen.\n// Categorie: Security\n\nconst state = {\n  project: 'Verdachte logins vinden',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer een logbestand op mislukte inlogpogingen.');\n  // Stap 1: Maak testlogregels\n  // Stap 2: Tel mislukte pogingen per IP\n  // Stap 3: Stel een drempel in\n  // Stap 4: Lees een echt bestand\n  // Stap 5: Maak een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Lees een echt bestand",
        "text": "Gebruik foutenafhandeling voor regels die niet het verwachte formaat hebben.",
        "code": "// Stap 4: Lees een echt bestand\n// Verdachte logins vinden\n// Analyseer een logbestand op mislukte inlogpogingen.\n// Categorie: Security\n\nconst state = {\n  project: 'Verdachte logins vinden',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer een logbestand op mislukte inlogpogingen.');\n  // Stap 1: Maak testlogregels\n  // Stap 2: Tel mislukte pogingen per IP\n  // Stap 3: Stel een drempel in\n  // Stap 4: Lees een echt bestand\n  // Stap 5: Maak een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een rapport",
        "text": "Sorteer op aantal pogingen en toon de top.",
        "code": "// Stap 5: Maak een rapport\n// Verdachte logins vinden\n// Analyseer een logbestand op mislukte inlogpogingen.\n// Categorie: Security\n\nconst state = {\n  project: 'Verdachte logins vinden',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer een logbestand op mislukte inlogpogingen.');\n  // Stap 1: Maak testlogregels\n  // Stap 2: Tel mislukte pogingen per IP\n  // Stap 3: Stel een drempel in\n  // Stap 4: Lees een echt bestand\n  // Stap 5: Maak een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik alleen je eigen testlogs of geanonimiseerde data.",
      "Een hoog aantal mislukte logins kan ook een gebruiker zijn die zijn wachtwoord vergeet."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "rekenmachine-gui",
    "title": "Rekenmachine met venster",
    "emoji": "🧮",
    "category": "GUI",
    "level": "Beginner",
    "time": "60 min",
    "summary": "Bouw een echte rekenmachine met knoppen en een scherm.",
    "description": "Je maakt met HTML en JavaScript een venster met een invoerveld en knoppen. Je leert widgets plaatsen, klikken afhandelen en rekenen met invoer.",
    "learn": [
      "HTML en JavaScript",
      "grid",
      "lambda",
      "functies"
    ],
    "steps": [
      {
        "title": "Maak het venster",
        "text": "HTML en JavaScript zit standaard bij JavaScript. Maak eerst een venster met een titel en een invoerveld.",
        "code": "// Stap 1: Maak het venster\n// Rekenmachine met venster\n// Bouw een echte rekenmachine met knoppen en een scherm.\n// Categorie: GUI"
      },
      {
        "title": "Voeg knoppen toe",
        "text": "Een grid met rijen en kolommen houdt de knoppen netjes uitgelijnd.",
        "code": "// Stap 2: Voeg knoppen toe\n// Rekenmachine met venster\n// Bouw een echte rekenmachine met knoppen en een scherm.\n// Categorie: GUI\n\nconst state = {\n  project: 'Rekenmachine met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken het resultaat",
        "text": "eval is hier alleen veilig omdat je zelf de invoer via knoppen beperkt. Controleer de tekens extra.",
        "code": "// Stap 3: Bereken het resultaat\n// Rekenmachine met venster\n// Bouw een echte rekenmachine met knoppen en een scherm.\n// Categorie: GUI\n\nconst state = {\n  project: 'Rekenmachine met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een echte rekenmachine met knoppen en een scherm.');\n  // Stap 1: Maak het venster\n  // Stap 2: Voeg knoppen toe\n  // Stap 3: Bereken het resultaat\n  // Stap 4: Maak het venster schaalbaar\n  // Stap 5: Voeg een wis-knop toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak het venster schaalbaar",
        "text": "Met weight krijgen rijen en kolommen dezelfde ruimte.",
        "code": "// Stap 4: Maak het venster schaalbaar\n// Rekenmachine met venster\n// Bouw een echte rekenmachine met knoppen en een scherm.\n// Categorie: GUI\n\nconst state = {\n  project: 'Rekenmachine met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een echte rekenmachine met knoppen en een scherm.');\n  // Stap 1: Maak het venster\n  // Stap 2: Voeg knoppen toe\n  // Stap 3: Bereken het resultaat\n  // Stap 4: Maak het venster schaalbaar\n  // Stap 5: Voeg een wis-knop toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een wis-knop toe",
        "text": "Een extra knop maakt de rekenmachine bruikbaar.",
        "code": "// Stap 5: Voeg een wis-knop toe\n// Rekenmachine met venster\n// Bouw een echte rekenmachine met knoppen en een scherm.\n// Categorie: GUI\n\nconst state = {\n  project: 'Rekenmachine met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een echte rekenmachine met knoppen en een scherm.');\n  // Stap 1: Maak het venster\n  // Stap 2: Voeg knoppen toe\n  // Stap 3: Bereken het resultaat\n  // Stap 4: Maak het venster schaalbaar\n  // Stap 5: Voeg een wis-knop toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik nooit eval op vrije tekst van een gebruiker.",
      "Test ook delen door nul en meerdere punten."
    ],
    "next": [
      "pomodoro-timer",
      "todo-gui"
    ],
    "custom": false
  },
  {
    "id": "todo-gui",
    "title": "Takenlijst met venster",
    "emoji": "📝",
    "category": "GUI",
    "level": "Beginner",
    "time": "50 min",
    "summary": "Maak een takenlijst die je met knoppen beheert.",
    "description": "Je leert een Listbox, Entry en knoppen combineren. Je voegt taken toe, verwijdert ze en vinkt ze af.",
    "learn": [
      "HTML en JavaScript",
      "listbox",
      "entry",
      "events"
    ],
    "steps": [
      {
        "title": "Bouw de basis",
        "text": "Een invoerveld, een lijst en drie knoppen vormen de hele app.",
        "code": "// Stap 1: Bouw de basis\n// Takenlijst met venster\n// Maak een takenlijst die je met knoppen beheert.\n// Categorie: GUI"
      },
      {
        "title": "Voeg een taak toe",
        "text": "Lees de invoer, controleer op lege tekst en wis daarna het veld.",
        "code": "// Stap 2: Voeg een taak toe\n// Takenlijst met venster\n// Maak een takenlijst die je met knoppen beheert.\n// Categorie: GUI\n\nconst state = {\n  project: 'Takenlijst met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Verwijder de selectie",
        "text": "Met curselection weet je welk item geselecteerd is.",
        "code": "// Stap 3: Verwijder de selectie\n// Takenlijst met venster\n// Maak een takenlijst die je met knoppen beheert.\n// Categorie: GUI\n\nconst state = {\n  project: 'Takenlijst met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een takenlijst die je met knoppen beheert.');\n  // Stap 1: Bouw de basis\n  // Stap 2: Voeg een taak toe\n  // Stap 3: Verwijder de selectie\n  // Stap 4: Markeer als klaar\n  // Stap 5: Bewaar de taken\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Markeer als klaar",
        "text": "Een prefix in de lijst is genoeg voor een eerste versie.",
        "code": "// Stap 4: Markeer als klaar\n// Takenlijst met venster\n// Maak een takenlijst die je met knoppen beheert.\n// Categorie: GUI\n\nconst state = {\n  project: 'Takenlijst met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een takenlijst die je met knoppen beheert.');\n  // Stap 1: Bouw de basis\n  // Stap 2: Voeg een taak toe\n  // Stap 3: Verwijder de selectie\n  // Stap 4: Markeer als klaar\n  // Stap 5: Bewaar de taken\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Bewaar de taken",
        "text": "Sla de lijst op in een tekstbestand en lees hem bij het starten.",
        "code": "// Stap 5: Bewaar de taken\n// Takenlijst met venster\n// Maak een takenlijst die je met knoppen beheert.\n// Categorie: GUI\n\nconst state = {\n  project: 'Takenlijst met venster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een takenlijst die je met knoppen beheert.');\n  // Stap 1: Bouw de basis\n  // Stap 2: Voeg een taak toe\n  // Stap 3: Verwijder de selectie\n  // Stap 4: Markeer als klaar\n  // Stap 5: Bewaar de taken\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met een lege invoer en een lege lijst.",
      "Gebruik een checkbox of prefix voor afgeronde taken."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "klok-gui",
    "title": "Digitale klok",
    "emoji": "🕰️",
    "category": "GUI",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Toon de live tijd in een eigen venster.",
    "description": "Je leert hoe je een GUI elke seconde laat verversen met setTimeout(). Je maakt een digitale klok met datum.",
    "learn": [
      "HTML en JavaScript",
      "after",
      "datetime",
      "labels"
    ],
    "steps": [
      {
        "title": "Maak een groot label",
        "text": "Een Label met een groot lettertype is het hele scherm.",
        "code": "// Stap 1: Maak een groot label\n// Digitale klok\n// Toon de live tijd in een eigen venster.\n// Categorie: GUI"
      },
      {
        "title": "Toon de tijd",
        "text": "strftime maakt een nette tijdsnotatie.",
        "code": "// Stap 2: Toon de tijd\n// Digitale klok\n// Toon de live tijd in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Digitale klok',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg de datum toe",
        "text": "Een tweede label toont de datum in het Nederlands.",
        "code": "// Stap 3: Voeg de datum toe\n// Digitale klok\n// Toon de live tijd in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Digitale klok',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon de live tijd in een eigen venster.');\n  // Stap 1: Maak een groot label\n  // Stap 2: Toon de tijd\n  // Stap 3: Voeg de datum toe\n  // Stap 4: Maak het scherm altijd bovenaan\n  // Stap 5: Voeg een stopknop toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak het scherm altijd bovenaan",
        "text": "Een optionele instelling die handig is tijdens het leren.",
        "code": "// Stap 4: Maak het scherm altijd bovenaan\n// Digitale klok\n// Toon de live tijd in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Digitale klok',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon de live tijd in een eigen venster.');\n  // Stap 1: Maak een groot label\n  // Stap 2: Toon de tijd\n  // Stap 3: Voeg de datum toe\n  // Stap 4: Maak het scherm altijd bovenaan\n  // Stap 5: Voeg een stopknop toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een stopknop toe",
        "text": "Met een vlag kun je de updates netjes stoppen.",
        "code": "// Stap 5: Voeg een stopknop toe\n// Digitale klok\n// Toon de live tijd in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Digitale klok',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon de live tijd in een eigen venster.');\n  // Stap 1: Maak een groot label\n  // Stap 2: Toon de tijd\n  // Stap 3: Voeg de datum toe\n  // Stap 4: Maak het scherm altijd bovenaan\n  // Stap 5: Voeg een stopknop toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik after() in plaats van time.sleep in een GUI.",
      "Test de klok na middernacht niet handmatig; vertrouw op datetime."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "weer-gui",
    "title": "Weervenster",
    "emoji": "🌤️",
    "category": "GUI",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Haal het weer op en toon het in een eigen venster.",
    "description": "Je combineert HTML en JavaScript met requests. Je leert een API aanroepen, JSON lezen en het resultaat netjes tonen.",
    "learn": [
      "HTML en JavaScript",
      "requests",
      "json",
      "threading"
    ],
    "steps": [
      {
        "title": "Bouw het venster",
        "text": "Een titel, een knop en een tekstvak zijn genoeg.",
        "code": "// Stap 1: Bouw het venster\n// Weervenster\n// Haal het weer op en toon het in een eigen venster.\n// Categorie: GUI"
      },
      {
        "title": "Haal de gegevens op",
        "text": "Open-Meteo heeft geen sleutel nodig. Gebruik een korte time-out.",
        "code": "// Stap 2: Haal de gegevens op\n// Weervenster\n// Haal het weer op en toon het in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Weervenster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Werk de labels bij",
        "text": "Doe het netwerkverzoek in een thread, anders bevriest het venster.",
        "code": "// Stap 3: Werk de labels bij\n// Weervenster\n// Haal het weer op en toon het in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Weervenster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Haal het weer op en toon het in een eigen venster.');\n  // Stap 1: Bouw het venster\n  // Stap 2: Haal de gegevens op\n  // Stap 3: Werk de labels bij\n  // Stap 4: Koppel de knop\n  // Stap 5: Toon de laatste update\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Koppel de knop",
        "text": "Een knop start het vernieuwen.",
        "code": "// Stap 4: Koppel de knop\n// Weervenster\n// Haal het weer op en toon het in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Weervenster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Haal het weer op en toon het in een eigen venster.');\n  // Stap 1: Bouw het venster\n  // Stap 2: Haal de gegevens op\n  // Stap 3: Werk de labels bij\n  // Stap 4: Koppel de knop\n  // Stap 5: Toon de laatste update\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon de laatste update",
        "text": "Een tijdstempel maakt de gegevens betrouwbaarder.",
        "code": "// Stap 5: Toon de laatste update\n// Weervenster\n// Haal het weer op en toon het in een eigen venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Weervenster',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Haal het weer op en toon het in een eigen venster.');\n  // Stap 1: Bouw het venster\n  // Stap 2: Haal de gegevens op\n  // Stap 3: Werk de labels bij\n  // Stap 4: Koppel de knop\n  // Stap 5: Toon de laatste update\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de foutmelding door de URL tijdelijk fout te typen.",
      "Roep een API niet bij elke toetsaanslag aan."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "tekst-editor",
    "title": "Kleine tekstverwerker",
    "emoji": "📄",
    "category": "GUI",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Maak een editor met openen, opslaan en een menubalk.",
    "description": "Je leert een Text-widget, menu's en bestandsdialogen gebruiken. Dit is een echte desktop-app in miniatuur.",
    "learn": [
      "HTML en JavaScript",
      "text",
      "filedialog",
      "menu"
    ],
    "steps": [
      {
        "title": "Maak het tekstvak",
        "text": "Een Text-widget vult het venster en groeit mee.",
        "code": "// Stap 1: Maak het tekstvak\n// Kleine tekstverwerker\n// Maak een editor met openen, opslaan en een menubalk.\n// Categorie: GUI"
      },
      {
        "title": "Open een bestand",
        "text": "filedialog vraagt de gebruiker om een bestand.",
        "code": "// Stap 2: Open een bestand\n// Kleine tekstverwerker\n// Maak een editor met openen, opslaan en een menubalk.\n// Categorie: GUI\n\nconst state = {\n  project: 'Kleine tekstverwerker',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Sla het bestand op",
        "text": "Vraag een pad en schrijf de inhoud weg.",
        "code": "// Stap 3: Sla het bestand op\n// Kleine tekstverwerker\n// Maak een editor met openen, opslaan en een menubalk.\n// Categorie: GUI\n\nconst state = {\n  project: 'Kleine tekstverwerker',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een editor met openen, opslaan en een menubalk.');\n  // Stap 1: Maak het tekstvak\n  // Stap 2: Open een bestand\n  // Stap 3: Sla het bestand op\n  // Stap 4: Voeg een menubalk toe\n  // Stap 5: Waarschuw bij sluiten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voeg een menubalk toe",
        "text": "Menu's houden de app overzichtelijk.",
        "code": "// Stap 4: Voeg een menubalk toe\n// Kleine tekstverwerker\n// Maak een editor met openen, opslaan en een menubalk.\n// Categorie: GUI\n\nconst state = {\n  project: 'Kleine tekstverwerker',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een editor met openen, opslaan en een menubalk.');\n  // Stap 1: Maak het tekstvak\n  // Stap 2: Open een bestand\n  // Stap 3: Sla het bestand op\n  // Stap 4: Voeg een menubalk toe\n  // Stap 5: Waarschuw bij sluiten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Waarschuw bij sluiten",
        "text": "Voorkom dat iemand per ongeluk werk verliest.",
        "code": "// Stap 5: Waarschuw bij sluiten\n// Kleine tekstverwerker\n// Maak een editor met openen, opslaan en een menubalk.\n// Categorie: GUI\n\nconst state = {\n  project: 'Kleine tekstverwerker',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een editor met openen, opslaan en een menubalk.');\n  // Stap 1: Maak het tekstvak\n  // Stap 2: Open een bestand\n  // Stap 3: Sla het bestand op\n  // Stap 4: Voeg een menubalk toe\n  // Stap 5: Waarschuw bij sluiten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met een bestand met emoji's en Nederlandse tekens.",
      "Gebruik utf-8 bij lezen en schrijven."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "fotoviewer",
    "title": "Fotoviewer",
    "emoji": "🖼️",
    "category": "GUI",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Bekijk afbeeldingen uit een map met een volgende-knop.",
    "description": "Je leert Canvas gebruiken om afbeeldingen te schalen, en je bouwt een eenvoudige gallerij met navigatie.",
    "learn": [
      "HTML en JavaScript",
      "Canvas",
      "afbeeldingen",
      "navigatie"
    ],
    "steps": [
      {
        "title": "Installeer Canvas",
        "text": "Canvas is de standaardbibliotheek voor afbeeldingen in JavaScript.",
        "code": "// Stap 1: Installeer Canvas\n// Fotoviewer\n// Bekijk afbeeldingen uit een map met een volgende-knop.\n// Categorie: GUI"
      },
      {
        "title": "Laad een afbeelding",
        "text": "ImageTk maakt van een afbeelding een widget die HTML en JavaScript begrijpt.",
        "code": "// Stap 2: Laad een afbeelding\n// Fotoviewer\n// Bekijk afbeeldingen uit een map met een volgende-knop.\n// Categorie: GUI\n\nconst state = {\n  project: 'Fotoviewer',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Lees een hele map",
        "text": "Sorteer de bestanden zodat de volgorde voorspelbaar is.",
        "code": "// Stap 3: Lees een hele map\n// Fotoviewer\n// Bekijk afbeeldingen uit een map met een volgende-knop.\n// Categorie: GUI\n\nconst state = {\n  project: 'Fotoviewer',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bekijk afbeeldingen uit een map met een volgende-knop.');\n  // Stap 1: Installeer Canvas\n  // Stap 2: Laad een afbeelding\n  // Stap 3: Lees een hele map\n  // Stap 4: Toon de volgende foto\n  // Stap 5: Toon de bestandsnaam\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon de volgende foto",
        "text": "Verhoog de index en houd hem binnen de lijst.",
        "code": "// Stap 4: Toon de volgende foto\n// Fotoviewer\n// Bekijk afbeeldingen uit een map met een volgende-knop.\n// Categorie: GUI\n\nconst state = {\n  project: 'Fotoviewer',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bekijk afbeeldingen uit een map met een volgende-knop.');\n  // Stap 1: Installeer Canvas\n  // Stap 2: Laad een afbeelding\n  // Stap 3: Lees een hele map\n  // Stap 4: Toon de volgende foto\n  // Stap 5: Toon de bestandsnaam\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon de bestandsnaam",
        "text": "Een label met de naam maakt de viewer af.",
        "code": "// Stap 5: Toon de bestandsnaam\n// Fotoviewer\n// Bekijk afbeeldingen uit een map met een volgende-knop.\n// Categorie: GUI\n\nconst state = {\n  project: 'Fotoviewer',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bekijk afbeeldingen uit een map met een volgende-knop.');\n  // Stap 1: Installeer Canvas\n  // Stap 2: Laad een afbeelding\n  // Stap 3: Lees een hele map\n  // Stap 4: Toon de volgende foto\n  // Stap 5: Toon de bestandsnaam\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met één afbeelding en met een lege map.",
      "Bewaar een verwijzing naar PhotoImage, anders verdwijnt de afbeelding."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "boodschappen-gui",
    "title": "Boodschappenlijst",
    "emoji": "🛒",
    "category": "GUI",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Maak een boodschappenlijst met aantallen en een totaal.",
    "description": "Je leert invoervelden combineren en een lijst met prijzen bijhouden. Je oefent met floats en nette bedragen.",
    "learn": [
      "HTML en JavaScript",
      "floats",
      "lijsten",
      "formatteren"
    ],
    "steps": [
      {
        "title": "Maak de velden",
        "text": "Naam, aantal en prijs krijgen elk een eigen invoerveld.",
        "code": "// Stap 1: Maak de velden\n// Boodschappenlijst\n// Maak een boodschappenlijst met aantallen en een totaal.\n// Categorie: GUI"
      },
      {
        "title": "Voeg een product toe",
        "text": "Zet de invoer om naar een getal en toon een regel.",
        "code": "// Stap 2: Voeg een product toe\n// Boodschappenlijst\n// Maak een boodschappenlijst met aantallen en een totaal.\n// Categorie: GUI\n\nconst state = {\n  project: 'Boodschappenlijst',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken het totaal",
        "text": "Loop door de regels en tel de bedragen op.",
        "code": "// Stap 3: Bereken het totaal\n// Boodschappenlijst\n// Maak een boodschappenlijst met aantallen en een totaal.\n// Categorie: GUI\n\nconst state = {\n  project: 'Boodschappenlijst',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een boodschappenlijst met aantallen en een totaal.');\n  // Stap 1: Maak de velden\n  // Stap 2: Voeg een product toe\n  // Stap 3: Bereken het totaal\n  // Stap 4: Maak het overzicht af\n  // Stap 5: Valideer de prijs\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak het overzicht af",
        "text": "Een totaal-label en een wis-knop ronden de app af.",
        "code": "// Stap 4: Maak het overzicht af\n// Boodschappenlijst\n// Maak een boodschappenlijst met aantallen en een totaal.\n// Categorie: GUI\n\nconst state = {\n  project: 'Boodschappenlijst',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een boodschappenlijst met aantallen en een totaal.');\n  // Stap 1: Maak de velden\n  // Stap 2: Voeg een product toe\n  // Stap 3: Bereken het totaal\n  // Stap 4: Maak het overzicht af\n  // Stap 5: Valideer de prijs\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Valideer de prijs",
        "text": "Ondersteun zowel 1,50 als 1.50.",
        "code": "// Stap 5: Valideer de prijs\n// Boodschappenlijst\n// Maak een boodschappenlijst met aantallen en een totaal.\n// Categorie: GUI\n\nconst state = {\n  project: 'Boodschappenlijst',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een boodschappenlijst met aantallen en een totaal.');\n  // Stap 1: Maak de velden\n  // Stap 2: Voeg een product toe\n  // Stap 3: Bereken het totaal\n  // Stap 4: Maak het overzicht af\n  // Stap 5: Valideer de prijs\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met een leeg veld en met tekst in het prijsveld.",
      "Rond bedragen pas op het einde af."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "quiz-gui",
    "title": "Quiz met knoppen",
    "emoji": "❓",
    "category": "GUI",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Bouw een quiz met meerkeuzevragen in een venster.",
    "description": "Je leert een vragenlijst doorlopen, knoppen hergebruiken en de score bijhouden zonder de app opnieuw te starten.",
    "learn": [
      "HTML en JavaScript",
      "lijsten",
      "state",
      "knoppen"
    ],
    "steps": [
      {
        "title": "Zet de vragen klaar",
        "text": "Elke vraag heeft tekst, opties en het juiste antwoord.",
        "code": "// Stap 1: Zet de vragen klaar\n// Quiz met knoppen\n// Bouw een quiz met meerkeuzevragen in een venster.\n// Categorie: GUI"
      },
      {
        "title": "Toon een vraag",
        "text": "Verwijder oude knoppen en maak nieuwe knoppen per optie.",
        "code": "// Stap 2: Toon een vraag\n// Quiz met knoppen\n// Bouw een quiz met meerkeuzevragen in een venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Quiz met knoppen',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Controleer het antwoord",
        "text": "Vergelijk de gekozen optie en ga verder.",
        "code": "// Stap 3: Controleer het antwoord\n// Quiz met knoppen\n// Bouw een quiz met meerkeuzevragen in een venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Quiz met knoppen',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een quiz met meerkeuzevragen in een venster.');\n  // Stap 1: Zet de vragen klaar\n  // Stap 2: Toon een vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Toon het einde\n  // Stap 5: Start de quiz\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon het einde",
        "text": "Laat de score zien en bied opnieuw beginnen aan.",
        "code": "// Stap 4: Toon het einde\n// Quiz met knoppen\n// Bouw een quiz met meerkeuzevragen in een venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Quiz met knoppen',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een quiz met meerkeuzevragen in een venster.');\n  // Stap 1: Zet de vragen klaar\n  // Stap 2: Toon een vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Toon het einde\n  // Stap 5: Start de quiz\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Start de quiz",
        "text": "Roep de eerste vraag aan voordat mainloop begint.",
        "code": "// Stap 5: Start de quiz\n// Quiz met knoppen\n// Bouw een quiz met meerkeuzevragen in een venster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Quiz met knoppen',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een quiz met meerkeuzevragen in een venster.');\n  // Stap 1: Zet de vragen klaar\n  // Stap 2: Toon een vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Toon het einde\n  // Stap 5: Start de quiz\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met één vraag en met veel vragen.",
      "Gebruik een lambda met standaardargument voor de gekozen optie."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "pixel-tekenen",
    "title": "Pixel-tekenprogramma",
    "emoji": "🟦",
    "category": "GUI",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Teken pixel voor pixel op een raster.",
    "description": "Je leert een Canvas gebruiken, muisklikken omzetten naar vakjes en een palet maken. Je bouwt een mini-tekenprogramma.",
    "learn": [
      "HTML en JavaScript",
      "canvas",
      "muis",
      "raster"
    ],
    "steps": [
      {
        "title": "Maak een raster",
        "text": "Teken een grid van vierkanten op een Canvas.",
        "code": "// Stap 1: Maak een raster\n// Pixel-tekenprogramma\n// Teken pixel voor pixel op een raster.\n// Categorie: GUI"
      },
      {
        "title": "Kleur een vakje",
        "text": "Bereken het vakje op basis van de muispositie.",
        "code": "// Stap 2: Kleur een vakje\n// Pixel-tekenprogramma\n// Teken pixel voor pixel op een raster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Pixel-tekenprogramma',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Sleep om te tekenen",
        "text": "Koppel ook de muisbeweging terwijl de knop ingedrukt is.",
        "code": "// Stap 3: Sleep om te tekenen\n// Pixel-tekenprogramma\n// Teken pixel voor pixel op een raster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Pixel-tekenprogramma',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken pixel voor pixel op een raster.');\n  // Stap 1: Maak een raster\n  // Stap 2: Kleur een vakje\n  // Stap 3: Sleep om te tekenen\n  // Stap 4: Voeg een palet toe\n  // Stap 5: Wis het canvas\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voeg een palet toe",
        "text": "Knoppen kiezen een kleur uit een kleine lijst.",
        "code": "// Stap 4: Voeg een palet toe\n// Pixel-tekenprogramma\n// Teken pixel voor pixel op een raster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Pixel-tekenprogramma',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken pixel voor pixel op een raster.');\n  // Stap 1: Maak een raster\n  // Stap 2: Kleur een vakje\n  // Stap 3: Sleep om te tekenen\n  // Stap 4: Voeg een palet toe\n  // Stap 5: Wis het canvas\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Wis het canvas",
        "text": "Een wis-knop maakt opnieuw beginnen mogelijk.",
        "code": "// Stap 5: Wis het canvas\n// Pixel-tekenprogramma\n// Teken pixel voor pixel op een raster.\n// Categorie: GUI\n\nconst state = {\n  project: 'Pixel-tekenprogramma',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken pixel voor pixel op een raster.');\n  // Stap 1: Maak een raster\n  // Stap 2: Kleur een vakje\n  // Stap 3: Sleep om te tekenen\n  // Stap 4: Voeg een palet toe\n  // Stap 5: Wis het canvas\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test op een hoge resolutie; gebruik vaste vakgroottes.",
      "Bewaar je tekening later als afbeelding met de canvas-postscript."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "systeem-dashboard",
    "title": "Systeemdashboard",
    "emoji": "📊",
    "category": "GUI",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Toon live je CPU, geheugen en schijfgebruik.",
    "description": "Je leert psutil gebruiken en een dashboard bouwen dat zichzelf elke seconde ververst. Je oefent met metingen en nette visualisaties.",
    "learn": [
      "psutil",
      "HTML en JavaScript",
      "metingen",
      "after"
    ],
    "steps": [
      {
        "title": "Installeer psutil",
        "text": "psutil leest systeeminformatie op Windows, macOS en Linux.",
        "code": "// Stap 1: Installeer psutil\n// Systeemdashboard\n// Toon live je CPU, geheugen en schijfgebruik.\n// Categorie: GUI"
      },
      {
        "title": "Lees de metingen",
        "text": "Vraag CPU en geheugen op en maak ze leesbaar.",
        "code": "// Stap 2: Lees de metingen\n// Systeemdashboard\n// Toon live je CPU, geheugen en schijfgebruik.\n// Categorie: GUI\n\nconst state = {\n  project: 'Systeemdashboard',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bouw de labels",
        "text": "Elke meting krijgt een label en een voortgangsbalk.",
        "code": "// Stap 3: Bouw de labels\n// Systeemdashboard\n// Toon live je CPU, geheugen en schijfgebruik.\n// Categorie: GUI\n\nconst state = {\n  project: 'Systeemdashboard',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon live je CPU, geheugen en schijfgebruik.');\n  // Stap 1: Installeer psutil\n  // Stap 2: Lees de metingen\n  // Stap 3: Bouw de labels\n  // Stap 4: Ververs elke seconde\n  // Stap 5: Maak een waarschuwing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Ververs elke seconde",
        "text": "setTimeout() houdt de GUI responsief.",
        "code": "// Stap 4: Ververs elke seconde\n// Systeemdashboard\n// Toon live je CPU, geheugen en schijfgebruik.\n// Categorie: GUI\n\nconst state = {\n  project: 'Systeemdashboard',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon live je CPU, geheugen en schijfgebruik.');\n  // Stap 1: Installeer psutil\n  // Stap 2: Lees de metingen\n  // Stap 3: Bouw de labels\n  // Stap 4: Ververs elke seconde\n  // Stap 5: Maak een waarschuwing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een waarschuwing",
        "text": "Kleur rood boven 85 procent.",
        "code": "// Stap 5: Maak een waarschuwing\n// Systeemdashboard\n// Toon live je CPU, geheugen en schijfgebruik.\n// Categorie: GUI\n\nconst state = {\n  project: 'Systeemdashboard',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Toon live je CPU, geheugen en schijfgebruik.');\n  // Stap 1: Installeer psutil\n  // Stap 2: Lees de metingen\n  // Stap 3: Bouw de labels\n  // Stap 4: Ververs elke seconde\n  // Stap 5: Maak een waarschuwing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik interval=None alleen na de eerste meting; anders krijg je 0.",
      "Test op je eigen computer, niet op een gedeelde server."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "turtle-schilderij",
    "title": "Turtle-schilderij",
    "emoji": "🐢",
    "category": "Kunst & Creatief",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Laat een schildpad een kleurrijk kunstwerk tekenen.",
    "description": "Je leert turtle gebruiken, lussen combineren en kleuren kiezen. Kleine veranderingen in de hoek geven compleet andere kunst.",
    "learn": [
      "turtle",
      "lussen",
      "kleuren",
      "random"
    ],
    "steps": [
      {
        "title": "Start turtle",
        "text": "Turtle opent een tekenvenster en tekent met een pen.",
        "code": "// Stap 1: Start turtle\n// Turtle-schilderij\n// Laat een schildpad een kleurrijk kunstwerk tekenen.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Teken een spiraal",
        "text": "Een lus met een steeds grotere stap maakt een spiraal.",
        "code": "// Stap 2: Teken een spiraal\n// Turtle-schilderij\n// Laat een schildpad een kleurrijk kunstwerk tekenen.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Turtle-schilderij',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg willekeur toe",
        "text": "Random maakt elk kunstwerk uniek.",
        "code": "// Stap 3: Voeg willekeur toe\n// Turtle-schilderij\n// Laat een schildpad een kleurrijk kunstwerk tekenen.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Turtle-schilderij',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een schildpad een kleurrijk kunstwerk tekenen.');\n  // Stap 1: Start turtle\n  // Stap 2: Teken een spiraal\n  // Stap 3: Voeg willekeur toe\n  // Stap 4: Bewaar het resultaat\n  // Stap 5: Experimenteer met kleuren\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bewaar het resultaat",
        "text": "Sla je kunstwerk op als afbeelding.",
        "code": "// Stap 4: Bewaar het resultaat\n// Turtle-schilderij\n// Laat een schildpad een kleurrijk kunstwerk tekenen.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Turtle-schilderij',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een schildpad een kleurrijk kunstwerk tekenen.');\n  // Stap 1: Start turtle\n  // Stap 2: Teken een spiraal\n  // Stap 3: Voeg willekeur toe\n  // Stap 4: Bewaar het resultaat\n  // Stap 5: Experimenteer met kleuren\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Experimenteer met kleuren",
        "text": "Gebruik een eigen palet in plaats van de standaardkleuren.",
        "code": "// Stap 5: Experimenteer met kleuren\n// Turtle-schilderij\n// Laat een schildpad een kleurrijk kunstwerk tekenen.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Turtle-schilderij',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een schildpad een kleurrijk kunstwerk tekenen.');\n  // Stap 1: Start turtle\n  // Stap 2: Teken een spiraal\n  // Stap 3: Voeg willekeur toe\n  // Stap 4: Bewaar het resultaat\n  // Stap 5: Experimenteer met kleuren\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Zet de snelheid op 0 voor grote tekeningen.",
      "Bewaar tussenversies met een screenshot voordat je verder experimenteert."
    ],
    "next": [
      "ascii-kunst",
      "kleurenpalet"
    ],
    "custom": false
  },
  {
    "id": "ascii-kunst",
    "title": "ASCII-kunst",
    "emoji": "🔤",
    "category": "Kunst & Creatief",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Maak letters en patronen met alleen teksttekens.",
    "description": "Je leert werken met tekst, lussen en eenvoudige vormen. Je bouwt een generator die tekst omzet naar een patroon.",
    "learn": [
      "strings",
      "lussen",
      "print",
      "tekst"
    ],
    "steps": [
      {
        "title": "Teken een driehoek",
        "text": "Een lus met een groeiend aantal sterren maakt een driehoek.",
        "code": "// Stap 1: Teken een driehoek\n// ASCII-kunst\n// Maak letters en patronen met alleen teksttekens.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Maak een tekstbanner",
        "text": "Herhaal elk teken en voeg een rand toe.",
        "code": "// Stap 2: Maak een tekstbanner\n// ASCII-kunst\n// Maak letters en patronen met alleen teksttekens.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'ASCII-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Lees tekst van de gebruiker",
        "text": "Gebruik een korte vraag en val terug op een standaardtekst.",
        "code": "// Stap 3: Lees tekst van de gebruiker\n// ASCII-kunst\n// Maak letters en patronen met alleen teksttekens.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'ASCII-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak letters en patronen met alleen teksttekens.');\n  // Stap 1: Teken een driehoek\n  // Stap 2: Maak een tekstbanner\n  // Stap 3: Lees tekst van de gebruiker\n  // Stap 4: Maak een patroon\n  // Stap 5: Bewaar je kunst\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een patroon",
        "text": "Combineer meerdere tekens tot een herhaalbaar motief.",
        "code": "// Stap 4: Maak een patroon\n// ASCII-kunst\n// Maak letters en patronen met alleen teksttekens.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'ASCII-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak letters en patronen met alleen teksttekens.');\n  // Stap 1: Teken een driehoek\n  // Stap 2: Maak een tekstbanner\n  // Stap 3: Lees tekst van de gebruiker\n  // Stap 4: Maak een patroon\n  // Stap 5: Bewaar je kunst\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Bewaar je kunst",
        "text": "Schrijf de uitvoer naar een tekstbestand.",
        "code": "// Stap 5: Bewaar je kunst\n// ASCII-kunst\n// Maak letters en patronen met alleen teksttekens.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'ASCII-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak letters en patronen met alleen teksttekens.');\n  // Stap 1: Teken een driehoek\n  // Stap 2: Maak een tekstbanner\n  // Stap 3: Lees tekst van de gebruiker\n  // Stap 4: Maak een patroon\n  // Stap 5: Bewaar je kunst\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met accenten en emoji's; niet elke console toont ze even breed.",
      "Gebruik een monospace-font voor het beste resultaat."
    ],
    "next": [
      "turtle-schilderij",
      "kleurenpalet"
    ],
    "custom": false
  },
  {
    "id": "kleurenpalet",
    "title": "Kleurenpalet-generator",
    "emoji": "🎨",
    "category": "Kunst & Creatief",
    "level": "Beginner",
    "time": "50 min",
    "summary": "Genereer mooie kleurenpaletten met hexcodes.",
    "description": "Je leert RGB en hexadecimaal omrekenen en harmonieuze kleuren maken. Je krijgt een palet dat je in elke website kunt gebruiken.",
    "learn": [
      "rgb",
      "hex",
      "random",
      "formatteren"
    ],
    "steps": [
      {
        "title": "Maak een hexkleur",
        "text": "Een hexcode bestaat uit drie paren: rood, groen en blauw.",
        "code": "// Stap 1: Maak een hexkleur\n// Kleurenpalet-generator\n// Genereer mooie kleurenpaletten met hexcodes.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Genereer een basiskleur",
        "text": "Kies willekeurige waarden tussen 0 en 255.",
        "code": "// Stap 2: Genereer een basiskleur\n// Kleurenpalet-generator\n// Genereer mooie kleurenpaletten met hexcodes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Kleurenpalet-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een palet",
        "text": "Verschuif de basiskleur per stap en houd de waarden binnen bereik.",
        "code": "// Stap 3: Maak een palet\n// Kleurenpalet-generator\n// Genereer mooie kleurenpaletten met hexcodes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Kleurenpalet-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer mooie kleurenpaletten met hexcodes.');\n  // Stap 1: Maak een hexkleur\n  // Stap 2: Genereer een basiskleur\n  // Stap 3: Maak een palet\n  // Stap 4: Toon het palet\n  // Stap 5: Sla het palet op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon het palet",
        "text": "Een blok met blokjes maakt het resultaat zichtbaar in de terminal.",
        "code": "// Stap 4: Toon het palet\n// Kleurenpalet-generator\n// Genereer mooie kleurenpaletten met hexcodes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Kleurenpalet-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer mooie kleurenpaletten met hexcodes.');\n  // Stap 1: Maak een hexkleur\n  // Stap 2: Genereer een basiskleur\n  // Stap 3: Maak een palet\n  // Stap 4: Toon het palet\n  // Stap 5: Sla het palet op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Sla het palet op",
        "text": "Bewaar de hexcodes in een tekstbestand.",
        "code": "// Stap 5: Sla het palet op\n// Kleurenpalet-generator\n// Genereer mooie kleurenpaletten met hexcodes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Kleurenpalet-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer mooie kleurenpaletten met hexcodes.');\n  // Stap 1: Maak een hexkleur\n  // Stap 2: Genereer een basiskleur\n  // Stap 3: Maak een palet\n  // Stap 4: Toon het palet\n  // Stap 5: Sla het palet op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test je palet op leesbaarheid: donkere tekst op lichte kleuren.",
      "Gebruik een vaste seed als je hetzelfde palet opnieuw wilt maken."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "mozaiek-maker",
    "title": "Mozaïek-maker",
    "emoji": "🧩",
    "category": "Kunst & Creatief",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Maak een mozaïek van gekleurde vierkantjes.",
    "description": "Je leert een grid opbouwen en kleuren kiezen op basis van een patroon. Je kunt het resultaat als SVG opslaan, zonder externe bibliotheek.",
    "learn": [
      "svg",
      "grid",
      "kleuren",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Kies een patroon",
        "text": "Een eenvoudige functie bepaalt de kleur per vakje.",
        "code": "// Stap 1: Kies een patroon\n// Mozaïek-maker\n// Maak een mozaïek van gekleurde vierkantjes.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Bouw de SVG",
        "text": "SVG is tekst en werkt in elke browser.",
        "code": "// Stap 2: Bouw de SVG\n// Mozaïek-maker\n// Maak een mozaïek van gekleurde vierkantjes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Mozaïek-maker',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Schrijf het bestand",
        "text": "Open het resultaat daarna in je browser.",
        "code": "// Stap 3: Schrijf het bestand\n// Mozaïek-maker\n// Maak een mozaïek van gekleurde vierkantjes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Mozaïek-maker',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een mozaïek van gekleurde vierkantjes.');\n  // Stap 1: Kies een patroon\n  // Stap 2: Bouw de SVG\n  // Stap 3: Schrijf het bestand\n  // Stap 4: Maak het interessanter\n  // Stap 5: Voeg een titel toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak het interessanter",
        "text": "Gebruik diagonalen en afstand tot het midden.",
        "code": "// Stap 4: Maak het interessanter\n// Mozaïek-maker\n// Maak een mozaïek van gekleurde vierkantjes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Mozaïek-maker',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een mozaïek van gekleurde vierkantjes.');\n  // Stap 1: Kies een patroon\n  // Stap 2: Bouw de SVG\n  // Stap 3: Schrijf het bestand\n  // Stap 4: Maak het interessanter\n  // Stap 5: Voeg een titel toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een titel toe",
        "text": "Met tekst in de SVG maak je er een poster van.",
        "code": "// Stap 5: Voeg een titel toe\n// Mozaïek-maker\n// Maak een mozaïek van gekleurde vierkantjes.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Mozaïek-maker',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een mozaïek van gekleurde vierkantjes.');\n  // Stap 1: Kies een patroon\n  // Stap 2: Bouw de SVG\n  // Stap 3: Schrijf het bestand\n  // Stap 4: Maak het interessanter\n  // Stap 5: Voeg een titel toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Open de SVG in Chrome of Edge om te controleren of hij klopt.",
      "Houd kleuren en groottes bovenaan als constanten."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "fractal-kunst",
    "title": "Fractal-kunst",
    "emoji": "🌀",
    "category": "Kunst & Creatief",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Teken de Mandelbrot-set als kleurrijke afbeelding.",
    "description": "Je leert complexe getallen, iteraties en pixels. Je schrijft een PPM-afbeelding zonder externe bibliotheken, of gebruikt Canvas.",
    "learn": [
      "complexe getallen",
      "iteratie",
      "pixels",
      "wiskunde"
    ],
    "steps": [
      {
        "title": "Test één punt",
        "text": "De Mandelbrot-set herhaalt z = z² + c en kijkt of z ontsnapt.",
        "code": "// Stap 1: Test één punt\n// Fractal-kunst\n// Teken de Mandelbrot-set als kleurrijke afbeelding.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Maak een kleur",
        "text": "Koppel het aantal iteraties aan een kleur.",
        "code": "// Stap 2: Maak een kleur\n// Fractal-kunst\n// Teken de Mandelbrot-set als kleurrijke afbeelding.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Fractal-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken een klein beeld",
        "text": "Een lus over pixels is genoeg voor een eerste versie.",
        "code": "// Stap 3: Bereken een klein beeld\n// Fractal-kunst\n// Teken de Mandelbrot-set als kleurrijke afbeelding.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Fractal-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken de Mandelbrot-set als kleurrijke afbeelding.');\n  // Stap 1: Test één punt\n  // Stap 2: Maak een kleur\n  // Stap 3: Bereken een klein beeld\n  // Stap 4: Schrijf een PPM-bestand\n  // Stap 5: Zoom in\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Schrijf een PPM-bestand",
        "text": "PPM is een simpel tekstformaat dat veel viewers openen.",
        "code": "// Stap 4: Schrijf een PPM-bestand\n// Fractal-kunst\n// Teken de Mandelbrot-set als kleurrijke afbeelding.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Fractal-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken de Mandelbrot-set als kleurrijke afbeelding.');\n  // Stap 1: Test één punt\n  // Stap 2: Maak een kleur\n  // Stap 3: Bereken een klein beeld\n  // Stap 4: Schrijf een PPM-bestand\n  // Stap 5: Zoom in\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Zoom in",
        "text": "Verklein het bereik rond een interessant punt.",
        "code": "// Stap 5: Zoom in\n// Fractal-kunst\n// Teken de Mandelbrot-set als kleurrijke afbeelding.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Fractal-kunst',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Teken de Mandelbrot-set als kleurrijke afbeelding.');\n  // Stap 1: Test één punt\n  // Stap 2: Maak een kleur\n  // Stap 3: Bereken een klein beeld\n  // Stap 4: Schrijf een PPM-bestand\n  // Stap 5: Zoom in\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Begin klein: 240 bij 160 pixels is snel genoeg.",
      "Verhoog het maximum aantal iteraties alleen als je meer detail nodig hebt."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "pixel-art-converter",
    "title": "Pixel-art converter",
    "emoji": "👾",
    "category": "Kunst & Creatief",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Zet een foto om naar pixel-art.",
    "description": "Je leert afbeeldingen verkleinen en kleuren versimpelen met Canvas. Het resultaat voelt als echte game-art.",
    "learn": [
      "Canvas",
      "afbeeldingen",
      "resize",
      "kleuren"
    ],
    "steps": [
      {
        "title": "Open de foto",
        "text": "Canvas leest bijna elk beeldformaat.",
        "code": "// Stap 1: Open de foto\n// Pixel-art converter\n// Zet een foto om naar pixel-art.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Verklein en vergroot",
        "text": "Eerst verkleinen en daarna met nearest-neighbor vergroten geeft harde pixels.",
        "code": "// Stap 2: Verklein en vergroot\n// Pixel-art converter\n// Zet een foto om naar pixel-art.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Pixel-art converter',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Beperk het aantal kleuren",
        "text": "Minder kleuren maken het resultaat grafischer.",
        "code": "// Stap 3: Beperk het aantal kleuren\n// Pixel-art converter\n// Zet een foto om naar pixel-art.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Pixel-art converter',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een foto om naar pixel-art.');\n  // Stap 1: Open de foto\n  // Stap 2: Verklein en vergroot\n  // Stap 3: Beperk het aantal kleuren\n  // Stap 4: Maak een poster\n  // Stap 5: Test verschillende groottes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een poster",
        "text": "Voeg een achtergrond en rand toe met ImageOps.",
        "code": "// Stap 4: Maak een poster\n// Pixel-art converter\n// Zet een foto om naar pixel-art.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Pixel-art converter',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een foto om naar pixel-art.');\n  // Stap 1: Open de foto\n  // Stap 2: Verklein en vergroot\n  // Stap 3: Beperk het aantal kleuren\n  // Stap 4: Maak een poster\n  // Stap 5: Test verschillende groottes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test verschillende groottes",
        "text": "Kleinere tussenstappen geven grovere pixels.",
        "code": "// Stap 5: Test verschillende groottes\n// Pixel-art converter\n// Zet een foto om naar pixel-art.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Pixel-art converter',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een foto om naar pixel-art.');\n  // Stap 1: Open de foto\n  // Stap 2: Verklein en vergroot\n  // Stap 3: Beperk het aantal kleuren\n  // Stap 4: Maak een poster\n  // Stap 5: Test verschillende groottes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik nearest-neighbor voor het vergroten, anders wordt het wazig.",
      "Test met een foto met duidelijke vormen."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "gedichten-generator",
    "title": "Gedichtengenerator",
    "emoji": "✒️",
    "category": "Kunst & Creatief",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Laat JavaScript grappige of mooie gedichten maken.",
    "description": "Je leert lijsten combineren en willekeurige keuzes maken. Met een kleine woordenschat maak je verrassend veel combinaties.",
    "learn": [
      "random",
      "lijsten",
      "strings",
      "creatief"
    ],
    "steps": [
      {
        "title": "Verzamel woorden",
        "text": "Gebruik drie lijsten met zelfstandige naamwoorden, werkwoorden en bijvoeglijke naamwoorden.",
        "code": "// Stap 1: Verzamel woorden\n// Gedichtengenerator\n// Laat JavaScript grappige of mooie gedichten maken.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Maak een regel",
        "text": "Kies één woord uit elke lijst.",
        "code": "// Stap 2: Maak een regel\n// Gedichtengenerator\n// Laat JavaScript grappige of mooie gedichten maken.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Gedichtengenerator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een gedicht",
        "text": "Combineer vier regels en houd ruimte voor een titel.",
        "code": "// Stap 3: Maak een gedicht\n// Gedichtengenerator\n// Laat JavaScript grappige of mooie gedichten maken.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Gedichtengenerator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript grappige of mooie gedichten maken.');\n  // Stap 1: Verzamel woorden\n  // Stap 2: Maak een regel\n  // Stap 3: Maak een gedicht\n  // Stap 4: Bewaar je gedicht\n  // Stap 5: Maak het persoonlijk\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bewaar je gedicht",
        "text": "Schrijf het resultaat naar een bestand.",
        "code": "// Stap 4: Bewaar je gedicht\n// Gedichtengenerator\n// Laat JavaScript grappige of mooie gedichten maken.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Gedichtengenerator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript grappige of mooie gedichten maken.');\n  // Stap 1: Verzamel woorden\n  // Stap 2: Maak een regel\n  // Stap 3: Maak een gedicht\n  // Stap 4: Bewaar je gedicht\n  // Stap 5: Maak het persoonlijk\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak het persoonlijk",
        "text": "Vraag de gebruiker om een thema en filter de woorden.",
        "code": "// Stap 5: Maak het persoonlijk\n// Gedichtengenerator\n// Laat JavaScript grappige of mooie gedichten maken.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Gedichtengenerator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript grappige of mooie gedichten maken.');\n  // Stap 1: Verzamel woorden\n  // Stap 2: Maak een regel\n  // Stap 3: Maak een gedicht\n  // Stap 4: Bewaar je gedicht\n  // Stap 5: Maak het persoonlijk\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Bewaar een paar favorieten; dat is goede inspiratie.",
      "Vermijd te veel bijvoeglijke naamwoorden achter elkaar."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "poster-generator",
    "title": "Poster-generator",
    "emoji": "🖼️",
    "category": "Kunst & Creatief",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Maak een poster met tekst en vormen als PNG.",
    "description": "Je leert Canvas gebruiken om tekst, rechthoeken en kleuren te combineren. Je bouwt een generator voor eenvoudige affiches.",
    "learn": [
      "Canvas",
      "tekst",
      "vormen",
      "png"
    ],
    "steps": [
      {
        "title": "Maak een canvas",
        "text": "Een leeg beeld met een achtergrondkleur is je poster.",
        "code": "// Stap 1: Maak een canvas\n// Poster-generator\n// Maak een poster met tekst en vormen als PNG.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Teken vormen",
        "text": "Rechthoeken en cirkels geven de poster ritme.",
        "code": "// Stap 2: Teken vormen\n// Poster-generator\n// Maak een poster met tekst en vormen als PNG.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Poster-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg tekst toe",
        "text": "Gebruik een systeemfont of een eigen TTF-bestand.",
        "code": "// Stap 3: Voeg tekst toe\n// Poster-generator\n// Maak een poster met tekst en vormen als PNG.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Poster-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een poster met tekst en vormen als PNG.');\n  // Stap 1: Maak een canvas\n  // Stap 2: Teken vormen\n  // Stap 3: Voeg tekst toe\n  // Stap 4: Sla de poster op\n  // Stap 5: Maak varianten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Sla de poster op",
        "text": "PNG is scherp en ondersteunt veel kleuren.",
        "code": "// Stap 4: Sla de poster op\n// Poster-generator\n// Maak een poster met tekst en vormen als PNG.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Poster-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een poster met tekst en vormen als PNG.');\n  // Stap 1: Maak een canvas\n  // Stap 2: Teken vormen\n  // Stap 3: Voeg tekst toe\n  // Stap 4: Sla de poster op\n  // Stap 5: Maak varianten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak varianten",
        "text": "Verander de kleuren en tekst per run.",
        "code": "// Stap 5: Maak varianten\n// Poster-generator\n// Maak een poster met tekst en vormen als PNG.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Poster-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een poster met tekst en vormen als PNG.');\n  // Stap 1: Maak een canvas\n  // Stap 2: Teken vormen\n  // Stap 3: Voeg tekst toe\n  // Stap 4: Sla de poster op\n  // Stap 5: Maak varianten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test of het font op je systeem bestaat; gebruik anders een pad naar een TTF-bestand.",
      "Houd tekst binnen de veilige marge van je poster."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "muziek-generator",
    "title": "Muziek-generator",
    "emoji": "🎵",
    "category": "Kunst & Creatief",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Schrijf een kort muziekstuk als WAV-bestand.",
    "description": "Je leert hoe geluid als getallen werkt: samples, frequenties en een WAV-header. Je genereert echte tonen zonder externe bibliotheek.",
    "learn": [
      "wave",
      "wiskunde",
      "frequenties",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Maak één toon",
        "text": "Een sinusgolf met een vaste frequentie klinkt als een toon.",
        "code": "// Stap 1: Maak één toon\n// Muziek-generator\n// Schrijf een kort muziekstuk als WAV-bestand.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Schrijf een WAV-bestand",
        "text": "De wave-module schrijft de header en de samples.",
        "code": "// Stap 2: Schrijf een WAV-bestand\n// Muziek-generator\n// Schrijf een kort muziekstuk als WAV-bestand.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Muziek-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een melodie",
        "text": "Zet meerdere noten achter elkaar.",
        "code": "// Stap 3: Maak een melodie\n// Muziek-generator\n// Schrijf een kort muziekstuk als WAV-bestand.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Muziek-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schrijf een kort muziekstuk als WAV-bestand.');\n  // Stap 1: Maak één toon\n  // Stap 2: Schrijf een WAV-bestand\n  // Stap 3: Maak een melodie\n  // Stap 4: Voeg een fade toe\n  // Stap 5: Experimenteer met akkoorden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voeg een fade toe",
        "text": "Een fade voorkomt klikken aan het begin en einde.",
        "code": "// Stap 4: Voeg een fade toe\n// Muziek-generator\n// Schrijf een kort muziekstuk als WAV-bestand.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Muziek-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schrijf een kort muziekstuk als WAV-bestand.');\n  // Stap 1: Maak één toon\n  // Stap 2: Schrijf een WAV-bestand\n  // Stap 3: Maak een melodie\n  // Stap 4: Voeg een fade toe\n  // Stap 5: Experimenteer met akkoorden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Experimenteer met akkoorden",
        "text": "Tel twee frequenties op voor een rijkere klank.",
        "code": "// Stap 5: Experimenteer met akkoorden\n// Muziek-generator\n// Schrijf een kort muziekstuk als WAV-bestand.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Muziek-generator',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schrijf een kort muziekstuk als WAV-bestand.');\n  // Stap 1: Maak één toon\n  // Stap 2: Schrijf een WAV-bestand\n  // Stap 3: Maak een melodie\n  // Stap 4: Voeg een fade toe\n  // Stap 5: Experimenteer met akkoorden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Houd het volume laag; harde samples kunnen vervormen.",
      "Gebruik een fade om klikken te voorkomen."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "animatie-maker",
    "title": "Frame-animatie",
    "emoji": "🎞️",
    "category": "Kunst & Creatief",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Maak een bewegende animatie uit losse frames.",
    "description": "Je leert hoe animatie werkt: elk frame is een beeld en snel wisselen geeft beweging. Je schrijft de frames als PNG's.",
    "learn": [
      "Canvas",
      "frames",
      "animatie",
      "wiskunde"
    ],
    "steps": [
      {
        "title": "Maak één frame",
        "text": "Teken een cirkel op een canvas.",
        "code": "// Stap 1: Maak één frame\n// Frame-animatie\n// Maak een bewegende animatie uit losse frames.\n// Categorie: Kunst & Creatief"
      },
      {
        "title": "Genereer een reeks",
        "text": "Verschuif de cirkel met een sinus voor een vloeiende beweging.",
        "code": "// Stap 2: Genereer een reeks\n// Frame-animatie\n// Maak een bewegende animatie uit losse frames.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Frame-animatie',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een GIF",
        "text": "Canvas kan frames samenvoegen tot een animatie.",
        "code": "// Stap 3: Maak een GIF\n// Frame-animatie\n// Maak een bewegende animatie uit losse frames.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Frame-animatie',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een bewegende animatie uit losse frames.');\n  // Stap 1: Maak één frame\n  // Stap 2: Genereer een reeks\n  // Stap 3: Maak een GIF\n  // Stap 4: Voeg kleur toe\n  // Stap 5: Test de animatie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voeg kleur toe",
        "text": "Laat de kleur meebewegen met de positie.",
        "code": "// Stap 4: Voeg kleur toe\n// Frame-animatie\n// Maak een bewegende animatie uit losse frames.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Frame-animatie',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een bewegende animatie uit losse frames.');\n  // Stap 1: Maak één frame\n  // Stap 2: Genereer een reeks\n  // Stap 3: Maak een GIF\n  // Stap 4: Voeg kleur toe\n  // Stap 5: Test de animatie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test de animatie",
        "text": "Open de GIF in je browser of in een image viewer.",
        "code": "// Stap 5: Test de animatie\n// Frame-animatie\n// Maak een bewegende animatie uit losse frames.\n// Categorie: Kunst & Creatief\n\nconst state = {\n  project: 'Frame-animatie',\n  categorie: 'Kunst & Creatief',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak een bewegende animatie uit losse frames.');\n  // Stap 1: Maak één frame\n  // Stap 2: Genereer een reeks\n  // Stap 3: Maak een GIF\n  // Stap 4: Voeg kleur toe\n  // Stap 5: Test de animatie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak eerst 10 frames; dat is sneller testen.",
      "Houd de framegrootte klein voor een klein bestand."
    ],
    "next": [
      "turtle-schilderij",
      "ascii-kunst"
    ],
    "custom": false
  },
  {
    "id": "tafels-oefenen",
    "title": "Tafels oefenen",
    "emoji": "✖️",
    "category": "Onderwijs",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Oefen de tafels met willekeurige vragen en feedback.",
    "description": "Je leert random, input en een score bijhouden. Je bouwt een oefenprogramma dat fouten uitlegt in plaats van alleen te zeggen dat het fout is.",
    "learn": [
      "random",
      "input",
      "score",
      "uitleg"
    ],
    "steps": [
      {
        "title": "Stel een vraag",
        "text": "Kies twee getallen en bereken het juiste antwoord.",
        "code": "// Stap 1: Stel een vraag\n// Tafels oefenen\n// Oefen de tafels met willekeurige vragen en feedback.\n// Categorie: Onderwijs"
      },
      {
        "title": "Controleer het antwoord",
        "text": "Geef uitleg bij een fout antwoord.",
        "code": "// Stap 2: Controleer het antwoord\n// Tafels oefenen\n// Oefen de tafels met willekeurige vragen en feedback.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tafels oefenen',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een oefenreeks",
        "text": "Herhaal tien vragen en houd de score bij.",
        "code": "// Stap 3: Maak een oefenreeks\n// Tafels oefenen\n// Oefen de tafels met willekeurige vragen en feedback.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tafels oefenen',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Oefen de tafels met willekeurige vragen en feedback.');\n  // Stap 1: Stel een vraag\n  // Stap 2: Controleer het antwoord\n  // Stap 3: Maak een oefenreeks\n  // Stap 4: Valideer de invoer\n  // Stap 5: Kies een moeilijkheidsgraad\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Valideer de invoer",
        "text": "Vang fouten op als iemand letters typt.",
        "code": "// Stap 4: Valideer de invoer\n// Tafels oefenen\n// Oefen de tafels met willekeurige vragen en feedback.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tafels oefenen',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Oefen de tafels met willekeurige vragen en feedback.');\n  // Stap 1: Stel een vraag\n  // Stap 2: Controleer het antwoord\n  // Stap 3: Maak een oefenreeks\n  // Stap 4: Valideer de invoer\n  // Stap 5: Kies een moeilijkheidsgraad\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Kies een moeilijkheidsgraad",
        "text": "Beperk de getallen voor beginners.",
        "code": "// Stap 5: Kies een moeilijkheidsgraad\n// Tafels oefenen\n// Oefen de tafels met willekeurige vragen en feedback.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tafels oefenen',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Oefen de tafels met willekeurige vragen en feedback.');\n  // Stap 1: Stel een vraag\n  // Stap 2: Controleer het antwoord\n  // Stap 3: Maak een oefenreeks\n  // Stap 4: Valideer de invoer\n  // Stap 5: Kies een moeilijkheidsgraad\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Toon altijd het juiste antwoord na een fout.",
      "Gebruik een vaste seed om je test te herhalen."
    ],
    "next": [
      "spelling-quiz",
      "rekenracer"
    ],
    "custom": false
  },
  {
    "id": "spelling-quiz",
    "title": "Spellingquiz",
    "emoji": "🔠",
    "category": "Onderwijs",
    "level": "Beginner",
    "time": "50 min",
    "summary": "Oefen spelling met meerkeuzevragen.",
    "description": "Je leert een quiz bouwen met lijsten en dictionaries. Je voegt uitleg toe, zodat een fout antwoord meteen een leermoment wordt.",
    "learn": [
      "lijsten",
      "object",
      "quiz",
      "spelling"
    ],
    "steps": [
      {
        "title": "Maak de vragen",
        "text": "Bewaar het juiste woord en twee afleiders.",
        "code": "// Stap 1: Maak de vragen\n// Spellingquiz\n// Oefen spelling met meerkeuzevragen.\n// Categorie: Onderwijs"
      },
      {
        "title": "Stel de vraag",
        "text": "Schud de opties en toon ze met letters.",
        "code": "// Stap 2: Stel de vraag\n// Spellingquiz\n// Oefen spelling met meerkeuzevragen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Spellingquiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Controleer het antwoord",
        "text": "Vergelijk de gekozen letter met het juiste woord.",
        "code": "// Stap 3: Controleer het antwoord\n// Spellingquiz\n// Oefen spelling met meerkeuzevragen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Spellingquiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Oefen spelling met meerkeuzevragen.');\n  // Stap 1: Maak de vragen\n  // Stap 2: Stel de vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Houd de score bij\n  // Stap 5: Lees vragen uit een bestand\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Houd de score bij",
        "text": "Tel de juiste antwoorden en toon een eindscore.",
        "code": "// Stap 4: Houd de score bij\n// Spellingquiz\n// Oefen spelling met meerkeuzevragen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Spellingquiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Oefen spelling met meerkeuzevragen.');\n  // Stap 1: Maak de vragen\n  // Stap 2: Stel de vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Houd de score bij\n  // Stap 5: Lees vragen uit een bestand\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Lees vragen uit een bestand",
        "text": "Zo kun je de quiz uitbreiden zonder code te wijzigen.",
        "code": "// Stap 5: Lees vragen uit een bestand\n// Spellingquiz\n// Oefen spelling met meerkeuzevragen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Spellingquiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Oefen spelling met meerkeuzevragen.');\n  // Stap 1: Maak de vragen\n  // Stap 2: Stel de vraag\n  // Stap 3: Controleer het antwoord\n  // Stap 4: Houd de score bij\n  // Stap 5: Lees vragen uit een bestand\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik verzonnen woorden of woorden uit je eigen lesstof.",
      "Toon de uitleg altijd, ook bij een goed antwoord."
    ],
    "next": [
      "tafels-oefenen",
      "rekenracer"
    ],
    "custom": false
  },
  {
    "id": "rekenracer",
    "title": "Rekenracer",
    "emoji": "🏁",
    "category": "Onderwijs",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Los zoveel mogelijk sommen op binnen 60 seconden.",
    "description": "Je leert tijd meten, een lus met een deadline maken en rekenen combineren. Je bouwt een klein spel met een echte score.",
    "learn": [
      "time",
      "random",
      "lussen",
      "score"
    ],
    "steps": [
      {
        "title": "Start de timer",
        "text": "Onthoud de starttijd en bereken de resterende seconden.",
        "code": "// Stap 1: Start de timer\n// Rekenracer\n// Los zoveel mogelijk sommen op binnen 60 seconden.\n// Categorie: Onderwijs"
      },
      {
        "title": "Stel sommen",
        "text": "Kies een bewerking en twee getallen.",
        "code": "// Stap 2: Stel sommen\n// Rekenracer\n// Los zoveel mogelijk sommen op binnen 60 seconden.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Rekenracer',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Blijf vragen tot de tijd om is",
        "text": "Controleer de tijd aan het begin van elke ronde.",
        "code": "// Stap 3: Blijf vragen tot de tijd om is\n// Rekenracer\n// Los zoveel mogelijk sommen op binnen 60 seconden.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Rekenracer',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Los zoveel mogelijk sommen op binnen 60 seconden.');\n  // Stap 1: Start de timer\n  // Stap 2: Stel sommen\n  // Stap 3: Blijf vragen tot de tijd om is\n  // Stap 4: Maak het eerlijker\n  // Stap 5: Bewaar je highscore\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak het eerlijker",
        "text": "Gebruik een korte time-out per vraag in plaats van een harde stop.",
        "code": "// Stap 4: Maak het eerlijker\n// Rekenracer\n// Los zoveel mogelijk sommen op binnen 60 seconden.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Rekenracer',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Los zoveel mogelijk sommen op binnen 60 seconden.');\n  // Stap 1: Start de timer\n  // Stap 2: Stel sommen\n  // Stap 3: Blijf vragen tot de tijd om is\n  // Stap 4: Maak het eerlijker\n  // Stap 5: Bewaar je highscore\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Bewaar je highscore",
        "text": "Sla de beste score op in een bestand.",
        "code": "// Stap 5: Bewaar je highscore\n// Rekenracer\n// Los zoveel mogelijk sommen op binnen 60 seconden.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Rekenracer',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Los zoveel mogelijk sommen op binnen 60 seconden.');\n  // Stap 1: Start de timer\n  // Stap 2: Stel sommen\n  // Stap 3: Blijf vragen tot de tijd om is\n  // Stap 4: Maak het eerlijker\n  // Stap 5: Bewaar je highscore\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Vang ValueError op bij invoer.",
      "Test met een limiet van 5 seconden."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "flashcards",
    "title": "Flashcards",
    "emoji": "🃏",
    "category": "Onderwijs",
    "level": "Beginner",
    "time": "50 min",
    "summary": "Overhoor jezelf met digitale flashcards.",
    "description": "Je leert een dictionary met vraag en antwoord gebruiken en een eenvoudige leerlus bouwen. Je bepaalt zelf of je het antwoord wist.",
    "learn": [
      "object",
      "input",
      "leren",
      "lijsten"
    ],
    "steps": [
      {
        "title": "Maak kaarten",
        "text": "Een dictionary koppelt een vraag aan een antwoord.",
        "code": "// Stap 1: Maak kaarten\n// Flashcards\n// Overhoor jezelf met digitale flashcards.\n// Categorie: Onderwijs"
      },
      {
        "title": "Overhoor één kaart",
        "text": "Toon de vraag en wacht op de gebruiker.",
        "code": "// Stap 2: Overhoor één kaart\n// Flashcards\n// Overhoor jezelf met digitale flashcards.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Flashcards',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Loop door alle kaarten",
        "text": "Gebruik items() om vraag en antwoord samen te nemen.",
        "code": "// Stap 3: Loop door alle kaarten\n// Flashcards\n// Overhoor jezelf met digitale flashcards.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Flashcards',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Overhoor jezelf met digitale flashcards.');\n  // Stap 1: Maak kaarten\n  // Stap 2: Overhoor één kaart\n  // Stap 3: Loop door alle kaarten\n  // Stap 4: Herhaal moeilijke kaarten\n  // Stap 5: Laad kaarten uit JSON\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Herhaal moeilijke kaarten",
        "text": "Bewaar lastige kaarten in een nieuwe lijst.",
        "code": "// Stap 4: Herhaal moeilijke kaarten\n// Flashcards\n// Overhoor jezelf met digitale flashcards.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Flashcards',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Overhoor jezelf met digitale flashcards.');\n  // Stap 1: Maak kaarten\n  // Stap 2: Overhoor één kaart\n  // Stap 3: Loop door alle kaarten\n  // Stap 4: Herhaal moeilijke kaarten\n  // Stap 5: Laad kaarten uit JSON\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Laad kaarten uit JSON",
        "text": "Zo kun je je eigen set aanpassen.",
        "code": "// Stap 5: Laad kaarten uit JSON\n// Flashcards\n// Overhoor jezelf met digitale flashcards.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Flashcards',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Overhoor jezelf met digitale flashcards.');\n  // Stap 1: Maak kaarten\n  // Stap 2: Overhoor één kaart\n  // Stap 3: Loop door alle kaarten\n  // Stap 4: Herhaal moeilijke kaarten\n  // Stap 5: Laad kaarten uit JSON\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Houd antwoorden kort en concreet.",
      "Herhaal alleen de kaarten die je nog niet kent."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "woordjes-overhoren",
    "title": "Woordjes overhoren",
    "emoji": "🇬🇧",
    "category": "Onderwijs",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Overhoor Nederlandse en Engelse woordjes.",
    "description": "Je leert een tweetalig woordenboek gebruiken en antwoorden vergelijken zonder hoofdlettergevoeligheid. Je houdt een score bij.",
    "learn": [
      "object",
      "strings",
      "quiz",
      "talen"
    ],
    "steps": [
      {
        "title": "Maak een woordenlijst",
        "text": "Bewaar Nederlandse en Engelse woorden als paren.",
        "code": "// Stap 1: Maak een woordenlijst\n// Woordjes overhoren\n// Overhoor Nederlandse en Engelse woordjes.\n// Categorie: Onderwijs"
      },
      {
        "title": "Stel een vraag",
        "text": "Kies een willekeurig woord en vraag de vertaling.",
        "code": "// Stap 2: Stel een vraag\n// Woordjes overhoren\n// Overhoor Nederlandse en Engelse woordjes.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Woordjes overhoren',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Vergelijk het antwoord",
        "text": "Negeer hoofdletters en extra spaties.",
        "code": "// Stap 3: Vergelijk het antwoord\n// Woordjes overhoren\n// Overhoor Nederlandse en Engelse woordjes.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Woordjes overhoren',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Overhoor Nederlandse en Engelse woordjes.');\n  // Stap 1: Maak een woordenlijst\n  // Stap 2: Stel een vraag\n  // Stap 3: Vergelijk het antwoord\n  // Stap 4: Maak een ronde\n  // Stap 5: Oefen beide richtingen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een ronde",
        "text": "Herhaal alle woorden en houd de score bij.",
        "code": "// Stap 4: Maak een ronde\n// Woordjes overhoren\n// Overhoor Nederlandse en Engelse woordjes.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Woordjes overhoren',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Overhoor Nederlandse en Engelse woordjes.');\n  // Stap 1: Maak een woordenlijst\n  // Stap 2: Stel een vraag\n  // Stap 3: Vergelijk het antwoord\n  // Stap 4: Maak een ronde\n  // Stap 5: Oefen beide richtingen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Oefen beide richtingen",
        "text": "Wissel Nederlands en Engels af.",
        "code": "// Stap 5: Oefen beide richtingen\n// Woordjes overhoren\n// Overhoor Nederlandse en Engelse woordjes.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Woordjes overhoren',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Overhoor Nederlandse en Engelse woordjes.');\n  // Stap 1: Maak een woordenlijst\n  // Stap 2: Stel een vraag\n  // Stap 3: Vergelijk het antwoord\n  // Stap 4: Maak een ronde\n  // Stap 5: Oefen beide richtingen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Accepteer kleine spelfouten pas als je dat bewust wilt.",
      "Gebruik een lijst uit je eigen lesboek."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "cijfer-checker",
    "title": "Cijfer-checker",
    "emoji": "📐",
    "category": "Onderwijs",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Bereken je gemiddelde cijfer en wat je nog nodig hebt.",
    "description": "Je leert gewogen gemiddelden, floats en duidelijke rapportages. Je bouwt een tool die je echt kunt gebruiken voor school.",
    "learn": [
      "floats",
      "gemiddelde",
      "formatteren",
      "validatie"
    ],
    "steps": [
      {
        "title": "Bewaar cijfers en wegingen",
        "text": "Gebruik een lijst met tuples.",
        "code": "// Stap 1: Bewaar cijfers en wegingen\n// Cijfer-checker\n// Bereken je gemiddelde cijfer en wat je nog nodig hebt.\n// Categorie: Onderwijs"
      },
      {
        "title": "Bereken het gewogen gemiddelde",
        "text": "Deel de som van cijfer maal weging door de totale weging.",
        "code": "// Stap 2: Bereken het gewogen gemiddelde\n// Cijfer-checker\n// Bereken je gemiddelde cijfer en wat je nog nodig hebt.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Cijfer-checker',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken wat je nodig hebt",
        "text": "Voor een doelcijfer kun je het benodigde cijfer oplossen.",
        "code": "// Stap 3: Bereken wat je nodig hebt\n// Cijfer-checker\n// Bereken je gemiddelde cijfer en wat je nog nodig hebt.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Cijfer-checker',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken je gemiddelde cijfer en wat je nog nodig hebt.');\n  // Stap 1: Bewaar cijfers en wegingen\n  // Stap 2: Bereken het gewogen gemiddelde\n  // Stap 3: Bereken wat je nodig hebt\n  // Stap 4: Valideer invoer\n  // Stap 5: Maak een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Valideer invoer",
        "text": "Controleer of cijfers tussen 1 en 10 liggen.",
        "code": "// Stap 4: Valideer invoer\n// Cijfer-checker\n// Bereken je gemiddelde cijfer en wat je nog nodig hebt.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Cijfer-checker',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken je gemiddelde cijfer en wat je nog nodig hebt.');\n  // Stap 1: Bewaar cijfers en wegingen\n  // Stap 2: Bereken het gewogen gemiddelde\n  // Stap 3: Bereken wat je nodig hebt\n  // Stap 4: Valideer invoer\n  // Stap 5: Maak een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een rapport",
        "text": "Toon per vak en het eindresultaat.",
        "code": "// Stap 5: Maak een rapport\n// Cijfer-checker\n// Bereken je gemiddelde cijfer en wat je nog nodig hebt.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Cijfer-checker',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken je gemiddelde cijfer en wat je nog nodig hebt.');\n  // Stap 1: Bewaar cijfers en wegingen\n  // Stap 2: Bereken het gewogen gemiddelde\n  // Stap 3: Bereken wat je nodig hebt\n  // Stap 4: Valideer invoer\n  // Stap 5: Maak een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Rond pas op het einde af.",
      "Controleer of je school dezelfde weging gebruikt."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "leesbaarheid",
    "title": "Leesbaarheid checken",
    "emoji": "📖",
    "category": "Onderwijs",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Meet hoe moeilijk een tekst is om te lezen.",
    "description": "Je leert woorden en zinnen tellen en een eenvoudige leesbaarheidsscore berekenen. Je gebruikt tekstverwerking zonder externe libraries.",
    "learn": [
      "tekst",
      "tellen",
      "formules",
      "analyse"
    ],
    "steps": [
      {
        "title": "Tel woorden en zinnen",
        "text": "Splits op spaties en op zinseinden.",
        "code": "// Stap 1: Tel woorden en zinnen\n// Leesbaarheid checken\n// Meet hoe moeilijk een tekst is om te lezen.\n// Categorie: Onderwijs"
      },
      {
        "title": "Tel lettergrepen",
        "text": "Een ruwe schatting telt klinkergroepen.",
        "code": "// Stap 2: Tel lettergrepen\n// Leesbaarheid checken\n// Meet hoe moeilijk een tekst is om te lezen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Leesbaarheid checken',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken een score",
        "text": "De Flesch-Douma-score werkt met gemiddelde woorden en lettergrepen per zin.",
        "code": "// Stap 3: Bereken een score\n// Leesbaarheid checken\n// Meet hoe moeilijk een tekst is om te lezen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Leesbaarheid checken',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meet hoe moeilijk een tekst is om te lezen.');\n  // Stap 1: Tel woorden en zinnen\n  // Stap 2: Tel lettergrepen\n  // Stap 3: Bereken een score\n  // Stap 4: Geef een label\n  // Stap 5: Test met twee teksten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Geef een label",
        "text": "Een score alleen zegt niet veel; voeg een interpretatie toe.",
        "code": "// Stap 4: Geef een label\n// Leesbaarheid checken\n// Meet hoe moeilijk een tekst is om te lezen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Leesbaarheid checken',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meet hoe moeilijk een tekst is om te lezen.');\n  // Stap 1: Tel woorden en zinnen\n  // Stap 2: Tel lettergrepen\n  // Stap 3: Bereken een score\n  // Stap 4: Geef een label\n  // Stap 5: Test met twee teksten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test met twee teksten",
        "text": "Vergelijk een kinderboek met een krantenartikel.",
        "code": "// Stap 5: Test met twee teksten\n// Leesbaarheid checken\n// Meet hoe moeilijk een tekst is om te lezen.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Leesbaarheid checken',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meet hoe moeilijk een tekst is om te lezen.');\n  // Stap 1: Tel woorden en zinnen\n  // Stap 2: Tel lettergrepen\n  // Stap 3: Bereken een score\n  // Stap 4: Geef een label\n  // Stap 5: Test met twee teksten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Lettergrepen tellen blijft een benadering in het Nederlands.",
      "Gebruik teksten van ongeveer gelijke lengte om te vergelijken."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "tijdlijn-quiz",
    "title": "Tijdlijn-quiz",
    "emoji": "🏛️",
    "category": "Onderwijs",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Zet historische gebeurtenissen in de juiste volgorde.",
    "description": "Je leert data sorteren, jaartallen vergelijken en een quiz maken. Je kunt dezelfde techniek gebruiken voor biologie of aardrijkskunde.",
    "learn": [
      "sorteren",
      "lijsten",
      "geschiedenis",
      "quiz"
    ],
    "steps": [
      {
        "title": "Verzamel gebeurtenissen",
        "text": "Elke gebeurtenis heeft een jaar en een beschrijving.",
        "code": "// Stap 1: Verzamel gebeurtenissen\n// Tijdlijn-quiz\n// Zet historische gebeurtenissen in de juiste volgorde.\n// Categorie: Onderwijs"
      },
      {
        "title": "Sorteer op jaar",
        "text": "Sorted met een key sorteert tuples op de tweede waarde.",
        "code": "// Stap 2: Sorteer op jaar\n// Tijdlijn-quiz\n// Zet historische gebeurtenissen in de juiste volgorde.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tijdlijn-quiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een sleepvraag",
        "text": "Toon de gebeurtenissen in willekeurige volgorde.",
        "code": "// Stap 3: Maak een sleepvraag\n// Tijdlijn-quiz\n// Zet historische gebeurtenissen in de juiste volgorde.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tijdlijn-quiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet historische gebeurtenissen in de juiste volgorde.');\n  // Stap 1: Verzamel gebeurtenissen\n  // Stap 2: Sorteer op jaar\n  // Stap 3: Maak een sleepvraag\n  // Stap 4: Controleer de volgorde\n  // Stap 5: Voeg uitleg toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Controleer de volgorde",
        "text": "Vraag de gebruiker om de nummers in de juiste volgorde.",
        "code": "// Stap 4: Controleer de volgorde\n// Tijdlijn-quiz\n// Zet historische gebeurtenissen in de juiste volgorde.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tijdlijn-quiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet historische gebeurtenissen in de juiste volgorde.');\n  // Stap 1: Verzamel gebeurtenissen\n  // Stap 2: Sorteer op jaar\n  // Stap 3: Maak een sleepvraag\n  // Stap 4: Controleer de volgorde\n  // Stap 5: Voeg uitleg toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg uitleg toe",
        "text": "Bij elke gebeurtenis hoort een korte context.",
        "code": "// Stap 5: Voeg uitleg toe\n// Tijdlijn-quiz\n// Zet historische gebeurtenissen in de juiste volgorde.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Tijdlijn-quiz',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet historische gebeurtenissen in de juiste volgorde.');\n  // Stap 1: Verzamel gebeurtenissen\n  // Stap 2: Sorteer op jaar\n  // Stap 3: Maak een sleepvraag\n  // Stap 4: Controleer de volgorde\n  // Stap 5: Voeg uitleg toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met drie gebeurtenissen voordat je er tien toevoegt.",
      "Controleer jaartallen met een betrouwbare bron."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "dictee-generator",
    "title": "Dictee-generator",
    "emoji": "🗣️",
    "category": "Onderwijs",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Laat JavaScript zinnen voorlezen en controleer de spelling.",
    "description": "Je leert tekst voorlezen met de systemen van je computer en antwoorden vergelijken. Werkt op Windows met de ingebouwde stem.",
    "learn": [
      "tekst-naar-spraak",
      "subprocess",
      "strings",
      "dictee"
    ],
    "steps": [
      {
        "title": "Lees een zin voor",
        "text": "Op Windows kan PowerShell een zin uitspreken.",
        "code": "// Stap 1: Lees een zin voor\n// Dictee-generator\n// Laat JavaScript zinnen voorlezen en controleer de spelling.\n// Categorie: Onderwijs"
      },
      {
        "title": "Maak een dictee",
        "text": "Gebruik lastige woorden uit je eigen lijst.",
        "code": "// Stap 2: Maak een dictee\n// Dictee-generator\n// Laat JavaScript zinnen voorlezen en controleer de spelling.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Dictee-generator',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Spreek voor en controleer",
        "text": "Vergelijk zonder hoofdletters en leestekens.",
        "code": "// Stap 3: Spreek voor en controleer\n// Dictee-generator\n// Laat JavaScript zinnen voorlezen en controleer de spelling.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Dictee-generator',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript zinnen voorlezen en controleer de spelling.');\n  // Stap 1: Lees een zin voor\n  // Stap 2: Maak een dictee\n  // Stap 3: Spreek voor en controleer\n  // Stap 4: Werk ook op andere systemen\n  // Stap 5: Bewaar de score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Werk ook op andere systemen",
        "text": "Op macOS bestaat say; op Linux kun je espeak gebruiken.",
        "code": "// Stap 4: Werk ook op andere systemen\n// Dictee-generator\n// Laat JavaScript zinnen voorlezen en controleer de spelling.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Dictee-generator',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript zinnen voorlezen en controleer de spelling.');\n  // Stap 1: Lees een zin voor\n  // Stap 2: Maak een dictee\n  // Stap 3: Spreek voor en controleer\n  // Stap 4: Werk ook op andere systemen\n  // Stap 5: Bewaar de score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Bewaar de score",
        "text": "Houd bij welke zinnen je nog moet oefenen.",
        "code": "// Stap 5: Bewaar de score\n// Dictee-generator\n// Laat JavaScript zinnen voorlezen en controleer de spelling.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Dictee-generator',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat JavaScript zinnen voorlezen en controleer de spelling.');\n  // Stap 1: Lees een zin voor\n  // Stap 2: Maak een dictee\n  // Stap 3: Spreek voor en controleer\n  // Stap 4: Werk ook op andere systemen\n  // Stap 5: Bewaar de score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de stem eerst met een korte zin.",
      "Gebruik geen persoonlijke gegevens in de zinnen."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "huiswerkplanner",
    "title": "Huiswerkplanner",
    "emoji": "🗓️",
    "category": "Onderwijs",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Plan je huiswerk op basis van deadline en moeilijkheid.",
    "description": "Je leert datums vergelijken, taken sorteren en een weekplanning maken. Je bouwt een planner die rekening houdt met beschikbare tijd.",
    "learn": [
      "datetime",
      "sorteren",
      "plannen",
      "lijsten"
    ],
    "steps": [
      {
        "title": "Maak taken",
        "text": "Elke taak heeft een vak, deadline en geschatte duur.",
        "code": "// Stap 1: Maak taken\n// Huiswerkplanner\n// Plan je huiswerk op basis van deadline en moeilijkheid.\n// Categorie: Onderwijs"
      },
      {
        "title": "Sorteer op urgentie",
        "text": "Eerst de dichtstbijzijnde deadline, daarna de moeilijkste taak.",
        "code": "// Stap 2: Sorteer op urgentie\n// Huiswerkplanner\n// Plan je huiswerk op basis van deadline en moeilijkheid.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Huiswerkplanner',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Verdeel over dagen",
        "text": "Plan taken tot je dagbudget vol is.",
        "code": "// Stap 3: Verdeel over dagen\n// Huiswerkplanner\n// Plan je huiswerk op basis van deadline en moeilijkheid.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Huiswerkplanner',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Plan je huiswerk op basis van deadline en moeilijkheid.');\n  // Stap 1: Maak taken\n  // Stap 2: Sorteer op urgentie\n  // Stap 3: Verdeel over dagen\n  // Stap 4: Toon de planning\n  // Stap 5: Waarschuw bij te weinig tijd\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon de planning",
        "text": "Maak een leesbare lijst per dag.",
        "code": "// Stap 4: Toon de planning\n// Huiswerkplanner\n// Plan je huiswerk op basis van deadline en moeilijkheid.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Huiswerkplanner',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Plan je huiswerk op basis van deadline en moeilijkheid.');\n  // Stap 1: Maak taken\n  // Stap 2: Sorteer op urgentie\n  // Stap 3: Verdeel over dagen\n  // Stap 4: Toon de planning\n  // Stap 5: Waarschuw bij te weinig tijd\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Waarschuw bij te weinig tijd",
        "text": "Tel de benodigde minuten en vergelijk met je budget.",
        "code": "// Stap 5: Waarschuw bij te weinig tijd\n// Huiswerkplanner\n// Plan je huiswerk op basis van deadline en moeilijkheid.\n// Categorie: Onderwijs\n\nconst state = {\n  project: 'Huiswerkplanner',\n  categorie: 'Onderwijs',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Plan je huiswerk op basis van deadline en moeilijkheid.');\n  // Stap 1: Maak taken\n  // Stap 2: Sorteer op urgentie\n  // Stap 3: Verdeel over dagen\n  // Stap 4: Toon de planning\n  // Stap 5: Waarschuw bij te weinig tijd\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Plan niet elke minuut vol; houd ruimte voor pauzes.",
      "Gebruik realistische schattingen en pas ze na een dag aan."
    ],
    "next": [
      "tafels-oefenen",
      "spelling-quiz"
    ],
    "custom": false
  },
  {
    "id": "downloads-sorteren",
    "title": "Downloads automatisch sorteren",
    "emoji": "📥",
    "category": "Automatisering",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Sorteer je downloadmap in nette submappen.",
    "description": "Je leert bestanden verplaatsen op basis van hun extensie. Je bouwt eerst een dry-run, zodat je ziet wat er zou gebeuren voordat er iets verandert.",
    "learn": [
      "pathlib",
      "shutil",
      "extensies",
      "dry-run"
    ],
    "steps": [
      {
        "title": "Bepaal de doelmap",
        "text": "Een dictionary koppelt extensies aan mapnamen.",
        "code": "// Stap 1: Bepaal de doelmap\n// Downloads automatisch sorteren\n// Sorteer je downloadmap in nette submappen.\n// Categorie: Automatisering"
      },
      {
        "title": "Lees de bestanden",
        "text": "Itereer over de map en sla alleen bestanden over.",
        "code": "// Stap 2: Lees de bestanden\n// Downloads automatisch sorteren\n// Sorteer je downloadmap in nette submappen.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Downloads automatisch sorteren',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een dry-run",
        "text": "Print wat je zou doen zonder iets te verplaatsen.",
        "code": "// Stap 3: Maak een dry-run\n// Downloads automatisch sorteren\n// Sorteer je downloadmap in nette submappen.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Downloads automatisch sorteren',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Sorteer je downloadmap in nette submappen.');\n  // Stap 1: Bepaal de doelmap\n  // Stap 2: Lees de bestanden\n  // Stap 3: Maak een dry-run\n  // Stap 4: Verplaats echt\n  // Stap 5: Beveilig tegen dubbele namen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Verplaats echt",
        "text": "Maak de doelmap aan en verplaats het bestand.",
        "code": "// Stap 4: Verplaats echt\n// Downloads automatisch sorteren\n// Sorteer je downloadmap in nette submappen.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Downloads automatisch sorteren',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Sorteer je downloadmap in nette submappen.');\n  // Stap 1: Bepaal de doelmap\n  // Stap 2: Lees de bestanden\n  // Stap 3: Maak een dry-run\n  // Stap 4: Verplaats echt\n  // Stap 5: Beveilig tegen dubbele namen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Beveilig tegen dubbele namen",
        "text": "Voeg een nummer toe als de naam al bestaat.",
        "code": "// Stap 5: Beveilig tegen dubbele namen\n// Downloads automatisch sorteren\n// Sorteer je downloadmap in nette submappen.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Downloads automatisch sorteren',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Sorteer je downloadmap in nette submappen.');\n  // Stap 1: Bepaal de doelmap\n  // Stap 2: Lees de bestanden\n  // Stap 3: Maak een dry-run\n  // Stap 4: Verplaats echt\n  // Stap 5: Beveilig tegen dubbele namen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test eerst op een tijdelijke map met nepbestanden.",
      "Sla bestanden die je niet herkent over in plaats van ze te verplaatsen."
    ],
    "next": [
      "bestanden-hernoemen",
      "back-up-script"
    ],
    "custom": false
  },
  {
    "id": "bestanden-hernoemen",
    "title": "Bestanden in bulk hernoemen",
    "emoji": "🏷️",
    "category": "Automatisering",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Geef een hele map bestanden een nette naam.",
    "description": "Je leert pathlib en tellers gebruiken. Je vervangt spaties, voegt een nummer toe en houdt de extensie intact.",
    "learn": [
      "pathlib",
      "strings",
      "rename",
      "tellers"
    ],
    "steps": [
      {
        "title": "Bekijk de bestanden",
        "text": "Sorteer eerst, zodat de volgorde voorspelbaar is.",
        "code": "// Stap 1: Bekijk de bestanden\n// Bestanden in bulk hernoemen\n// Geef een hele map bestanden een nette naam.\n// Categorie: Automatisering"
      },
      {
        "title": "Maak een nieuwe naam",
        "text": "Vervang spaties en voeg een volgnummer toe.",
        "code": "// Stap 2: Maak een nieuwe naam\n// Bestanden in bulk hernoemen\n// Geef een hele map bestanden een nette naam.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Bestanden in bulk hernoemen',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Hernoem voorzichtig",
        "text": "Controleer of de nieuwe naam al bestaat.",
        "code": "// Stap 3: Hernoem voorzichtig\n// Bestanden in bulk hernoemen\n// Geef een hele map bestanden een nette naam.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Bestanden in bulk hernoemen',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Geef een hele map bestanden een nette naam.');\n  // Stap 1: Bekijk de bestanden\n  // Stap 2: Maak een nieuwe naam\n  // Stap 3: Hernoem voorzichtig\n  // Stap 4: Maak een logbestand\n  // Stap 5: Test op een kopie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een logbestand",
        "text": "Bewaar wat je hebt gedaan, zodat je terug kunt kijken.",
        "code": "// Stap 4: Maak een logbestand\n// Bestanden in bulk hernoemen\n// Geef een hele map bestanden een nette naam.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Bestanden in bulk hernoemen',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Geef een hele map bestanden een nette naam.');\n  // Stap 1: Bekijk de bestanden\n  // Stap 2: Maak een nieuwe naam\n  // Stap 3: Hernoem voorzichtig\n  // Stap 4: Maak een logbestand\n  // Stap 5: Test op een kopie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test op een kopie",
        "text": "Maak eerst een kopie van de map.",
        "code": "// Stap 5: Test op een kopie\n// Bestanden in bulk hernoemen\n// Geef een hele map bestanden een nette naam.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Bestanden in bulk hernoemen',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Geef een hele map bestanden een nette naam.');\n  // Stap 1: Bekijk de bestanden\n  // Stap 2: Maak een nieuwe naam\n  // Stap 3: Hernoem voorzichtig\n  // Stap 4: Maak een logbestand\n  // Stap 5: Test op een kopie\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Hernoem nooit systeembestanden.",
      "Test altijd op een kopie van je map."
    ],
    "next": [
      "downloads-sorteren",
      "back-up-script"
    ],
    "custom": false
  },
  {
    "id": "back-up-script",
    "title": "Back-up-script",
    "emoji": "💾",
    "category": "Automatisering",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Maak automatisch een zip-back-up van een map.",
    "description": "Je leert zipbestanden maken, datums in bestandsnamen gebruiken en oude back-ups opruimen. Je bouwt een script dat je echt kunt plannen.",
    "learn": [
      "zipfile",
      "datetime",
      "pathlib",
      "opschonen"
    ],
    "steps": [
      {
        "title": "Maak een zip",
        "text": "ZipFile schrijft een archief met alle bestanden uit een map.",
        "code": "// Stap 1: Maak een zip\n// Back-up-script\n// Maak automatisch een zip-back-up van een map.\n// Categorie: Automatisering"
      },
      {
        "title": "Voeg een datum toe",
        "text": "Zo overschrijf je nooit per ongeluk een oude back-up.",
        "code": "// Stap 2: Voeg een datum toe\n// Back-up-script\n// Maak automatisch een zip-back-up van een map.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Back-up-script',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Sla lege mappen over",
        "text": "Een zip bevat alleen bestanden, dus controleer je invoer.",
        "code": "// Stap 3: Sla lege mappen over\n// Back-up-script\n// Maak automatisch een zip-back-up van een map.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Back-up-script',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak automatisch een zip-back-up van een map.');\n  // Stap 1: Maak een zip\n  // Stap 2: Voeg een datum toe\n  // Stap 3: Sla lege mappen over\n  // Stap 4: Ruim oude back-ups op\n  // Stap 5: Maak een restore-test\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Ruim oude back-ups op",
        "text": "Bewaar bijvoorbeeld de laatste tien archieven.",
        "code": "// Stap 4: Ruim oude back-ups op\n// Back-up-script\n// Maak automatisch een zip-back-up van een map.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Back-up-script',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak automatisch een zip-back-up van een map.');\n  // Stap 1: Maak een zip\n  // Stap 2: Voeg een datum toe\n  // Stap 3: Sla lege mappen over\n  // Stap 4: Ruim oude back-ups op\n  // Stap 5: Maak een restore-test\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een restore-test",
        "text": "Controleer of je een bestand uit de zip kunt lezen.",
        "code": "// Stap 5: Maak een restore-test\n// Back-up-script\n// Maak automatisch een zip-back-up van een map.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Back-up-script',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak automatisch een zip-back-up van een map.');\n  // Stap 1: Maak een zip\n  // Stap 2: Voeg een datum toe\n  // Stap 3: Sla lege mappen over\n  // Stap 4: Ruim oude back-ups op\n  // Stap 5: Maak een restore-test\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test het uitpakken voordat je op het script vertrouwt.",
      "Bewaar back-ups op een andere schijf of in de cloud."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "dagelijkse-rapportage",
    "title": "Dagelijkse rapportage",
    "emoji": "📰",
    "category": "Automatisering",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Maak elke dag automatisch een tekstbestand met je notities.",
    "description": "Je leert datums, mappen en sjablonen combineren. Het script maakt een nieuw dagbestand aan als dat nog niet bestaat.",
    "learn": [
      "datetime",
      "pathlib",
      "sjablonen",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Bepaal de datum",
        "text": "Gebruik een ISO-datum in de bestandsnaam.",
        "code": "// Stap 1: Bepaal de datum\n// Dagelijkse rapportage\n// Maak elke dag automatisch een tekstbestand met je notities.\n// Categorie: Automatisering"
      },
      {
        "title": "Maak een sjabloon",
        "text": "Een vaste kop met datum en drie vragen.",
        "code": "// Stap 2: Maak een sjabloon\n// Dagelijkse rapportage\n// Maak elke dag automatisch een tekstbestand met je notities.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dagelijkse rapportage',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak het bestand alleen als het nog niet bestaat",
        "text": "Zo overschrijf je nooit je eigen notities.",
        "code": "// Stap 3: Maak het bestand alleen als het nog niet bestaat\n// Dagelijkse rapportage\n// Maak elke dag automatisch een tekstbestand met je notities.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dagelijkse rapportage',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak elke dag automatisch een tekstbestand met je notities.');\n  // Stap 1: Bepaal de datum\n  // Stap 2: Maak een sjabloon\n  // Stap 3: Maak het bestand alleen als het nog niet bestaat\n  // Stap 4: Toon een overzicht\n  // Stap 5: Maak een weekoverzicht\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon een overzicht",
        "text": "Tel hoeveel dagen je al hebt geschreven.",
        "code": "// Stap 4: Toon een overzicht\n// Dagelijkse rapportage\n// Maak elke dag automatisch een tekstbestand met je notities.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dagelijkse rapportage',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak elke dag automatisch een tekstbestand met je notities.');\n  // Stap 1: Bepaal de datum\n  // Stap 2: Maak een sjabloon\n  // Stap 3: Maak het bestand alleen als het nog niet bestaat\n  // Stap 4: Toon een overzicht\n  // Stap 5: Maak een weekoverzicht\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een weekoverzicht",
        "text": "Combineer de laatste zeven bestanden.",
        "code": "// Stap 5: Maak een weekoverzicht\n// Dagelijkse rapportage\n// Maak elke dag automatisch een tekstbestand met je notities.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dagelijkse rapportage',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak elke dag automatisch een tekstbestand met je notities.');\n  // Stap 1: Bepaal de datum\n  // Stap 2: Maak een sjabloon\n  // Stap 3: Maak het bestand alleen als het nog niet bestaat\n  // Stap 4: Toon een overzicht\n  // Stap 5: Maak een weekoverzicht\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik utf-8 voor Nederlandse tekens.",
      "Maak eerst een testmap voordat je je echte dagboek gebruikt."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "e-mail-herinnering",
    "title": "E-mailherinnering",
    "emoji": "📧",
    "category": "Automatisering",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Verstuur een herinnering via e-mail zonder sleutels in je code.",
    "description": "Je leert smtplib, e-mailopbouw en omgevingsvariabelen. Je slaat nooit een wachtwoord op in je script of repository.",
    "learn": [
      "smtplib",
      "email",
      "os.environ",
      "veiligheid"
    ],
    "steps": [
      {
        "title": "Lees instellingen uit de omgeving",
        "text": "Gebruik os.environ, niet een hardcoded wachtwoord.",
        "code": "// Stap 1: Lees instellingen uit de omgeving\n// E-mailherinnering\n// Verstuur een herinnering via e-mail zonder sleutels in je code.\n// Categorie: Automatisering"
      },
      {
        "title": "Bouw het bericht",
        "text": "EmailMessage maakt een nette e-mail met onderwerp en tekst.",
        "code": "// Stap 2: Bouw het bericht\n// E-mailherinnering\n// Verstuur een herinnering via e-mail zonder sleutels in je code.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'E-mailherinnering',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Verstuur via SMTP",
        "text": "Start TLS en log in met je app-wachtwoord.",
        "code": "// Stap 3: Verstuur via SMTP\n// E-mailherinnering\n// Verstuur een herinnering via e-mail zonder sleutels in je code.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'E-mailherinnering',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verstuur een herinnering via e-mail zonder sleutels in je code.');\n  // Stap 1: Lees instellingen uit de omgeving\n  // Stap 2: Bouw het bericht\n  // Stap 3: Verstuur via SMTP\n  // Stap 4: Test zonder echt te versturen\n  // Stap 5: Vang fouten op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Test zonder echt te versturen",
        "text": "Print het bericht eerst en controleer alle velden.",
        "code": "// Stap 4: Test zonder echt te versturen\n// E-mailherinnering\n// Verstuur een herinnering via e-mail zonder sleutels in je code.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'E-mailherinnering',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verstuur een herinnering via e-mail zonder sleutels in je code.');\n  // Stap 1: Lees instellingen uit de omgeving\n  // Stap 2: Bouw het bericht\n  // Stap 3: Verstuur via SMTP\n  // Stap 4: Test zonder echt te versturen\n  // Stap 5: Vang fouten op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Vang fouten op",
        "text": "Een mislukte verbinding mag je programma niet laten crashen.",
        "code": "// Stap 5: Vang fouten op\n// E-mailherinnering\n// Verstuur een herinnering via e-mail zonder sleutels in je code.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'E-mailherinnering',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verstuur een herinnering via e-mail zonder sleutels in je code.');\n  // Stap 1: Lees instellingen uit de omgeving\n  // Stap 2: Bouw het bericht\n  // Stap 3: Verstuur via SMTP\n  // Stap 4: Test zonder echt te versturen\n  // Stap 5: Vang fouten op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik een app-wachtwoord, nooit je normale wachtwoord.",
      "Test met je eigen adres en kleine aantallen."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "screenshot-automatisering",
    "title": "Screenshot maken",
    "emoji": "📸",
    "category": "Automatisering",
    "level": "Gemiddeld",
    "time": "50 min",
    "summary": "Maak automatisch een screenshot van je scherm.",
    "description": "Je leert pyautogui gebruiken en bestanden met een datum opslaan. Handig voor het maken van lesmateriaal of het loggen van een scherm.",
    "learn": [
      "pyautogui",
      "datetime",
      "bestanden",
      "automatisering"
    ],
    "steps": [
      {
        "title": "Installeer pyautogui",
        "text": "De bibliotheek werkt op Windows, macOS en Linux met een scherm.",
        "code": "// Stap 1: Installeer pyautogui\n// Screenshot maken\n// Maak automatisch een screenshot van je scherm.\n// Categorie: Automatisering"
      },
      {
        "title": "Maak een screenshot",
        "text": "pyautogui.screenshot geeft een afbeelding terug.",
        "code": "// Stap 2: Maak een screenshot\n// Screenshot maken\n// Maak automatisch een screenshot van je scherm.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Screenshot maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg een tijdstempel toe",
        "text": "Zo krijgt elk screenshot een unieke naam.",
        "code": "// Stap 3: Voeg een tijdstempel toe\n// Screenshot maken\n// Maak automatisch een screenshot van je scherm.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Screenshot maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak automatisch een screenshot van je scherm.');\n  // Stap 1: Installeer pyautogui\n  // Stap 2: Maak een screenshot\n  // Stap 3: Voeg een tijdstempel toe\n  // Stap 4: Maak een reeks\n  // Stap 5: Beperk de regio\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een reeks",
        "text": "Wacht tussen de opnames en maak een map aan.",
        "code": "// Stap 4: Maak een reeks\n// Screenshot maken\n// Maak automatisch een screenshot van je scherm.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Screenshot maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak automatisch een screenshot van je scherm.');\n  // Stap 1: Installeer pyautogui\n  // Stap 2: Maak een screenshot\n  // Stap 3: Voeg een tijdstempel toe\n  // Stap 4: Maak een reeks\n  // Stap 5: Beperk de regio\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Beperk de regio",
        "text": "Je kunt alleen een deel van het scherm vastleggen.",
        "code": "// Stap 5: Beperk de regio\n// Screenshot maken\n// Maak automatisch een screenshot van je scherm.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Screenshot maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak automatisch een screenshot van je scherm.');\n  // Stap 1: Installeer pyautogui\n  // Stap 2: Maak een screenshot\n  // Stap 3: Voeg een tijdstempel toe\n  // Stap 4: Maak een reeks\n  // Stap 5: Beperk de regio\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak geen screenshots met privégegevens.",
      "Test eerst met één opname voordat je een reeks start."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "agenda-ics",
    "title": "Agenda-bestand maken",
    "emoji": "📅",
    "category": "Automatisering",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Genereer een ICS-bestand dat je in je agenda importeert.",
    "description": "Je leert het iCalendar-formaat kennen en schrijft afspraken als tekst. Je kunt het bestand openen in Google Calendar of Outlook.",
    "learn": [
      "ics",
      "datetime",
      "bestanden",
      "formatteren"
    ],
    "steps": [
      {
        "title": "Bouw een afspraak",
        "text": "Een ICS-bestand heeft BEGIN en END en regels met eigenschappen.",
        "code": "// Stap 1: Bouw een afspraak\n// Agenda-bestand maken\n// Genereer een ICS-bestand dat je in je agenda importeert.\n// Categorie: Automatisering"
      },
      {
        "title": "Schrijf het bestand",
        "text": "Gebruik regeleinden met \\r\\n zoals de standaard voorschrijft.",
        "code": "// Stap 2: Schrijf het bestand\n// Agenda-bestand maken\n// Genereer een ICS-bestand dat je in je agenda importeert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Agenda-bestand maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg meerdere afspraken toe",
        "text": "Herhaal het VEVENT-blok voor elke afspraak.",
        "code": "// Stap 3: Voeg meerdere afspraken toe\n// Agenda-bestand maken\n// Genereer een ICS-bestand dat je in je agenda importeert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Agenda-bestand maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer een ICS-bestand dat je in je agenda importeert.');\n  // Stap 1: Bouw een afspraak\n  // Stap 2: Schrijf het bestand\n  // Stap 3: Voeg meerdere afspraken toe\n  // Stap 4: Importeer en test\n  // Stap 5: Voeg een beschrijving toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Importeer en test",
        "text": "Open het bestand in je agenda-app en controleer tijd en titel.",
        "code": "// Stap 4: Importeer en test\n// Agenda-bestand maken\n// Genereer een ICS-bestand dat je in je agenda importeert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Agenda-bestand maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer een ICS-bestand dat je in je agenda importeert.');\n  // Stap 1: Bouw een afspraak\n  // Stap 2: Schrijf het bestand\n  // Stap 3: Voeg meerdere afspraken toe\n  // Stap 4: Importeer en test\n  // Stap 5: Voeg een beschrijving toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een beschrijving toe",
        "text": "Met DESCRIPTION en LOCATION krijgt de afspraak meer context.",
        "code": "// Stap 5: Voeg een beschrijving toe\n// Agenda-bestand maken\n// Genereer een ICS-bestand dat je in je agenda importeert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Agenda-bestand maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer een ICS-bestand dat je in je agenda importeert.');\n  // Stap 1: Bouw een afspraak\n  // Stap 2: Schrijf het bestand\n  // Stap 3: Voeg meerdere afspraken toe\n  // Stap 4: Importeer en test\n  // Stap 5: Voeg een beschrijving toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Controleer de tijdzone als je met andere landen werkt.",
      "Test met één afspraak voordat je een hele agenda genereert."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "website-monitor",
    "title": "Website-monitor",
    "emoji": "📡",
    "category": "Automatisering",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Meld wanneer de inhoud van een webpagina verandert.",
    "description": "Je leert een hash van de pagina-inhoud vergelijken en een logbestand bijhouden. Je bouwt een eenvoudige monitor met een interval.",
    "learn": [
      "requests",
      "hashlib",
      "tijd",
      "loggen"
    ],
    "steps": [
      {
        "title": "Haal de pagina op",
        "text": "Gebruik een user-agent en een time-out.",
        "code": "// Stap 1: Haal de pagina op\n// Website-monitor\n// Meld wanneer de inhoud van een webpagina verandert.\n// Categorie: Automatisering"
      },
      {
        "title": "Maak een vingerafdruk",
        "text": "Een hash maakt vergelijken makkelijk en compact.",
        "code": "// Stap 2: Maak een vingerafdruk\n// Website-monitor\n// Meld wanneer de inhoud van een webpagina verandert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Website-monitor',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Vergelijk met de vorige meting",
        "text": "Bewaar de laatste hash in een bestand.",
        "code": "// Stap 3: Vergelijk met de vorige meting\n// Website-monitor\n// Meld wanneer de inhoud van een webpagina verandert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Website-monitor',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meld wanneer de inhoud van een webpagina verandert.');\n  // Stap 1: Haal de pagina op\n  // Stap 2: Maak een vingerafdruk\n  // Stap 3: Vergelijk met de vorige meting\n  // Stap 4: Maak een melding\n  // Stap 5: Herhaal met een interval\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een melding",
        "text": "Print een duidelijke regel met tijdstip.",
        "code": "// Stap 4: Maak een melding\n// Website-monitor\n// Meld wanneer de inhoud van een webpagina verandert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Website-monitor',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meld wanneer de inhoud van een webpagina verandert.');\n  // Stap 1: Haal de pagina op\n  // Stap 2: Maak een vingerafdruk\n  // Stap 3: Vergelijk met de vorige meting\n  // Stap 4: Maak een melding\n  // Stap 5: Herhaal met een interval\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Herhaal met een interval",
        "text": "Gebruik time.sleep tussen controles.",
        "code": "// Stap 5: Herhaal met een interval\n// Website-monitor\n// Meld wanneer de inhoud van een webpagina verandert.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Website-monitor',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meld wanneer de inhoud van een webpagina verandert.');\n  // Stap 1: Haal de pagina op\n  // Stap 2: Maak een vingerafdruk\n  // Stap 3: Vergelijk met de vorige meting\n  // Stap 4: Maak een melding\n  // Stap 5: Herhaal met een interval\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Respecteer de regels van een website en vraag geen pagina's op die je niet mag bezoeken.",
      "Test met een pagina die je zelf beheert."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "factuur-nummering",
    "title": "Factuurnummers maken",
    "emoji": "🧾",
    "category": "Automatisering",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Genereer oplopende factuurnummers zonder dubbele nummers.",
    "description": "Je leert een teller in een bestand bewaren en nette nummers formatteren. Dit is een kleine maar nuttige administratietool.",
    "learn": [
      "bestanden",
      "tellers",
      "formatteren",
      "administratie"
    ],
    "steps": [
      {
        "title": "Lees het laatste nummer",
        "text": "Begin bij 1 als het bestand nog niet bestaat.",
        "code": "// Stap 1: Lees het laatste nummer\n// Factuurnummers maken\n// Genereer oplopende factuurnummers zonder dubbele nummers.\n// Categorie: Automatisering"
      },
      {
        "title": "Maak een nieuw nummer",
        "text": "Verhoog de teller en schrijf hem direct terug.",
        "code": "// Stap 2: Maak een nieuw nummer\n// Factuurnummers maken\n// Genereer oplopende factuurnummers zonder dubbele nummers.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Factuurnummers maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Toon het resultaat",
        "text": "Test of de nummers netjes oplopen.",
        "code": "// Stap 3: Toon het resultaat\n// Factuurnummers maken\n// Genereer oplopende factuurnummers zonder dubbele nummers.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Factuurnummers maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer oplopende factuurnummers zonder dubbele nummers.');\n  // Stap 1: Lees het laatste nummer\n  // Stap 2: Maak een nieuw nummer\n  // Stap 3: Toon het resultaat\n  // Stap 4: Voeg een jaartal toe\n  // Stap 5: Maak een back-up\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voeg een jaartal toe",
        "text": "Veel administraties gebruiken een jaartal in het nummer.",
        "code": "// Stap 4: Voeg een jaartal toe\n// Factuurnummers maken\n// Genereer oplopende factuurnummers zonder dubbele nummers.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Factuurnummers maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer oplopende factuurnummers zonder dubbele nummers.');\n  // Stap 1: Lees het laatste nummer\n  // Stap 2: Maak een nieuw nummer\n  // Stap 3: Toon het resultaat\n  // Stap 4: Voeg een jaartal toe\n  // Stap 5: Maak een back-up\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een back-up",
        "text": "Kopieer de teller voordat je hem voor echt gebruikt.",
        "code": "// Stap 5: Maak een back-up\n// Factuurnummers maken\n// Genereer oplopende factuurnummers zonder dubbele nummers.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Factuurnummers maken',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer oplopende factuurnummers zonder dubbele nummers.');\n  // Stap 1: Lees het laatste nummer\n  // Stap 2: Maak een nieuw nummer\n  // Stap 3: Toon het resultaat\n  // Stap 4: Voeg een jaartal toe\n  // Stap 5: Maak een back-up\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik dit niet als officiële boekhouding zonder controle.",
      "Maak een back-up van je tellerbestand."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "map-opruimer",
    "title": "Dubbele bestanden vinden",
    "emoji": "🧹",
    "category": "Automatisering",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Vind dubbele bestanden met hashes en verwijder ze veilig.",
    "description": "Je leert bestanden groeperen op grootte en hash. Je bouwt een dry-run en verwijdert pas na bevestiging, zodat je nooit per ongeluk data verliest.",
    "learn": [
      "hashlib",
      "pathlib",
      "object",
      "dry-run"
    ],
    "steps": [
      {
        "title": "Groepeer op grootte",
        "text": "Bestanden met een andere grootte kunnen nooit identiek zijn.",
        "code": "// Stap 1: Groepeer op grootte\n// Dubbele bestanden vinden\n// Vind dubbele bestanden met hashes en verwijder ze veilig.\n// Categorie: Automatisering"
      },
      {
        "title": "Hash alleen kansrijke groepen",
        "text": "Dit bespaart tijd bij grote mappen.",
        "code": "// Stap 2: Hash alleen kansrijke groepen\n// Dubbele bestanden vinden\n// Vind dubbele bestanden met hashes en verwijder ze veilig.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dubbele bestanden vinden',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Toon de dubbelen",
        "text": "Print elke groep met dezelfde inhoud.",
        "code": "// Stap 3: Toon de dubbelen\n// Dubbele bestanden vinden\n// Vind dubbele bestanden met hashes en verwijder ze veilig.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dubbele bestanden vinden',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vind dubbele bestanden met hashes en verwijder ze veilig.');\n  // Stap 1: Groepeer op grootte\n  // Stap 2: Hash alleen kansrijke groepen\n  // Stap 3: Toon de dubbelen\n  // Stap 4: Verwijder alleen na bevestiging\n  // Stap 5: Maak een log\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Verwijder alleen na bevestiging",
        "text": "Houd altijd één bestand per groep.",
        "code": "// Stap 4: Verwijder alleen na bevestiging\n// Dubbele bestanden vinden\n// Vind dubbele bestanden met hashes en verwijder ze veilig.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dubbele bestanden vinden',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vind dubbele bestanden met hashes en verwijder ze veilig.');\n  // Stap 1: Groepeer op grootte\n  // Stap 2: Hash alleen kansrijke groepen\n  // Stap 3: Toon de dubbelen\n  // Stap 4: Verwijder alleen na bevestiging\n  // Stap 5: Maak een log\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een log",
        "text": "Bewaar wat je hebt verwijderd.",
        "code": "// Stap 5: Maak een log\n// Dubbele bestanden vinden\n// Vind dubbele bestanden met hashes en verwijder ze veilig.\n// Categorie: Automatisering\n\nconst state = {\n  project: 'Dubbele bestanden vinden',\n  categorie: 'Automatisering',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Vind dubbele bestanden met hashes en verwijder ze veilig.');\n  // Stap 1: Groepeer op grootte\n  // Stap 2: Hash alleen kansrijke groepen\n  // Stap 3: Toon de dubbelen\n  // Stap 4: Verwijder alleen na bevestiging\n  // Stap 5: Maak een log\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test op een kopie van je map.",
      "Verwijder nooit automatisch zonder bevestiging."
    ],
    "next": [
      "downloads-sorteren",
      "bestanden-hernoemen"
    ],
    "custom": false
  },
  {
    "id": "qr-generator",
    "title": "QR-code maken",
    "emoji": "🔳",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "30 min",
    "summary": "Zet een link of tekst om in een QR-code.",
    "description": "Je leert een kleine bibliotheek gebruiken en een afbeelding opslaan. QR-codes zijn handig voor posters, werkstukken en uitnodigingen.",
    "learn": [
      "qrcode",
      "afbeeldingen",
      "tekst",
      "delen"
    ],
    "steps": [
      {
        "title": "Installeer qrcode",
        "text": "De bibliotheek genereert de code; Canvas slaat hem op.",
        "code": "// Stap 1: Installeer qrcode\n// QR-code maken\n// Zet een link of tekst om in een QR-code.\n// Categorie: Handige tools"
      },
      {
        "title": "Maak een QR-code",
        "text": "De tekst mag een URL of een korte boodschap zijn.",
        "code": "// Stap 2: Maak een QR-code\n// QR-code maken\n// Zet een link of tekst om in een QR-code.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'QR-code maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Pas de kleuren aan",
        "text": "Met een QRCode-object stel je kleuren en foutcorrectie in.",
        "code": "// Stap 3: Pas de kleuren aan\n// QR-code maken\n// Zet een link of tekst om in een QR-code.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'QR-code maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een link of tekst om in een QR-code.');\n  // Stap 1: Installeer qrcode\n  // Stap 2: Maak een QR-code\n  // Stap 3: Pas de kleuren aan\n  // Stap 4: Test de code\n  // Stap 5: Maak een set\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Test de code",
        "text": "Scan hem met je telefoon voordat je hem op een poster zet.",
        "code": "// Stap 4: Test de code\n// QR-code maken\n// Zet een link of tekst om in een QR-code.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'QR-code maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een link of tekst om in een QR-code.');\n  // Stap 1: Installeer qrcode\n  // Stap 2: Maak een QR-code\n  // Stap 3: Pas de kleuren aan\n  // Stap 4: Test de code\n  // Stap 5: Maak een set\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een set",
        "text": "Genereer meerdere codes uit een lijst.",
        "code": "// Stap 5: Maak een set\n// QR-code maken\n// Zet een link of tekst om in een QR-code.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'QR-code maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zet een link of tekst om in een QR-code.');\n  // Stap 1: Installeer qrcode\n  // Stap 2: Maak een QR-code\n  // Stap 3: Pas de kleuren aan\n  // Stap 4: Test de code\n  // Stap 5: Maak een set\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de QR-code op papier en op een scherm.",
      "Gebruik voldoende rand zodat scanners de code herkennen."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "eenheid-converter",
    "title": "Eenheden omrekenen",
    "emoji": "📏",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Reken kilometers, kilo's en liters om.",
    "description": "Je leert een dictionary met factoren gebruiken en invoer valideren. Je bouwt een converter die met één regel code nieuwe eenheden kan krijgen.",
    "learn": [
      "object",
      "floats",
      "validatie",
      "wiskunde"
    ],
    "steps": [
      {
        "title": "Bepaal de factoren",
        "text": "Alles wordt eerst omgerekend naar de basiseenheid.",
        "code": "// Stap 1: Bepaal de factoren\n// Eenheden omrekenen\n// Reken kilometers, kilo\\'s en liters om.\n// Categorie: Handige tools"
      },
      {
        "title": "Reken om",
        "text": "Van bron naar basis en daarna naar doel.",
        "code": "// Stap 2: Reken om\n// Eenheden omrekenen\n// Reken kilometers, kilo\\'s en liters om.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Eenheden omrekenen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Vraag de gebruiker om invoer",
        "text": "Vang fouten op en toon een duidelijke melding.",
        "code": "// Stap 3: Vraag de gebruiker om invoer\n// Eenheden omrekenen\n// Reken kilometers, kilo\\'s en liters om.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Eenheden omrekenen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Reken kilometers, kilo\\'s en liters om.');\n  // Stap 1: Bepaal de factoren\n  // Stap 2: Reken om\n  // Stap 3: Vraag de gebruiker om invoer\n  // Stap 4: Voeg gewicht toe\n  // Stap 5: Maak een tabel\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voeg gewicht toe",
        "text": "Gebruik een tweede dictionary of een voorvoegsel.",
        "code": "// Stap 4: Voeg gewicht toe\n// Eenheden omrekenen\n// Reken kilometers, kilo\\'s en liters om.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Eenheden omrekenen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Reken kilometers, kilo\\'s en liters om.');\n  // Stap 1: Bepaal de factoren\n  // Stap 2: Reken om\n  // Stap 3: Vraag de gebruiker om invoer\n  // Stap 4: Voeg gewicht toe\n  // Stap 5: Maak een tabel\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een tabel",
        "text": "Toon meerdere conversies in één keer.",
        "code": "// Stap 5: Maak een tabel\n// Eenheden omrekenen\n// Reken kilometers, kilo\\'s en liters om.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Eenheden omrekenen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Reken kilometers, kilo\\'s en liters om.');\n  // Stap 1: Bepaal de factoren\n  // Stap 2: Reken om\n  // Stap 3: Vraag de gebruiker om invoer\n  // Stap 4: Voeg gewicht toe\n  // Stap 5: Maak een tabel\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik punt als decimaalteken in je berekening.",
      "Test met nul en met negatieve waarden."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "tekst-teller",
    "title": "Tekst-teller",
    "emoji": "🔢",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "30 min",
    "summary": "Tel woorden, tekens en zinnen in een tekst.",
    "description": "Je leert strings splitsen en tellen. Je maakt een tool die je kunt gebruiken voor schoolopdrachten met een maximaal aantal woorden.",
    "learn": [
      "strings",
      "split",
      "tellen",
      "analyse"
    ],
    "steps": [
      {
        "title": "Lees de tekst",
        "text": "Vraag om een tekst of lees een bestand.",
        "code": "// Stap 1: Lees de tekst\n// Tekst-teller\n// Tel woorden, tekens en zinnen in een tekst.\n// Categorie: Handige tools"
      },
      {
        "title": "Tel woorden en tekens",
        "text": "Split op witruimte en gebruik len().",
        "code": "// Stap 2: Tel woorden en tekens\n// Tekst-teller\n// Tel woorden, tekens en zinnen in een tekst.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Tekst-teller',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Tel zinnen",
        "text": "Splits op leestekens en filter lege stukken.",
        "code": "// Stap 3: Tel zinnen\n// Tekst-teller\n// Tel woorden, tekens en zinnen in een tekst.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Tekst-teller',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel woorden, tekens en zinnen in een tekst.');\n  // Stap 1: Lees de tekst\n  // Stap 2: Tel woorden en tekens\n  // Stap 3: Tel zinnen\n  // Stap 4: Tel het vaakst voorkomende woord\n  // Stap 5: Waarschuw bij een limiet\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Tel het vaakst voorkomende woord",
        "text": "Een dictionary met tellers maakt dit eenvoudig.",
        "code": "// Stap 4: Tel het vaakst voorkomende woord\n// Tekst-teller\n// Tel woorden, tekens en zinnen in een tekst.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Tekst-teller',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel woorden, tekens en zinnen in een tekst.');\n  // Stap 1: Lees de tekst\n  // Stap 2: Tel woorden en tekens\n  // Stap 3: Tel zinnen\n  // Stap 4: Tel het vaakst voorkomende woord\n  // Stap 5: Waarschuw bij een limiet\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Waarschuw bij een limiet",
        "text": "Bij een opdracht met maximaal 500 woorden is dat direct bruikbaar.",
        "code": "// Stap 5: Waarschuw bij een limiet\n// Tekst-teller\n// Tel woorden, tekens en zinnen in een tekst.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Tekst-teller',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Tel woorden, tekens en zinnen in een tekst.');\n  // Stap 1: Lees de tekst\n  // Stap 2: Tel woorden en tekens\n  // Stap 3: Tel zinnen\n  // Stap 4: Tel het vaakst voorkomende woord\n  // Stap 5: Waarschuw bij een limiet\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met lege tekst en met alleen spaties.",
      "Tel emoji's niet als woorden als dat niet de bedoeling is."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "pdf-samenvoegen",
    "title": "PDF's samenvoegen",
    "emoji": "📚",
    "category": "Handige tools",
    "level": "Gemiddeld",
    "time": "50 min",
    "summary": "Voeg meerdere PDF-bestanden tot één document samen.",
    "description": "Je leert pypdf gebruiken en bestanden in een vaste volgorde verwerken. Handig voor werkstukken, formulieren en lesmateriaal.",
    "learn": [
      "pypdf",
      "pdf",
      "bestanden",
      "sorteren"
    ],
    "steps": [
      {
        "title": "Installeer pypdf",
        "text": "De bibliotheek leest en schrijft PDF-pagina's.",
        "code": "// Stap 1: Installeer pypdf\n// PDF\\'s samenvoegen\n// Voeg meerdere PDF-bestanden tot één document samen.\n// Categorie: Handige tools"
      },
      {
        "title": "Maak een writer",
        "text": "Voeg pagina's uit elk bestand toe.",
        "code": "// Stap 2: Maak een writer\n// PDF\\'s samenvoegen\n// Voeg meerdere PDF-bestanden tot één document samen.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'PDF\\'s samenvoegen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Schrijf het resultaat",
        "text": "Sla het samengevoegde document op.",
        "code": "// Stap 3: Schrijf het resultaat\n// PDF\\'s samenvoegen\n// Voeg meerdere PDF-bestanden tot één document samen.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'PDF\\'s samenvoegen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voeg meerdere PDF-bestanden tot één document samen.');\n  // Stap 1: Installeer pypdf\n  // Stap 2: Maak een writer\n  // Stap 3: Schrijf het resultaat\n  // Stap 4: Selecteer pagina\\'s\n  // Stap 5: Controleer het aantal pagina\\'s\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Selecteer pagina's",
        "text": "Je kunt ook maar een deel van een PDF toevoegen.",
        "code": "// Stap 4: Selecteer pagina's\n// PDF\\'s samenvoegen\n// Voeg meerdere PDF-bestanden tot één document samen.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'PDF\\'s samenvoegen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voeg meerdere PDF-bestanden tot één document samen.');\n  // Stap 1: Installeer pypdf\n  // Stap 2: Maak een writer\n  // Stap 3: Schrijf het resultaat\n  // Stap 4: Selecteer pagina\\'s\n  // Stap 5: Controleer het aantal pagina\\'s\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Controleer het aantal pagina's",
        "text": "Lees het resultaat terug en tel de pagina's.",
        "code": "// Stap 5: Controleer het aantal pagina's\n// PDF\\'s samenvoegen\n// Voeg meerdere PDF-bestanden tot één document samen.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'PDF\\'s samenvoegen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voeg meerdere PDF-bestanden tot één document samen.');\n  // Stap 1: Installeer pypdf\n  // Stap 2: Maak een writer\n  // Stap 3: Schrijf het resultaat\n  // Stap 4: Selecteer pagina\\'s\n  // Stap 5: Controleer het aantal pagina\\'s\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak een back-up van de originelen.",
      "Test met twee kleine PDF's voordat je grote bestanden verwerkt."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "excel-rapport",
    "title": "Excel-rapport maken",
    "emoji": "📊",
    "category": "Handige tools",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Schrijf data naar een Excel-bestand met opmaak.",
    "description": "Je leert openpyxl gebruiken: werkbladen maken, cellen vullen en koppen opmaken. Je bouwt een rapport dat je direct kunt delen.",
    "learn": [
      "openpyxl",
      "excel",
      "opmaak",
      "rapport"
    ],
    "steps": [
      {
        "title": "Maak een werkboek",
        "text": "Een nieuw werkboek heeft standaard één werkblad.",
        "code": "// Stap 1: Maak een werkboek\n// Excel-rapport maken\n// Schrijf data naar een Excel-bestand met opmaak.\n// Categorie: Handige tools"
      },
      {
        "title": "Vul de koppen",
        "text": "Maak de eerste rij vet en breed.",
        "code": "// Stap 2: Vul de koppen\n// Excel-rapport maken\n// Schrijf data naar een Excel-bestand met opmaak.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Excel-rapport maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg rijen toe",
        "text": "Schrijf de data regel voor regel.",
        "code": "// Stap 3: Voeg rijen toe\n// Excel-rapport maken\n// Schrijf data naar een Excel-bestand met opmaak.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Excel-rapport maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schrijf data naar een Excel-bestand met opmaak.');\n  // Stap 1: Maak een werkboek\n  // Stap 2: Vul de koppen\n  // Stap 3: Voeg rijen toe\n  // Stap 4: Maak kolommen leesbaar\n  // Stap 5: Sla het bestand op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak kolommen leesbaar",
        "text": "Stel de breedte in op basis van de inhoud.",
        "code": "// Stap 4: Maak kolommen leesbaar\n// Excel-rapport maken\n// Schrijf data naar een Excel-bestand met opmaak.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Excel-rapport maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schrijf data naar een Excel-bestand met opmaak.');\n  // Stap 1: Maak een werkboek\n  // Stap 2: Vul de koppen\n  // Stap 3: Voeg rijen toe\n  // Stap 4: Maak kolommen leesbaar\n  // Stap 5: Sla het bestand op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Sla het bestand op",
        "text": "Open het daarna in Excel of LibreOffice.",
        "code": "// Stap 5: Sla het bestand op\n// Excel-rapport maken\n// Schrijf data naar een Excel-bestand met opmaak.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Excel-rapport maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schrijf data naar een Excel-bestand met opmaak.');\n  // Stap 1: Maak een werkboek\n  // Stap 2: Vul de koppen\n  // Stap 3: Voeg rijen toe\n  // Stap 4: Maak kolommen leesbaar\n  // Stap 5: Sla het bestand op\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik geen formules als je alleen waarden nodig hebt.",
      "Test het bestand in de app waarin je het gaat gebruiken."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "klembord-tool",
    "title": "Klembord-tool",
    "emoji": "📋",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Bewaar meerdere stukjes tekst en plak ze terug.",
    "description": "Je leert de klembordfuncties van HTML en JavaScript gebruiken. Je bouwt een klein hulpmiddel voor veelgebruikte teksten.",
    "learn": [
      "HTML en JavaScript",
      "klembord",
      "knoppen",
      "tekst"
    ],
    "steps": [
      {
        "title": "Lees het klembord",
        "text": "HTML en JavaScript kan tekst van het systeemklembord lezen.",
        "code": "// Stap 1: Lees het klembord\n// Klembord-tool\n// Bewaar meerdere stukjes tekst en plak ze terug.\n// Categorie: Handige tools"
      },
      {
        "title": "Schrijf naar het klembord",
        "text": "Met clipboard_clear en clipboard_append zet je nieuwe tekst.",
        "code": "// Stap 2: Schrijf naar het klembord\n// Klembord-tool\n// Bewaar meerdere stukjes tekst en plak ze terug.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Klembord-tool',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een opslag",
        "text": "Bewaar favorieten in een lijst en toon ze als knoppen.",
        "code": "// Stap 3: Maak een opslag\n// Klembord-tool\n// Bewaar meerdere stukjes tekst en plak ze terug.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Klembord-tool',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar meerdere stukjes tekst en plak ze terug.');\n  // Stap 1: Lees het klembord\n  // Stap 2: Schrijf naar het klembord\n  // Stap 3: Maak een opslag\n  // Stap 4: Bewaar favorieten\n  // Stap 5: Toon het venster\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bewaar favorieten",
        "text": "Sla ze op in een JSON-bestand.",
        "code": "// Stap 4: Bewaar favorieten\n// Klembord-tool\n// Bewaar meerdere stukjes tekst en plak ze terug.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Klembord-tool',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar meerdere stukjes tekst en plak ze terug.');\n  // Stap 1: Lees het klembord\n  // Stap 2: Schrijf naar het klembord\n  // Stap 3: Maak een opslag\n  // Stap 4: Bewaar favorieten\n  // Stap 5: Toon het venster\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon het venster",
        "text": "Bij een klembordtool is een klein venster genoeg.",
        "code": "// Stap 5: Toon het venster\n// Klembord-tool\n// Bewaar meerdere stukjes tekst en plak ze terug.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Klembord-tool',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bewaar meerdere stukjes tekst en plak ze terug.');\n  // Stap 1: Lees het klembord\n  // Stap 2: Schrijf naar het klembord\n  // Stap 3: Maak een opslag\n  // Stap 4: Bewaar favorieten\n  // Stap 5: Toon het venster\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met tekst die emoji's bevat.",
      "Gebruik geen klembordtool voor wachtwoorden."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "bestandszoeker",
    "title": "Bestandszoeker",
    "emoji": "🔎",
    "category": "Handige tools",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Zoek bestanden op naam of extensie in een map.",
    "description": "Je leert rglob en filtering combineren. Je bouwt een zoektool die snel een overzicht geeft zonder Verkenner.",
    "learn": [
      "pathlib",
      "rglob",
      "filteren",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Zoek op naam",
        "text": "rglob zoekt in alle submappen.",
        "code": "// Stap 1: Zoek op naam\n// Bestandszoeker\n// Zoek bestanden op naam of extensie in een map.\n// Categorie: Handige tools"
      },
      {
        "title": "Zoek op extensie",
        "text": "Filter op suffix en negeer hoofdletters.",
        "code": "// Stap 2: Zoek op extensie\n// Bestandszoeker\n// Zoek bestanden op naam of extensie in een map.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Bestandszoeker',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Beperk de resultaten",
        "text": "Gebruik een teller en stop na 20 resultaten.",
        "code": "// Stap 3: Beperk de resultaten\n// Bestandszoeker\n// Zoek bestanden op naam of extensie in een map.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Bestandszoeker',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zoek bestanden op naam of extensie in een map.');\n  // Stap 1: Zoek op naam\n  // Stap 2: Zoek op extensie\n  // Stap 3: Beperk de resultaten\n  // Stap 4: Toon de nieuwste bestanden\n  // Stap 5: Maak een invoerveld\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon de nieuwste bestanden",
        "text": "Sorteer op wijzigingsdatum.",
        "code": "// Stap 4: Toon de nieuwste bestanden\n// Bestandszoeker\n// Zoek bestanden op naam of extensie in een map.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Bestandszoeker',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zoek bestanden op naam of extensie in een map.');\n  // Stap 1: Zoek op naam\n  // Stap 2: Zoek op extensie\n  // Stap 3: Beperk de resultaten\n  // Stap 4: Toon de nieuwste bestanden\n  // Stap 5: Maak een invoerveld\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een invoerveld",
        "text": "Met HTML en JavaScript kun je de zoekterm en map kiezen.",
        "code": "// Stap 5: Maak een invoerveld\n// Bestandszoeker\n// Zoek bestanden op naam of extensie in een map.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Bestandszoeker',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Zoek bestanden op naam of extensie in een map.');\n  // Stap 1: Zoek op naam\n  // Stap 2: Zoek op extensie\n  // Stap 3: Beperk de resultaten\n  // Stap 4: Toon de nieuwste bestanden\n  // Stap 5: Maak een invoerveld\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Zoek niet in systeemmappen als je niet weet wat je doet.",
      "Toon paden volledig, zodat je weet waar een bestand staat."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "wachtwoord-generator-plus",
    "title": "Sterke wachtwoorden maken",
    "emoji": "🔑",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "35 min",
    "summary": "Genereer veilige wachtwoorden met de secrets-module.",
    "description": "Je leert waarom random niet veilig is voor wachtwoorden en gebruikt secrets. Je maakt wachtwoorden met letters, cijfers en symbolen.",
    "learn": [
      "secrets",
      "strings",
      "wachtwoorden",
      "veiligheid"
    ],
    "steps": [
      {
        "title": "Kies de tekens",
        "text": "Gebruik een brede set tekens.",
        "code": "// Stap 1: Kies de tekens\n// Sterke wachtwoorden maken\n// Genereer veilige wachtwoorden met de secrets-module.\n// Categorie: Handige tools"
      },
      {
        "title": "Genereer een wachtwoord",
        "text": "secrets.choice is gemaakt voor beveiliging.",
        "code": "// Stap 2: Genereer een wachtwoord\n// Sterke wachtwoorden maken\n// Genereer veilige wachtwoorden met de secrets-module.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Sterke wachtwoorden maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Garandeer variatie",
        "text": "Zorg dat elk type teken minstens één keer voorkomt.",
        "code": "// Stap 3: Garandeer variatie\n// Sterke wachtwoorden maken\n// Genereer veilige wachtwoorden met de secrets-module.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Sterke wachtwoorden maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer veilige wachtwoorden met de secrets-module.');\n  // Stap 1: Kies de tekens\n  // Stap 2: Genereer een wachtwoord\n  // Stap 3: Garandeer variatie\n  // Stap 4: Toon de sterkte\n  // Stap 5: Maak meerdere wachtwoorden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Toon de sterkte",
        "text": "Geef een ruwe indicatie op basis van lengte en variatie.",
        "code": "// Stap 4: Toon de sterkte\n// Sterke wachtwoorden maken\n// Genereer veilige wachtwoorden met de secrets-module.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Sterke wachtwoorden maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer veilige wachtwoorden met de secrets-module.');\n  // Stap 1: Kies de tekens\n  // Stap 2: Genereer een wachtwoord\n  // Stap 3: Garandeer variatie\n  // Stap 4: Toon de sterkte\n  // Stap 5: Maak meerdere wachtwoorden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak meerdere wachtwoorden",
        "text": "Genereer een lijst voor meerdere accounts.",
        "code": "// Stap 5: Maak meerdere wachtwoorden\n// Sterke wachtwoorden maken\n// Genereer veilige wachtwoorden met de secrets-module.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Sterke wachtwoorden maken',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer veilige wachtwoorden met de secrets-module.');\n  // Stap 1: Kies de tekens\n  // Stap 2: Genereer een wachtwoord\n  // Stap 3: Garandeer variatie\n  // Stap 4: Toon de sterkte\n  // Stap 5: Maak meerdere wachtwoorden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik nooit random.choice voor wachtwoorden.",
      "Bewaar gegenereerde wachtwoorden in een wachtwoordmanager."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "json-formatter",
    "title": "JSON netjes formatteren",
    "emoji": "🧩",
    "category": "Handige tools",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Maak rommelige JSON leesbaar en controleer fouten.",
    "description": "Je leert json.loads en json.dumps gebruiken. Je bouwt een tool die fouten aanwijst en de tekst netjes inspringt.",
    "learn": [
      "json",
      "fouten",
      "formatteren",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Lees JSON",
        "text": "json.loads zet tekst om naar JavaScript-dictionaries en lijsten.",
        "code": "// Stap 1: Lees JSON\n// JSON netjes formatteren\n// Maak rommelige JSON leesbaar en controleer fouten.\n// Categorie: Handige tools"
      },
      {
        "title": "Formatteer netjes",
        "text": "Met indent en ensure_ascii krijg je leesbare Nederlandse tekst.",
        "code": "// Stap 2: Formatteer netjes\n// JSON netjes formatteren\n// Maak rommelige JSON leesbaar en controleer fouten.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'JSON netjes formatteren',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Vang fouten op",
        "text": "JSONDecodeError vertelt waar het misgaat.",
        "code": "// Stap 3: Vang fouten op\n// JSON netjes formatteren\n// Maak rommelige JSON leesbaar en controleer fouten.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'JSON netjes formatteren',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak rommelige JSON leesbaar en controleer fouten.');\n  // Stap 1: Lees JSON\n  // Stap 2: Formatteer netjes\n  // Stap 3: Vang fouten op\n  // Stap 4: Lees een bestand\n  // Stap 5: Test met een fout\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Lees een bestand",
        "text": "Gebruik utf-8 en schrijf het resultaat naar een nieuw bestand.",
        "code": "// Stap 4: Lees een bestand\n// JSON netjes formatteren\n// Maak rommelige JSON leesbaar en controleer fouten.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'JSON netjes formatteren',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak rommelige JSON leesbaar en controleer fouten.');\n  // Stap 1: Lees JSON\n  // Stap 2: Formatteer netjes\n  // Stap 3: Vang fouten op\n  // Stap 4: Lees een bestand\n  // Stap 5: Test met een fout\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test met een fout",
        "text": "Verwijder een komma of haakje en kijk naar de melding.",
        "code": "// Stap 5: Test met een fout\n// JSON netjes formatteren\n// Maak rommelige JSON leesbaar en controleer fouten.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'JSON netjes formatteren',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak rommelige JSON leesbaar en controleer fouten.');\n  // Stap 1: Lees JSON\n  // Stap 2: Formatteer netjes\n  // Stap 3: Vang fouten op\n  // Stap 4: Lees een bestand\n  // Stap 5: Test met een fout\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik geen eval voor JSON.",
      "Bewaar het originele bestand voordat je het overschrijft."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "image-resizer",
    "title": "Afbeeldingen verkleinen",
    "emoji": "🗂️",
    "category": "Handige tools",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Verklein een hele map foto's in één keer.",
    "description": "Je leert Canvas gebruiken voor batchverwerking. Je maakt een kopieermap en houdt de originele bestanden veilig.",
    "learn": [
      "Canvas",
      "batch",
      "afbeeldingen",
      "mappen"
    ],
    "steps": [
      {
        "title": "Kies een map",
        "text": "Lees alleen afbeeldingen en maak een uitvoermap.",
        "code": "// Stap 1: Kies een map\n// Afbeeldingen verkleinen\n// Verklein een hele map foto\\'s in één keer.\n// Categorie: Handige tools"
      },
      {
        "title": "Verklein één afbeelding",
        "text": "thumbnail houdt de verhouding intact.",
        "code": "// Stap 2: Verklein één afbeelding\n// Afbeeldingen verkleinen\n// Verklein een hele map foto\\'s in één keer.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Afbeeldingen verkleinen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Verwerk de hele map",
        "text": "Sla fouten per bestand over.",
        "code": "// Stap 3: Verwerk de hele map\n// Afbeeldingen verkleinen\n// Verklein een hele map foto\\'s in één keer.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Afbeeldingen verkleinen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verklein een hele map foto\\'s in één keer.');\n  // Stap 1: Kies een map\n  // Stap 2: Verklein één afbeelding\n  // Stap 3: Verwerk de hele map\n  // Stap 4: Behoud de bestandsnaam\n  // Stap 5: Toon de besparing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Behoud de bestandsnaam",
        "text": "Gebruik dezelfde naam in de uitvoermap.",
        "code": "// Stap 4: Behoud de bestandsnaam\n// Afbeeldingen verkleinen\n// Verklein een hele map foto\\'s in één keer.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Afbeeldingen verkleinen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verklein een hele map foto\\'s in één keer.');\n  // Stap 1: Kies een map\n  // Stap 2: Verklein één afbeelding\n  // Stap 3: Verwerk de hele map\n  // Stap 4: Behoud de bestandsnaam\n  // Stap 5: Toon de besparing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon de besparing",
        "text": "Vergelijk de bestandsgroottes.",
        "code": "// Stap 5: Toon de besparing\n// Afbeeldingen verkleinen\n// Verklein een hele map foto\\'s in één keer.\n// Categorie: Handige tools\n\nconst state = {\n  project: 'Afbeeldingen verkleinen',\n  categorie: 'Handige tools',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verklein een hele map foto\\'s in één keer.');\n  // Stap 1: Kies een map\n  // Stap 2: Verklein één afbeelding\n  // Stap 3: Verwerk de hele map\n  // Stap 4: Behoud de bestandsnaam\n  // Stap 5: Toon de besparing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Maak altijd een kopie; verkleinen is niet omkeerbaar.",
      "Test met één foto voordat je honderden bestanden verwerkt."
    ],
    "next": [
      "todo-lijst",
      "wachtwoord-generator"
    ],
    "custom": false
  },
  {
    "id": "csv-analyse",
    "title": "CSV-analyse",
    "emoji": "📈",
    "category": "Data & AI",
    "level": "Beginner",
    "time": "50 min",
    "summary": "Lees een CSV en bereken gemiddelden per groep.",
    "description": "Je leert het csv-module gebruiken en data groeperen. Je bouwt een klein analyserapport zonder arrays en objecten.",
    "learn": [
      "csv",
      "object",
      "gemiddelde",
      "groeperen"
    ],
    "steps": [
      {
        "title": "Lees de CSV",
        "text": "DictReader maakt van elke rij een dictionary.",
        "code": "// Stap 1: Lees de CSV\n// CSV-analyse\n// Lees een CSV en bereken gemiddelden per groep.\n// Categorie: Data & AI"
      },
      {
        "title": "Groepeer per vak",
        "text": "Bewaar de cijfers per vak in een dictionary.",
        "code": "// Stap 2: Groepeer per vak\n// CSV-analyse\n// Lees een CSV en bereken gemiddelden per groep.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'CSV-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken het gemiddelde",
        "text": "Deel de som door het aantal.",
        "code": "// Stap 3: Bereken het gemiddelde\n// CSV-analyse\n// Lees een CSV en bereken gemiddelden per groep.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'CSV-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Lees een CSV en bereken gemiddelden per groep.');\n  // Stap 1: Lees de CSV\n  // Stap 2: Groepeer per vak\n  // Stap 3: Bereken het gemiddelde\n  // Stap 4: Sorteer het rapport\n  // Stap 5: Valideer de invoer\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Sorteer het rapport",
        "text": "Toon het hoogste gemiddelde eerst.",
        "code": "// Stap 4: Sorteer het rapport\n// CSV-analyse\n// Lees een CSV en bereken gemiddelden per groep.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'CSV-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Lees een CSV en bereken gemiddelden per groep.');\n  // Stap 1: Lees de CSV\n  // Stap 2: Groepeer per vak\n  // Stap 3: Bereken het gemiddelde\n  // Stap 4: Sorteer het rapport\n  // Stap 5: Valideer de invoer\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Valideer de invoer",
        "text": "Sla rijen met een ongeldig cijfer over.",
        "code": "// Stap 5: Valideer de invoer\n// CSV-analyse\n// Lees een CSV en bereken gemiddelden per groep.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'CSV-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Lees een CSV en bereken gemiddelden per groep.');\n  // Stap 1: Lees de CSV\n  // Stap 2: Groepeer per vak\n  // Stap 3: Bereken het gemiddelde\n  // Stap 4: Sorteer het rapport\n  // Stap 5: Valideer de invoer\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Open je CSV eerst in een teksteditor en controleer de kolomnamen.",
      "Gebruik Decimal als je met geld rekent."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "verkoop-dashboard",
    "title": "Verkoopdashboard",
    "emoji": "🏪",
    "category": "Data & AI",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Analyseer verkopen per product en maand.",
    "description": "Je leert data groeperen, totalen berekenen en een tekstueel dashboard maken. Je kunt hetzelfde patroon gebruiken voor elke verkooplijst.",
    "learn": [
      "object",
      "groeperen",
      "totalen",
      "rapport"
    ],
    "steps": [
      {
        "title": "Maak de data",
        "text": "Gebruik een lijst met dictionaries als eenvoudige dataset.",
        "code": "// Stap 1: Maak de data\n// Verkoopdashboard\n// Analyseer verkopen per product en maand.\n// Categorie: Data & AI"
      },
      {
        "title": "Bereken omzet per product",
        "text": "Vermenigvuldig aantal met prijs.",
        "code": "// Stap 2: Bereken omzet per product\n// Verkoopdashboard\n// Analyseer verkopen per product en maand.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Verkoopdashboard',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Groepeer per maand",
        "text": "Een tweede dictionary laat de trend zien.",
        "code": "// Stap 3: Groepeer per maand\n// Verkoopdashboard\n// Analyseer verkopen per product en maand.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Verkoopdashboard',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer verkopen per product en maand.');\n  // Stap 1: Maak de data\n  // Stap 2: Bereken omzet per product\n  // Stap 3: Groepeer per maand\n  // Stap 4: Maak een ranglijst\n  // Stap 5: Voeg een totaal toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een ranglijst",
        "text": "Sorteer producten op omzet.",
        "code": "// Stap 4: Maak een ranglijst\n// Verkoopdashboard\n// Analyseer verkopen per product en maand.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Verkoopdashboard',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer verkopen per product en maand.');\n  // Stap 1: Maak de data\n  // Stap 2: Bereken omzet per product\n  // Stap 3: Groepeer per maand\n  // Stap 4: Maak een ranglijst\n  // Stap 5: Voeg een totaal toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een totaal toe",
        "text": "Tel alle omzet op en toon de beste maand.",
        "code": "// Stap 5: Voeg een totaal toe\n// Verkoopdashboard\n// Analyseer verkopen per product en maand.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Verkoopdashboard',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer verkopen per product en maand.');\n  // Stap 1: Maak de data\n  // Stap 2: Bereken omzet per product\n  // Stap 3: Groepeer per maand\n  // Stap 4: Maak een ranglijst\n  // Stap 5: Voeg een totaal toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Controleer of prijzen inclusief of exclusief btw zijn.",
      "Rond pas op het einde af."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "sentiment-analyse",
    "title": "Sentiment-analyse",
    "emoji": "😊",
    "category": "Data & AI",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Bepaal of een recensie positief of negatief is.",
    "description": "Je leert tekst opsplitsen en woorden wegen. Je bouwt een eenvoudige maar uitlegbare sentimentanalyser met eigen woordenlijsten.",
    "learn": [
      "tekst",
      "object",
      "sentiment",
      "analyse"
    ],
    "steps": [
      {
        "title": "Maak woordlijsten",
        "text": "Positieve en negatieve woorden krijgen een gewicht.",
        "code": "// Stap 1: Maak woordlijsten\n// Sentiment-analyse\n// Bepaal of een recensie positief of negatief is.\n// Categorie: Data & AI"
      },
      {
        "title": "Verdeel de tekst in woorden",
        "text": "Verwijder leestekens en zet alles op kleine letters.",
        "code": "// Stap 2: Verdeel de tekst in woorden\n// Sentiment-analyse\n// Bepaal of een recensie positief of negatief is.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sentiment-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken de score",
        "text": "Tel positieve en negatieve gewichten op.",
        "code": "// Stap 3: Bereken de score\n// Sentiment-analyse\n// Bepaal of een recensie positief of negatief is.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sentiment-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bepaal of een recensie positief of negatief is.');\n  // Stap 1: Maak woordlijsten\n  // Stap 2: Verdeel de tekst in woorden\n  // Stap 3: Bereken de score\n  // Stap 4: Geef een label\n  // Stap 5: Test meerdere teksten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Geef een label",
        "text": "Bij nul is de tekst neutraal.",
        "code": "// Stap 4: Geef een label\n// Sentiment-analyse\n// Bepaal of een recensie positief of negatief is.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sentiment-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bepaal of een recensie positief of negatief is.');\n  // Stap 1: Maak woordlijsten\n  // Stap 2: Verdeel de tekst in woorden\n  // Stap 3: Bereken de score\n  // Stap 4: Geef een label\n  // Stap 5: Test meerdere teksten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test meerdere teksten",
        "text": "Vergelijk korte en lange recensies.",
        "code": "// Stap 5: Test meerdere teksten\n// Sentiment-analyse\n// Bepaal of een recensie positief of negatief is.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Sentiment-analyse',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bepaal of een recensie positief of negatief is.');\n  // Stap 1: Maak woordlijsten\n  // Stap 2: Verdeel de tekst in woorden\n  // Stap 3: Bereken de score\n  // Stap 4: Geef een label\n  // Stap 5: Test meerdere teksten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Woordenlijsten zijn taalafhankelijk; test Nederlandse teksten.",
      "Ontkenningen zoals 'niet goed' vragen extra regels."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "kmeans-kleuren",
    "title": "Kleuren groeperen met k-means",
    "emoji": "🎨",
    "category": "Data & AI",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Haal de belangrijkste kleuren uit een foto.",
    "description": "Je leert k-means stap voor stap: punten toewijzen, gemiddelden berekenen en herhalen. Je gebruikt alleen JavaScript en Canvas.",
    "learn": [
      "k-means",
      "clustering",
      "Canvas",
      "wiskunde"
    ],
    "steps": [
      {
        "title": "Lees de pixels",
        "text": "Verklein de foto zodat het algoritme snel blijft.",
        "code": "// Stap 1: Lees de pixels\n// Kleuren groeperen met k-means\n// Haal de belangrijkste kleuren uit een foto.\n// Categorie: Data & AI"
      },
      {
        "title": "Kies startpunten",
        "text": "Kies willekeurige pixels als beginnende clusters.",
        "code": "// Stap 2: Kies startpunten\n// Kleuren groeperen met k-means\n// Haal de belangrijkste kleuren uit een foto.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Kleuren groeperen met k-means',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Wijs pixels toe",
        "text": "Elke pixel hoort bij het dichtstbijzijnde centrum.",
        "code": "// Stap 3: Wijs pixels toe\n// Kleuren groeperen met k-means\n// Haal de belangrijkste kleuren uit een foto.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Kleuren groeperen met k-means',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Haal de belangrijkste kleuren uit een foto.');\n  // Stap 1: Lees de pixels\n  // Stap 2: Kies startpunten\n  // Stap 3: Wijs pixels toe\n  // Stap 4: Bereken nieuwe centra\n  // Stap 5: Herhaal en toon\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Bereken nieuwe centra",
        "text": "Het gemiddelde van een groep wordt het nieuwe centrum.",
        "code": "// Stap 4: Bereken nieuwe centra\n// Kleuren groeperen met k-means\n// Haal de belangrijkste kleuren uit een foto.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Kleuren groeperen met k-means',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Haal de belangrijkste kleuren uit een foto.');\n  // Stap 1: Lees de pixels\n  // Stap 2: Kies startpunten\n  // Stap 3: Wijs pixels toe\n  // Stap 4: Bereken nieuwe centra\n  // Stap 5: Herhaal en toon\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Herhaal en toon",
        "text": "Na enkele rondes krijg je de dominante kleuren.",
        "code": "// Stap 5: Herhaal en toon\n// Kleuren groeperen met k-means\n// Haal de belangrijkste kleuren uit een foto.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Kleuren groeperen met k-means',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Haal de belangrijkste kleuren uit een foto.');\n  // Stap 1: Lees de pixels\n  // Stap 2: Kies startpunten\n  // Stap 3: Wijs pixels toe\n  // Stap 4: Bereken nieuwe centra\n  // Stap 5: Herhaal en toon\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik een kleine afbeelding; k-means is rekenintensief.",
      "Vaste random seeds maken je resultaat reproduceerbaar."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "lineaire-regressie",
    "title": "Lineaire regressie",
    "emoji": "📉",
    "category": "Data & AI",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Voorspel een waarde met een rechte lijn.",
    "description": "Je leert de kleinste-kwadratenmethode toepassen zonder library. Je berekent richtingscoëfficiënt en intercept en meet de fout.",
    "learn": [
      "statistiek",
      "regressie",
      "wiskunde",
      "voorspellen"
    ],
    "steps": [
      {
        "title": "Maak meetpunten",
        "text": "Gebruik uren studie en het behaalde cijfer.",
        "code": "// Stap 1: Maak meetpunten\n// Lineaire regressie\n// Voorspel een waarde met een rechte lijn.\n// Categorie: Data & AI"
      },
      {
        "title": "Bereken het gemiddelde",
        "text": "Je hebt de gemiddelden van x en y nodig.",
        "code": "// Stap 2: Bereken het gemiddelde\n// Lineaire regressie\n// Voorspel een waarde met een rechte lijn.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Lineaire regressie',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Bereken de lijn",
        "text": "De formule voor de helling gebruikt covariante en variantie.",
        "code": "// Stap 3: Bereken de lijn\n// Lineaire regressie\n// Voorspel een waarde met een rechte lijn.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Lineaire regressie',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voorspel een waarde met een rechte lijn.');\n  // Stap 1: Maak meetpunten\n  // Stap 2: Bereken het gemiddelde\n  // Stap 3: Bereken de lijn\n  // Stap 4: Voorspel en meet de fout\n  // Stap 5: Voeg een voorspelling toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Voorspel en meet de fout",
        "text": "De gemiddelde absolute fout maakt de kwaliteit zichtbaar.",
        "code": "// Stap 4: Voorspel en meet de fout\n// Lineaire regressie\n// Voorspel een waarde met een rechte lijn.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Lineaire regressie',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voorspel een waarde met een rechte lijn.');\n  // Stap 1: Maak meetpunten\n  // Stap 2: Bereken het gemiddelde\n  // Stap 3: Bereken de lijn\n  // Stap 4: Voorspel en meet de fout\n  // Stap 5: Voeg een voorspelling toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een voorspelling toe",
        "text": "Gebruik de lijn voor een nieuwe waarde.",
        "code": "// Stap 5: Voeg een voorspelling toe\n// Lineaire regressie\n// Voorspel een waarde met een rechte lijn.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Lineaire regressie',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voorspel een waarde met een rechte lijn.');\n  // Stap 1: Maak meetpunten\n  // Stap 2: Bereken het gemiddelde\n  // Stap 3: Bereken de lijn\n  // Stap 4: Voorspel en meet de fout\n  // Stap 5: Voeg een voorspelling toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Een rechte lijn werkt alleen als de relatie ongeveer lineair is.",
      "Voorspel niet buiten het bereik van je data zonder waarschuwing."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "perceptron",
    "title": "Een perceptron bouwen",
    "emoji": "🧠",
    "category": "Data & AI",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Leer een computer om punten te classificeren.",
    "description": "Je bouwt een enkel neuraal netwerkje vanaf nul. Je leert gewichten aanpassen met de fout en ziet hoe leren in kleine stappen werkt.",
    "learn": [
      "neurale netwerken",
      "gewichten",
      "leren",
      "classificatie"
    ],
    "steps": [
      {
        "title": "Maak een dataset",
        "text": "Twee klassen die lineair te scheiden zijn.",
        "code": "// Stap 1: Maak een dataset\n// Een perceptron bouwen\n// Leer een computer om punten te classificeren.\n// Categorie: Data & AI"
      },
      {
        "title": "Initialiseer gewichten",
        "text": "Begin met kleine willekeurige waarden.",
        "code": "// Stap 2: Initialiseer gewichten\n// Een perceptron bouwen\n// Leer een computer om punten te classificeren.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Een perceptron bouwen',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voorspel",
        "text": "Een stapfunctie bepaalt de klasse.",
        "code": "// Stap 3: Voorspel\n// Een perceptron bouwen\n// Leer een computer om punten te classificeren.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Een perceptron bouwen',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Leer een computer om punten te classificeren.');\n  // Stap 1: Maak een dataset\n  // Stap 2: Initialiseer gewichten\n  // Stap 3: Voorspel\n  // Stap 4: Train het model\n  // Stap 5: Test het model\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Train het model",
        "text": "Pas gewichten aan bij elke fout.",
        "code": "// Stap 4: Train het model\n// Een perceptron bouwen\n// Leer een computer om punten te classificeren.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Een perceptron bouwen',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Leer een computer om punten te classificeren.');\n  // Stap 1: Maak een dataset\n  // Stap 2: Initialiseer gewichten\n  // Stap 3: Voorspel\n  // Stap 4: Train het model\n  // Stap 5: Test het model\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test het model",
        "text": "Controleer alle voorbeelden na het trainen.",
        "code": "// Stap 5: Test het model\n// Een perceptron bouwen\n// Leer een computer om punten te classificeren.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Een perceptron bouwen',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Leer een computer om punten te classificeren.');\n  // Stap 1: Maak een dataset\n  // Stap 2: Initialiseer gewichten\n  // Stap 3: Voorspel\n  // Stap 4: Train het model\n  // Stap 5: Test het model\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Een perceptron werkt alleen voor lineair scheidbare data.",
      "Te veel leersnelheid laat het model oscilleren."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "aanbevelingssysteem",
    "title": "Aanbevelingen maken",
    "emoji": "⭐",
    "category": "Data & AI",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Raad een film aan op basis van beoordelingen.",
    "description": "Je leert gebruikers vergelijken met cosinusgelijkenis. Je bouwt een eenvoudige collaborative-filtering-aanbeveler.",
    "learn": [
      "cosinus",
      "object",
      "aanbevelen",
      "data"
    ],
    "steps": [
      {
        "title": "Maak beoordelingen",
        "text": "Elke gebruiker geeft cijfers aan een paar films.",
        "code": "// Stap 1: Maak beoordelingen\n// Aanbevelingen maken\n// Raad een film aan op basis van beoordelingen.\n// Categorie: Data & AI"
      },
      {
        "title": "Bereken gelijkenis",
        "text": "Cosinusgelijkenis vergelijkt de richting van twee vectoren.",
        "code": "// Stap 2: Bereken gelijkenis\n// Aanbevelingen maken\n// Raad een film aan op basis van beoordelingen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Aanbevelingen maken',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Vind gelijkende gebruikers",
        "text": "Sorteer de andere gebruikers op gelijkenis.",
        "code": "// Stap 3: Vind gelijkende gebruikers\n// Aanbevelingen maken\n// Raad een film aan op basis van beoordelingen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Aanbevelingen maken',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een film aan op basis van beoordelingen.');\n  // Stap 1: Maak beoordelingen\n  // Stap 2: Bereken gelijkenis\n  // Stap 3: Vind gelijkende gebruikers\n  // Stap 4: Raad een film aan\n  // Stap 5: Maak het uitlegbaar\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Raad een film aan",
        "text": "Neem films die de doelgebruiker nog niet kent.",
        "code": "// Stap 4: Raad een film aan\n// Aanbevelingen maken\n// Raad een film aan op basis van beoordelingen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Aanbevelingen maken',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een film aan op basis van beoordelingen.');\n  // Stap 1: Maak beoordelingen\n  // Stap 2: Bereken gelijkenis\n  // Stap 3: Vind gelijkende gebruikers\n  // Stap 4: Raad een film aan\n  // Stap 5: Maak het uitlegbaar\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak het uitlegbaar",
        "text": "Toon waarom je iets aanbeveelt.",
        "code": "// Stap 5: Maak het uitlegbaar\n// Aanbevelingen maken\n// Raad een film aan op basis van beoordelingen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Aanbevelingen maken',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een film aan op basis van beoordelingen.');\n  // Stap 1: Maak beoordelingen\n  // Stap 2: Bereken gelijkenis\n  // Stap 3: Vind gelijkende gebruikers\n  // Stap 4: Raad een film aan\n  // Stap 5: Maak het uitlegbaar\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Meer beoordelingen geven betere resultaten.",
      "Een aanbeveling is geen garantie; toon altijd waarom."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "pandas-rapport",
    "title": "Dataframe-rapport",
    "emoji": "🐼",
    "category": "Data & AI",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Analyseer een dataset met arrays en objecten.",
    "description": "Je leert een DataFrame laden, kolommen selecteren, groeperen en sorteren. Dit is de snelste manier om grote tabellen te begrijpen.",
    "learn": [
      "arrays en objecten",
      "dataframe",
      "groeperen",
      "rapport"
    ],
    "steps": [
      {
        "title": "Laad de data",
        "text": "Lees een CSV direct in een DataFrame.",
        "code": "// Stap 1: Laad de data\n// Dataframe-rapport\n// Analyseer een dataset met arrays en objecten.\n// Categorie: Data & AI"
      },
      {
        "title": "Bekijk de structuur",
        "text": "Controleer kolommen, types en ontbrekende waarden.",
        "code": "// Stap 2: Bekijk de structuur\n// Dataframe-rapport\n// Analyseer een dataset met arrays en objecten.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Dataframe-rapport',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maak een nieuwe kolom",
        "text": "Bereken omzet uit aantal en prijs.",
        "code": "// Stap 3: Maak een nieuwe kolom\n// Dataframe-rapport\n// Analyseer een dataset met arrays en objecten.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Dataframe-rapport',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer een dataset met arrays en objecten.');\n  // Stap 1: Laad de data\n  // Stap 2: Bekijk de structuur\n  // Stap 3: Maak een nieuwe kolom\n  // Stap 4: Groepeer en sorteer\n  // Stap 5: Schrijf een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Groepeer en sorteer",
        "text": "Een groupby geeft totalen per product.",
        "code": "// Stap 4: Groepeer en sorteer\n// Dataframe-rapport\n// Analyseer een dataset met arrays en objecten.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Dataframe-rapport',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer een dataset met arrays en objecten.');\n  // Stap 1: Laad de data\n  // Stap 2: Bekijk de structuur\n  // Stap 3: Maak een nieuwe kolom\n  // Stap 4: Groepeer en sorteer\n  // Stap 5: Schrijf een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Schrijf een rapport",
        "text": "Sla het resultaat op als CSV.",
        "code": "// Stap 5: Schrijf een rapport\n// Dataframe-rapport\n// Analyseer een dataset met arrays en objecten.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Dataframe-rapport',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Analyseer een dataset met arrays en objecten.');\n  // Stap 1: Laad de data\n  // Stap 2: Bekijk de structuur\n  // Stap 3: Maak een nieuwe kolom\n  // Stap 4: Groepeer en sorteer\n  // Stap 5: Schrijf een rapport\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Controleer altijd of bedragen in dezelfde valuta staan.",
      "Gebruik een kopie van je data bij het toevoegen van kolommen."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "regel-chatbot",
    "title": "Regelgebaseerde chatbot",
    "emoji": "💬",
    "category": "Data & AI",
    "level": "Beginner",
    "time": "60 min",
    "summary": "Bouw een chatbot die vragen herkent zonder AI-model.",
    "description": "Je leert intenties herkennen met trefwoorden en antwoorden kiezen. Dit is een goede basis voordat je een taalmodel gebruikt.",
    "learn": [
      "strings",
      "object",
      "intenties",
      "chatbot"
    ],
    "steps": [
      {
        "title": "Maak intenties",
        "text": "Elke intentie heeft trefwoorden en een antwoord.",
        "code": "// Stap 1: Maak intenties\n// Regelgebaseerde chatbot\n// Bouw een chatbot die vragen herkent zonder AI-model.\n// Categorie: Data & AI"
      },
      {
        "title": "Herken een intentie",
        "text": "Tel hoeveel trefwoorden in de zin voorkomen.",
        "code": "// Stap 2: Herken een intentie\n// Regelgebaseerde chatbot\n// Bouw een chatbot die vragen herkent zonder AI-model.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Regelgebaseerde chatbot',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Antwoord",
        "text": "Val terug op een hulpvaardig standaardantwoord.",
        "code": "// Stap 3: Antwoord\n// Regelgebaseerde chatbot\n// Bouw een chatbot die vragen herkent zonder AI-model.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Regelgebaseerde chatbot',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een chatbot die vragen herkent zonder AI-model.');\n  // Stap 1: Maak intenties\n  // Stap 2: Herken een intentie\n  // Stap 3: Antwoord\n  // Stap 4: Maak een gesprek\n  // Stap 5: Breid uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Maak een gesprek",
        "text": "Blijf vragen tot de gebruiker stopt.",
        "code": "// Stap 4: Maak een gesprek\n// Regelgebaseerde chatbot\n// Bouw een chatbot die vragen herkent zonder AI-model.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Regelgebaseerde chatbot',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een chatbot die vragen herkent zonder AI-model.');\n  // Stap 1: Maak intenties\n  // Stap 2: Herken een intentie\n  // Stap 3: Antwoord\n  // Stap 4: Maak een gesprek\n  // Stap 5: Breid uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Breid uit",
        "text": "Voeg een onderwerp toe en test of de juiste intentie wint.",
        "code": "// Stap 5: Breid uit\n// Regelgebaseerde chatbot\n// Bouw een chatbot die vragen herkent zonder AI-model.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Regelgebaseerde chatbot',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een chatbot die vragen herkent zonder AI-model.');\n  // Stap 1: Maak intenties\n  // Stap 2: Herken een intentie\n  // Stap 3: Antwoord\n  // Stap 4: Maak een gesprek\n  // Stap 5: Breid uit\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met zinnen die meerdere intenties raken.",
      "Gebruik een lijst met stopwoorden om ruis te verminderen."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "cijfervoorspeller",
    "title": "Cijfervoorspeller",
    "emoji": "🎯",
    "category": "Data & AI",
    "level": "Gemiddeld",
    "time": "80 min",
    "summary": "Voorspel een cijfer op basis van studiedagen.",
    "description": "Je leert data opschonen, een eenvoudig model trainen en het resultaat interpreteren. Je vergelijkt de voorspelling met de echte waarde.",
    "learn": [
      "regressie",
      "statistiek",
      "voorspellen",
      "validatie"
    ],
    "steps": [
      {
        "title": "Maak een dataset",
        "text": "Gebruik uren studie als invoer en cijfer als uitkomst.",
        "code": "// Stap 1: Maak een dataset\n// Cijfervoorspeller\n// Voorspel een cijfer op basis van studiedagen.\n// Categorie: Data & AI"
      },
      {
        "title": "Splits train en test",
        "text": "Houd een paar punten apart om eerlijk te meten.",
        "code": "// Stap 2: Splits train en test\n// Cijfervoorspeller\n// Voorspel een cijfer op basis van studiedagen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Cijfervoorspeller',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Train een lijn",
        "text": "Bereken de kleinste-kwadratenlijn op de trainingsdata.",
        "code": "// Stap 3: Train een lijn\n// Cijfervoorspeller\n// Voorspel een cijfer op basis van studiedagen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Cijfervoorspeller',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voorspel een cijfer op basis van studiedagen.');\n  // Stap 1: Maak een dataset\n  // Stap 2: Splits train en test\n  // Stap 3: Train een lijn\n  // Stap 4: Test op nieuwe data\n  // Stap 5: Voorspel voor jezelf\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Test op nieuwe data",
        "text": "Bereken de fout op de testpunten.",
        "code": "// Stap 4: Test op nieuwe data\n// Cijfervoorspeller\n// Voorspel een cijfer op basis van studiedagen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Cijfervoorspeller',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voorspel een cijfer op basis van studiedagen.');\n  // Stap 1: Maak een dataset\n  // Stap 2: Splits train en test\n  // Stap 3: Train een lijn\n  // Stap 4: Test op nieuwe data\n  // Stap 5: Voorspel voor jezelf\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voorspel voor jezelf",
        "text": "Gebruik het model voor een nieuwe studieweek.",
        "code": "// Stap 5: Voorspel voor jezelf\n// Cijfervoorspeller\n// Voorspel een cijfer op basis van studiedagen.\n// Categorie: Data & AI\n\nconst state = {\n  project: 'Cijfervoorspeller',\n  categorie: 'Data & AI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Voorspel een cijfer op basis van studiedagen.');\n  // Stap 1: Maak een dataset\n  // Stap 2: Splits train en test\n  // Stap 3: Train een lijn\n  // Stap 4: Test op nieuwe data\n  // Stap 5: Voorspel voor jezelf\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Meer en gevarieerdere data geven een betrouwbaarder model.",
      "Een voorspelling is geen belofte; toon de foutmarge."
    ],
    "next": [
      "budget-tracker",
      "sudoku-oplosser"
    ],
    "custom": false
  },
  {
    "id": "reactiespel",
    "title": "Reactiespel",
    "emoji": "⚡",
    "category": "Games",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Meet hoe snel je reageert op een kleurwissel.",
    "description": "Je leert tijd meten en een eenvoudige GUI-besturing maken. Het spel wacht een willekeurige tijd en meet daarna jouw reactie.",
    "learn": [
      "HTML en JavaScript",
      "time",
      "random",
      "events"
    ],
    "steps": [
      {
        "title": "Maak een wachtvenster",
        "text": "Een groot label wordt later groen.",
        "code": "// Stap 1: Maak een wachtvenster\n// Reactiespel\n// Meet hoe snel je reageert op een kleurwissel.\n// Categorie: Games"
      },
      {
        "title": "Start na een willekeurige tijd",
        "text": "setTimeout() voorkomt dat je precies kunt voorspellen wanneer het groen wordt.",
        "code": "// Stap 2: Start na een willekeurige tijd\n// Reactiespel\n// Meet hoe snel je reageert op een kleurwissel.\n// Categorie: Games\n\nconst state = {\n  project: 'Reactiespel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meet hoe snel je reageert op een kleurwissel.');\n  // Stap 1: Maak een wachtvenster\n  // Stap 2: Start na een willekeurige tijd\n  // Stap 3: Meet de reactie\n  // Stap 4: Begin opnieuw\n}"
      },
      {
        "title": "Meet de reactie",
        "text": "Bereken het verschil tussen nu en de starttijd.",
        "code": "// Stap 3: Meet de reactie\n// Reactiespel\n// Meet hoe snel je reageert op een kleurwissel.\n// Categorie: Games\n\nconst state = {\n  project: 'Reactiespel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meet hoe snel je reageert op een kleurwissel.');\n  // Stap 1: Maak een wachtvenster\n  // Stap 2: Start na een willekeurige tijd\n  // Stap 3: Meet de reactie\n  // Stap 4: Begin opnieuw\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Begin opnieuw",
        "text": "Reset de starttijd en plan een nieuwe ronde.",
        "code": "// Stap 4: Begin opnieuw\n// Reactiespel\n// Meet hoe snel je reageert op een kleurwissel.\n// Categorie: Games\n\nconst state = {\n  project: 'Reactiespel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Meet hoe snel je reageert op een kleurwissel.');\n  // Stap 1: Maak een wachtvenster\n  // Stap 2: Start na een willekeurige tijd\n  // Stap 3: Meet de reactie\n  // Stap 4: Begin opnieuw\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test op een rustige computer; achtergrondtaken beïnvloeden de meting.",
      "Toon een duidelijke melding bij een te vroege klik."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "yahtzee-lite",
    "title": "Dobbelpuzzel",
    "emoji": "🎲",
    "category": "Games",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Gooi vijf dobbelstenen en zoek de beste combinatie.",
    "description": "Je leert lijsten tellen en combinaties herkennen. Je bouwt een kleine variant van yahtzee met vaste scores.",
    "learn": [
      "random",
      "lijsten",
      "tellen",
      "spel"
    ],
    "steps": [
      {
        "title": "Gooi de stenen",
        "text": "Genereer vijf waarden tussen 1 en 6.",
        "code": "// Stap 1: Gooi de stenen\n// Dobbelpuzzel\n// Gooi vijf dobbelstenen en zoek de beste combinatie.\n// Categorie: Games"
      },
      {
        "title": "Bereken de score",
        "text": "Tel dubbele waarden en kleine straten.",
        "code": "// Stap 2: Bereken de score\n// Dobbelpuzzel\n// Gooi vijf dobbelstenen en zoek de beste combinatie.\n// Categorie: Games\n\nconst state = {\n  project: 'Dobbelpuzzel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Gooi vijf dobbelstenen en zoek de beste combinatie.');\n  // Stap 1: Gooi de stenen\n  // Stap 2: Bereken de score\n  // Stap 3: Laat de speler kiezen\n  // Stap 4: Bewaar de hoogste score\n}"
      },
      {
        "title": "Laat de speler kiezen",
        "text": "Eén worp per ronde houdt het simpel.",
        "code": "// Stap 3: Laat de speler kiezen\n// Dobbelpuzzel\n// Gooi vijf dobbelstenen en zoek de beste combinatie.\n// Categorie: Games\n\nconst state = {\n  project: 'Dobbelpuzzel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Gooi vijf dobbelstenen en zoek de beste combinatie.');\n  // Stap 1: Gooi de stenen\n  // Stap 2: Bereken de score\n  // Stap 3: Laat de speler kiezen\n  // Stap 4: Bewaar de hoogste score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Bewaar de hoogste score",
        "text": "Houd de beste worp bij.",
        "code": "// Stap 4: Bewaar de hoogste score\n// Dobbelpuzzel\n// Gooi vijf dobbelstenen en zoek de beste combinatie.\n// Categorie: Games\n\nconst state = {\n  project: 'Dobbelpuzzel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Gooi vijf dobbelstenen en zoek de beste combinatie.');\n  // Stap 1: Gooi de stenen\n  // Stap 2: Bereken de score\n  // Stap 3: Laat de speler kiezen\n  // Stap 4: Bewaar de hoogste score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de combinaties met vaste dobbelsteenwaarden.",
      "Maak de regels zichtbaar voor de speler."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "woordpuzzel",
    "title": "Woordpuzzel",
    "emoji": "🔤",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Raad een woord met letters op de juiste plek.",
    "description": "Je leert strings vergelijken en feedback geven per letter. Je bouwt een Wordle-achtig spel in de terminal.",
    "learn": [
      "strings",
      "lussen",
      "feedback",
      "spel"
    ],
    "steps": [
      {
        "title": "Kies een geheim woord",
        "text": "Gebruik een vaste lijst met woorden van vijf letters.",
        "code": "// Stap 1: Kies een geheim woord\n// Woordpuzzel\n// Raad een woord met letters op de juiste plek.\n// Categorie: Games"
      },
      {
        "title": "Geef feedback per letter",
        "text": "Groen is goed op de juiste plek, geel bestaat maar staat elders.",
        "code": "// Stap 2: Geef feedback per letter\n// Woordpuzzel\n// Raad een woord met letters op de juiste plek.\n// Categorie: Games\n\nconst state = {\n  project: 'Woordpuzzel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een woord met letters op de juiste plek.');\n  // Stap 1: Kies een geheim woord\n  // Stap 2: Geef feedback per letter\n  // Stap 3: Voer het spel uit\n  // Stap 4: Verbeter dubbele letters\n}"
      },
      {
        "title": "Voer het spel uit",
        "text": "Geef de speler zes pogingen.",
        "code": "// Stap 3: Voer het spel uit\n// Woordpuzzel\n// Raad een woord met letters op de juiste plek.\n// Categorie: Games\n\nconst state = {\n  project: 'Woordpuzzel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een woord met letters op de juiste plek.');\n  // Stap 1: Kies een geheim woord\n  // Stap 2: Geef feedback per letter\n  // Stap 3: Voer het spel uit\n  // Stap 4: Verbeter dubbele letters\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Verbeter dubbele letters",
        "text": "Tel eerst hoeveel keer een letter voorkomt voordat je geel geeft.",
        "code": "// Stap 4: Verbeter dubbele letters\n// Woordpuzzel\n// Raad een woord met letters op de juiste plek.\n// Categorie: Games\n\nconst state = {\n  project: 'Woordpuzzel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Raad een woord met letters op de juiste plek.');\n  // Stap 1: Kies een geheim woord\n  // Stap 2: Geef feedback per letter\n  // Stap 3: Voer het spel uit\n  // Stap 4: Verbeter dubbele letters\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met woorden met dubbele letters.",
      "Gebruik alleen woorden uit een lijst die je zelf kent."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "sokoban",
    "title": "Sokoban",
    "emoji": "📦",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Duw kisten naar de juiste plek in een doolhof.",
    "description": "Je leert een raster als spelbord gebruiken en bewegingen valideren. Je bouwt een klein puzzelspel met vaste levels.",
    "learn": [
      "raster",
      "tekenen",
      "spellogica",
      "levels"
    ],
    "steps": [
      {
        "title": "Maak een level",
        "text": "Een string met tekens is makkelijk aan te passen.",
        "code": "// Stap 1: Maak een level\n// Sokoban\n// Duw kisten naar de juiste plek in een doolhof.\n// Categorie: Games"
      },
      {
        "title": "Zoek de speler",
        "text": "Bewaar de positie als rij en kolom.",
        "code": "// Stap 2: Zoek de speler\n// Sokoban\n// Duw kisten naar de juiste plek in een doolhof.\n// Categorie: Games\n\nconst state = {\n  project: 'Sokoban',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Beweeg de speler",
        "text": "Controleer muren en kisten voordat je verplaatst.",
        "code": "// Stap 3: Beweeg de speler\n// Sokoban\n// Duw kisten naar de juiste plek in een doolhof.\n// Categorie: Games\n\nconst state = {\n  project: 'Sokoban',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Duw kisten naar de juiste plek in een doolhof.');\n  // Stap 1: Maak een level\n  // Stap 2: Zoek de speler\n  // Stap 3: Beweeg de speler\n  // Stap 4: Controleer de winst\n  // Stap 5: Teken het bord\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Controleer de winst",
        "text": "Alle kisten moeten op een doel staan.",
        "code": "// Stap 4: Controleer de winst\n// Sokoban\n// Duw kisten naar de juiste plek in een doolhof.\n// Categorie: Games\n\nconst state = {\n  project: 'Sokoban',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Duw kisten naar de juiste plek in een doolhof.');\n  // Stap 1: Maak een level\n  // Stap 2: Zoek de speler\n  // Stap 3: Beweeg de speler\n  // Stap 4: Controleer de winst\n  // Stap 5: Teken het bord\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Teken het bord",
        "text": "Print het bord na elke zet.",
        "code": "// Stap 5: Teken het bord\n// Sokoban\n// Duw kisten naar de juiste plek in een doolhof.\n// Categorie: Games\n\nconst state = {\n  project: 'Sokoban',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Duw kisten naar de juiste plek in een doolhof.');\n  // Stap 1: Maak een level\n  // Stap 2: Zoek de speler\n  // Stap 3: Beweeg de speler\n  // Stap 4: Controleer de winst\n  // Stap 5: Teken het bord\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Houd levels klein; grotere levels vragen meer logica.",
      "Test eerst met één kist."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "spel-2048",
    "title": "2048",
    "emoji": "🔢",
    "category": "Games",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Schuif getallen en maak vakjes van 2048.",
    "description": "Je leert een lijst als raster gebruiken en rijen comprimeren. Je bouwt de kern van het bekende schuifspel.",
    "learn": [
      "raster",
      "lijsten",
      "spellogica",
      "getallen"
    ],
    "steps": [
      {
        "title": "Maak een bord",
        "text": "Een 4x4-raster met nullen en twee startwaarden.",
        "code": "// Stap 1: Maak een bord\n// 2048\n// Schuif getallen en maak vakjes van 2048.\n// Categorie: Games"
      },
      {
        "title": "Compress een rij",
        "text": "Schuif nullen weg en voeg gelijke buren samen.",
        "code": "// Stap 2: Compress een rij\n// 2048\n// Schuif getallen en maak vakjes van 2048.\n// Categorie: Games\n\nconst state = {\n  project: '2048',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Schuif naar links",
        "text": "Pas comprimeren toe op elke rij.",
        "code": "// Stap 3: Schuif naar links\n// 2048\n// Schuif getallen en maak vakjes van 2048.\n// Categorie: Games\n\nconst state = {\n  project: '2048',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schuif getallen en maak vakjes van 2048.');\n  // Stap 1: Maak een bord\n  // Stap 2: Compress een rij\n  // Stap 3: Schuif naar links\n  // Stap 4: Draai het bord\n  // Stap 5: Toon het bord\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Draai het bord",
        "text": "Met draaien kun je dezelfde functie voor alle richtingen gebruiken.",
        "code": "// Stap 4: Draai het bord\n// 2048\n// Schuif getallen en maak vakjes van 2048.\n// Categorie: Games\n\nconst state = {\n  project: '2048',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schuif getallen en maak vakjes van 2048.');\n  // Stap 1: Maak een bord\n  // Stap 2: Compress een rij\n  // Stap 3: Schuif naar links\n  // Stap 4: Draai het bord\n  // Stap 5: Toon het bord\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon het bord",
        "text": "Print het resultaat na elke zet.",
        "code": "// Stap 5: Toon het bord\n// 2048\n// Schuif getallen en maak vakjes van 2048.\n// Categorie: Games\n\nconst state = {\n  project: '2048',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Schuif getallen en maak vakjes van 2048.');\n  // Stap 1: Maak een bord\n  // Stap 2: Compress een rij\n  // Stap 3: Schuif naar links\n  // Stap 4: Draai het bord\n  // Stap 5: Toon het bord\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test comprimeren los met vaste rijen.",
      "Voeg pas een nieuw vakje toe nadat een zet echt iets veranderde."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "torens-van-hanoi",
    "title": "Torens van Hanoi",
    "emoji": "🗼",
    "category": "Games",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Verplaats een stapel schijven volgens de regels.",
    "description": "Je leert recursie en het oplossen van een klassiek probleem. Je print elke zet en controleert daarna de oplossing.",
    "learn": [
      "recursie",
      "lijsten",
      "algoritme",
      "puzzel"
    ],
    "steps": [
      {
        "title": "Maak drie torens",
        "text": "De eerste toren bevat alle schijven.",
        "code": "// Stap 1: Maak drie torens\n// Torens van Hanoi\n// Verplaats een stapel schijven volgens de regels.\n// Categorie: Games"
      },
      {
        "title": "Controleer een zet",
        "text": "Je mag alleen een kleinere schijf op een grotere leggen.",
        "code": "// Stap 2: Controleer een zet\n// Torens van Hanoi\n// Verplaats een stapel schijven volgens de regels.\n// Categorie: Games\n\nconst state = {\n  project: 'Torens van Hanoi',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verplaats een stapel schijven volgens de regels.');\n  // Stap 1: Maak drie torens\n  // Stap 2: Controleer een zet\n  // Stap 3: Los recursief op\n  // Stap 4: Tel de zetten\n}"
      },
      {
        "title": "Los recursief op",
        "text": "Verplaats n-1 schijven, dan de grootste, dan weer n-1.",
        "code": "// Stap 3: Los recursief op\n// Torens van Hanoi\n// Verplaats een stapel schijven volgens de regels.\n// Categorie: Games\n\nconst state = {\n  project: 'Torens van Hanoi',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verplaats een stapel schijven volgens de regels.');\n  // Stap 1: Maak drie torens\n  // Stap 2: Controleer een zet\n  // Stap 3: Los recursief op\n  // Stap 4: Tel de zetten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Tel de zetten",
        "text": "Het minimum aantal zetten is 2^n - 1.",
        "code": "// Stap 4: Tel de zetten\n// Torens van Hanoi\n// Verplaats een stapel schijven volgens de regels.\n// Categorie: Games\n\nconst state = {\n  project: 'Torens van Hanoi',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verplaats een stapel schijven volgens de regels.');\n  // Stap 1: Maak drie torens\n  // Stap 2: Controleer een zet\n  // Stap 3: Los recursief op\n  // Stap 4: Tel de zetten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Teken de torens na elke zet om het algoritme te begrijpen.",
      "Begin met drie schijven."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "ruimteschietspel",
    "title": "Ruimteschietspel",
    "emoji": "🚀",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "2 uur",
    "summary": "Beweeg een schip en schiet op vallende vijanden.",
    "description": "Je leert Canvas gebruiken: een game-loop, toetsenbord, botsingen en een score. Je bouwt een compact arcadespel.",
    "learn": [
      "Canvas",
      "game-loop",
      "collisions",
      "score"
    ],
    "steps": [
      {
        "title": "Start Canvas",
        "text": "Maak een venster en een klok voor een vaste framerate.",
        "code": "// Stap 1: Start Canvas\n// Ruimteschietspel\n// Beweeg een schip en schiet op vallende vijanden.\n// Categorie: Games"
      },
      {
        "title": "Beweeg het schip",
        "text": "Lees de toetsen en houd het schip binnen het scherm.",
        "code": "// Stap 2: Beweeg het schip\n// Ruimteschietspel\n// Beweeg een schip en schiet op vallende vijanden.\n// Categorie: Games\n\nconst state = {\n  project: 'Ruimteschietspel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Schiet kogels",
        "text": "Een lijst met rechthoeken houdt alle kogels bij.",
        "code": "// Stap 3: Schiet kogels\n// Ruimteschietspel\n// Beweeg een schip en schiet op vallende vijanden.\n// Categorie: Games\n\nconst state = {\n  project: 'Ruimteschietspel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beweeg een schip en schiet op vallende vijanden.');\n  // Stap 1: Start Canvas\n  // Stap 2: Beweeg het schip\n  // Stap 3: Schiet kogels\n  // Stap 4: Laat vijanden vallen\n  // Stap 5: Tel de score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat vijanden vallen",
        "text": "Beweeg vijanden en verwijder ze onderaan.",
        "code": "// Stap 4: Laat vijanden vallen\n// Ruimteschietspel\n// Beweeg een schip en schiet op vallende vijanden.\n// Categorie: Games\n\nconst state = {\n  project: 'Ruimteschietspel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beweeg een schip en schiet op vallende vijanden.');\n  // Stap 1: Start Canvas\n  // Stap 2: Beweeg het schip\n  // Stap 3: Schiet kogels\n  // Stap 4: Laat vijanden vallen\n  // Stap 5: Tel de score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Tel de score",
        "text": "Verhoog de score bij een botsing.",
        "code": "// Stap 5: Tel de score\n// Ruimteschietspel\n// Beweeg een schip en schiet op vallende vijanden.\n// Categorie: Games\n\nconst state = {\n  project: 'Ruimteschietspel',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beweeg een schip en schiet op vallende vijanden.');\n  // Stap 1: Start Canvas\n  // Stap 2: Beweeg het schip\n  // Stap 3: Schiet kogels\n  // Stap 4: Laat vijanden vallen\n  // Stap 5: Tel de score\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Begin met één vijand en voeg daarna meer toe.",
      "Gebruik rects voor botsingen; dat is snel en eenvoudig."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "katten-rennen",
    "title": "Eindeloze renner",
    "emoji": "🐈",
    "category": "Games",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Laat een kat springen over obstakels.",
    "description": "Je leert zwaartekracht simuleren met een verticale snelheid. Je bouwt een eindeloze renner met een score en herstart.",
    "learn": [
      "Canvas",
      "zwaartekracht",
      "obstakels",
      "score"
    ],
    "steps": [
      {
        "title": "Maak de speler",
        "text": "Een rechthoek met een y-snelheid is genoeg.",
        "code": "// Stap 1: Maak de speler\n// Eindeloze renner\n// Laat een kat springen over obstakels.\n// Categorie: Games"
      },
      {
        "title": "Voeg zwaartekracht toe",
        "text": "De speler valt tot hij de grond raakt.",
        "code": "// Stap 2: Voeg zwaartekracht toe\n// Eindeloze renner\n// Laat een kat springen over obstakels.\n// Categorie: Games\n\nconst state = {\n  project: 'Eindeloze renner',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Beweeg de kat",
        "text": "Werk de positie bij en stop op de grond.",
        "code": "// Stap 3: Beweeg de kat\n// Eindeloze renner\n// Laat een kat springen over obstakels.\n// Categorie: Games\n\nconst state = {\n  project: 'Eindeloze renner',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een kat springen over obstakels.');\n  // Stap 1: Maak de speler\n  // Stap 2: Voeg zwaartekracht toe\n  // Stap 3: Beweeg de kat\n  // Stap 4: Laat obstakels komen\n  // Stap 5: Tel de score en herstart\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Laat obstakels komen",
        "text": "Beweeg een blok naar links en reset het voorbij de rand.",
        "code": "// Stap 4: Laat obstakels komen\n// Eindeloze renner\n// Laat een kat springen over obstakels.\n// Categorie: Games\n\nconst state = {\n  project: 'Eindeloze renner',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een kat springen over obstakels.');\n  // Stap 1: Maak de speler\n  // Stap 2: Voeg zwaartekracht toe\n  // Stap 3: Beweeg de kat\n  // Stap 4: Laat obstakels komen\n  // Stap 5: Tel de score en herstart\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Tel de score en herstart",
        "text": "Stop bij een botsing en toon de score.",
        "code": "// Stap 5: Tel de score en herstart\n// Eindeloze renner\n// Laat een kat springen over obstakels.\n// Categorie: Games\n\nconst state = {\n  project: 'Eindeloze renner',\n  categorie: 'Games',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een kat springen over obstakels.');\n  // Stap 1: Maak de speler\n  // Stap 2: Voeg zwaartekracht toe\n  // Stap 3: Beweeg de kat\n  // Stap 4: Laat obstakels komen\n  // Stap 5: Tel de score en herstart\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de spronghoogte los van de obstakels.",
      "Houd de zwaartekracht en sprongkracht als constanten."
    ],
    "next": [
      "raad-het-getal",
      "steen-papier-schaar"
    ],
    "custom": false
  },
  {
    "id": "zwaartekracht-simulatie",
    "title": "Zwaartekracht-simulatie",
    "emoji": "🪐",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Simuleer vallende objecten met echte natuurkunde.",
    "description": "Je leert snelheid en versnelling integreren. Je vergelijkt een simulatie met de formule voor vrije val.",
    "learn": [
      "natuurkunde",
      "simulatie",
      "snelheid",
      "grafiek"
    ],
    "steps": [
      {
        "title": "Stel de beginwaarden in",
        "text": "Hoogte, snelheid en tijd beginnen bij nul.",
        "code": "// Stap 1: Stel de beginwaarden in\n// Zwaartekracht-simulatie\n// Simuleer vallende objecten met echte natuurkunde.\n// Categorie: Wetenschap"
      },
      {
        "title": "Simuleer de val",
        "text": "Versnel en werk de positie bij.",
        "code": "// Stap 2: Simuleer de val\n// Zwaartekracht-simulatie\n// Simuleer vallende objecten met echte natuurkunde.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Zwaartekracht-simulatie',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer vallende objecten met echte natuurkunde.');\n  // Stap 1: Stel de beginwaarden in\n  // Stap 2: Simuleer de val\n  // Stap 3: Vergelijk met de formule\n  // Stap 4: Maak een grafiek\n}"
      },
      {
        "title": "Vergelijk met de formule",
        "text": "De theoretische valtijd is wortel van 2h/g.",
        "code": "// Stap 3: Vergelijk met de formule\n// Zwaartekracht-simulatie\n// Simuleer vallende objecten met echte natuurkunde.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Zwaartekracht-simulatie',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer vallende objecten met echte natuurkunde.');\n  // Stap 1: Stel de beginwaarden in\n  // Stap 2: Simuleer de val\n  // Stap 3: Vergelijk met de formule\n  // Stap 4: Maak een grafiek\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een grafiek",
        "text": "Print een eenvoudige tekstgrafiek of gebruik Canvas-grafieken.",
        "code": "// Stap 4: Maak een grafiek\n// Zwaartekracht-simulatie\n// Simuleer vallende objecten met echte natuurkunde.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Zwaartekracht-simulatie',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer vallende objecten met echte natuurkunde.');\n  // Stap 1: Stel de beginwaarden in\n  // Stap 2: Simuleer de val\n  // Stap 3: Vergelijk met de formule\n  // Stap 4: Maak een grafiek\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Kleinere tijdstappen geven een nauwkeuriger resultaat.",
      "Vergelijk altijd met een handmatige berekening."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "plantengroei",
    "title": "Plantengroei simuleren",
    "emoji": "🌱",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Modelleer hoe een plant groeit met licht en water.",
    "description": "Je leert exponentiële groei en beperkende factoren. Je bouwt een model waarin te weinig water of licht de groei stopt.",
    "learn": [
      "simulatie",
      "wiskunde",
      "modellen",
      "grafiek"
    ],
    "steps": [
      {
        "title": "Kies de groeivoet",
        "text": "Een plant groeit sneller als er meer bladeren zijn.",
        "code": "// Stap 1: Kies de groeivoet\n// Plantengroei simuleren\n// Modelleer hoe een plant groeit met licht en water.\n// Categorie: Wetenschap"
      },
      {
        "title": "Simuleer per dag",
        "text": "Beperk de groei door de kleinste factor.",
        "code": "// Stap 2: Simuleer per dag\n// Plantengroei simuleren\n// Modelleer hoe een plant groeit met licht en water.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Plantengroei simuleren',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Modelleer hoe een plant groeit met licht en water.');\n  // Stap 1: Kies de groeivoet\n  // Stap 2: Simuleer per dag\n  // Stap 3: Voeg een maximum toe\n  // Stap 4: Vergelijk omstandigheden\n}"
      },
      {
        "title": "Voeg een maximum toe",
        "text": "Planten groeien niet eindeloos.",
        "code": "// Stap 3: Voeg een maximum toe\n// Plantengroei simuleren\n// Modelleer hoe een plant groeit met licht en water.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Plantengroei simuleren',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Modelleer hoe een plant groeit met licht en water.');\n  // Stap 1: Kies de groeivoet\n  // Stap 2: Simuleer per dag\n  // Stap 3: Voeg een maximum toe\n  // Stap 4: Vergelijk omstandigheden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Vergelijk omstandigheden",
        "text": "Test weinig water versus veel licht.",
        "code": "// Stap 4: Vergelijk omstandigheden\n// Plantengroei simuleren\n// Modelleer hoe een plant groeit met licht en water.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Plantengroei simuleren',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Modelleer hoe een plant groeit met licht en water.');\n  // Stap 1: Kies de groeivoet\n  // Stap 2: Simuleer per dag\n  // Stap 3: Voeg een maximum toe\n  // Stap 4: Vergelijk omstandigheden\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Noteer je aannames.",
      "Gebruik een grafiek om de groei over tijd te zien."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "exoplaneet-transit",
    "title": "Exoplaneet-transit",
    "emoji": "🌑",
    "category": "Wetenschap",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Simuleer een dip in het licht van een ster.",
    "description": "Je leert hoe astronomen planeten vinden door helderheidsdips. Je bouwt een lichtcurve met een periodieke transit.",
    "learn": [
      "astronomie",
      "lichtcurve",
      "wiskunde",
      "data"
    ],
    "steps": [
      {
        "title": "Modelleer de ster",
        "text": "De helderheid is bijna constant.",
        "code": "// Stap 1: Modelleer de ster\n// Exoplaneet-transit\n// Simuleer een dip in het licht van een ster.\n// Categorie: Wetenschap"
      },
      {
        "title": "Voeg een transit toe",
        "text": "Als de planeet voor de ster langs gaat, daalt de helderheid.",
        "code": "// Stap 2: Voeg een transit toe\n// Exoplaneet-transit\n// Simuleer een dip in het licht van een ster.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Exoplaneet-transit',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een dip in het licht van een ster.');\n  // Stap 1: Modelleer de ster\n  // Stap 2: Voeg een transit toe\n  // Stap 3: Maak een lichtcurve\n  // Stap 4: Bereken de periode\n}"
      },
      {
        "title": "Maak een lichtcurve",
        "text": "Print de waarden als een grafiek in de terminal.",
        "code": "// Stap 3: Maak een lichtcurve\n// Exoplaneet-transit\n// Simuleer een dip in het licht van een ster.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Exoplaneet-transit',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een dip in het licht van een ster.');\n  // Stap 1: Modelleer de ster\n  // Stap 2: Voeg een transit toe\n  // Stap 3: Maak een lichtcurve\n  // Stap 4: Bereken de periode\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Bereken de periode",
        "text": "Herhaal de dip en meet de afstand tussen twee dips.",
        "code": "// Stap 4: Bereken de periode\n// Exoplaneet-transit\n// Simuleer een dip in het licht van een ster.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Exoplaneet-transit',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een dip in het licht van een ster.');\n  // Stap 1: Modelleer de ster\n  // Stap 2: Voeg een transit toe\n  // Stap 3: Maak een lichtcurve\n  // Stap 4: Bereken de periode\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Een echte transit is veel kleiner; dit is een vereenvoudigd model.",
      "Voeg ruis toe om realistische data na te bootsen."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "ph-simulator",
    "title": "pH-simulator",
    "emoji": "🧪",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Bereken de pH van een oplossing en toon de kleur.",
    "description": "Je leert de pH-schaal en het verband met waterstofionen. Je maakt een eenvoudige indicator met kleuren per bereik.",
    "learn": [
      "chemie",
      "wiskunde",
      "logaritme",
      "kleuren"
    ],
    "steps": [
      {
        "title": "Bereken de pH",
        "text": "pH is het negatieve logaritme van de concentratie H+.",
        "code": "// Stap 1: Bereken de pH\n// pH-simulator\n// Bereken de pH van een oplossing en toon de kleur.\n// Categorie: Wetenschap"
      },
      {
        "title": "Kies een kleur",
        "text": "Elk pH-bereik krijgt een eigen kleur.",
        "code": "// Stap 2: Kies een kleur\n// pH-simulator\n// Bereken de pH van een oplossing en toon de kleur.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'pH-simulator',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken de pH van een oplossing en toon de kleur.');\n  // Stap 1: Bereken de pH\n  // Stap 2: Kies een kleur\n  // Stap 3: Test bekende waarden\n  // Stap 4: Maak een schaal\n}"
      },
      {
        "title": "Test bekende waarden",
        "text": "Maagzuur, water en zeep hebben verschillende pH's.",
        "code": "// Stap 3: Test bekende waarden\n// pH-simulator\n// Bereken de pH van een oplossing en toon de kleur.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'pH-simulator',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken de pH van een oplossing en toon de kleur.');\n  // Stap 1: Bereken de pH\n  // Stap 2: Kies een kleur\n  // Stap 3: Test bekende waarden\n  // Stap 4: Maak een schaal\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een schaal",
        "text": "Toon de volledige pH-schaal van 0 tot 14.",
        "code": "// Stap 4: Maak een schaal\n// pH-simulator\n// Bereken de pH van een oplossing en toon de kleur.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'pH-simulator',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken de pH van een oplossing en toon de kleur.');\n  // Stap 1: Bereken de pH\n  // Stap 2: Kies een kleur\n  // Stap 3: Test bekende waarden\n  // Stap 4: Maak een schaal\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik alleen veilige, verzonnen concentraties.",
      "pH is temperatuur-afhankelijk; vermeld je aannames."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "projectielbaan",
    "title": "Projectielbaan",
    "emoji": "🏹",
    "category": "Wetenschap",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Bereken waar een bal landt bij een schuine worp.",
    "description": "Je leert ontbinden in x- en y-richting. Je simuleert de baan en vergelijkt met de analytische formule.",
    "learn": [
      "natuurkunde",
      "sinus",
      "cosinus",
      "simulatie"
    ],
    "steps": [
      {
        "title": "Stel de beginsnelheid in",
        "text": "Splits de snelheid in horizontaal en verticaal.",
        "code": "// Stap 1: Stel de beginsnelheid in\n// Projectielbaan\n// Bereken waar een bal landt bij een schuine worp.\n// Categorie: Wetenschap"
      },
      {
        "title": "Simuleer de baan",
        "text": "De horizontale snelheid blijft gelijk; de verticale verandert.",
        "code": "// Stap 2: Simuleer de baan\n// Projectielbaan\n// Bereken waar een bal landt bij een schuine worp.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Projectielbaan',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken waar een bal landt bij een schuine worp.');\n  // Stap 1: Stel de beginsnelheid in\n  // Stap 2: Simuleer de baan\n  // Stap 3: Vergelijk met de formule\n  // Stap 4: Maak een baan\n}"
      },
      {
        "title": "Vergelijk met de formule",
        "text": "De theoretische afstand is v² sin(2θ) / g.",
        "code": "// Stap 3: Vergelijk met de formule\n// Projectielbaan\n// Bereken waar een bal landt bij een schuine worp.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Projectielbaan',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken waar een bal landt bij een schuine worp.');\n  // Stap 1: Stel de beginsnelheid in\n  // Stap 2: Simuleer de baan\n  // Stap 3: Vergelijk met de formule\n  // Stap 4: Maak een baan\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Maak een baan",
        "text": "Print de baan als tekstgrafiek.",
        "code": "// Stap 4: Maak een baan\n// Projectielbaan\n// Bereken waar een bal landt bij een schuine worp.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Projectielbaan',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken waar een bal landt bij een schuine worp.');\n  // Stap 1: Stel de beginsnelheid in\n  // Stap 2: Simuleer de baan\n  // Stap 3: Vergelijk met de formule\n  // Stap 4: Maak een baan\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Laat wrijving weg in de eerste versie en vermeld dat.",
      "Test met een hoek van 45 graden voor het maximale bereik."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "ecosysteem",
    "title": "Ecosysteem simuleren",
    "emoji": "🦊",
    "category": "Wetenschap",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Simuleer prooien en roofdieren in een eenvoudig ecosysteem.",
    "description": "Je leert differentievergelijkingen en terugkoppeling. Je ziet hoe populaties oscilleren en soms uitsterven.",
    "learn": [
      "simulatie",
      "populaties",
      "wiskunde",
      "modellen"
    ],
    "steps": [
      {
        "title": "Kies de parameters",
        "text": "Prooien groeien; roofdieren eten prooien.",
        "code": "// Stap 1: Kies de parameters\n// Ecosysteem simuleren\n// Simuleer prooien en roofdieren in een eenvoudig ecosysteem.\n// Categorie: Wetenschap"
      },
      {
        "title": "Werk één stap bij",
        "text": "De Lotka-Volterra-vergelijkingen beschrijven de verandering.",
        "code": "// Stap 2: Werk één stap bij\n// Ecosysteem simuleren\n// Simuleer prooien en roofdieren in een eenvoudig ecosysteem.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Ecosysteem simuleren',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer prooien en roofdieren in een eenvoudig ecosysteem.');\n  // Stap 1: Kies de parameters\n  // Stap 2: Werk één stap bij\n  // Stap 3: Voeg een ondergrens toe\n  // Stap 4: Test een andere startwaarde\n}"
      },
      {
        "title": "Voeg een ondergrens toe",
        "text": "Populaties kunnen niet negatief worden.",
        "code": "// Stap 3: Voeg een ondergrens toe\n// Ecosysteem simuleren\n// Simuleer prooien en roofdieren in een eenvoudig ecosysteem.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Ecosysteem simuleren',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer prooien en roofdieren in een eenvoudig ecosysteem.');\n  // Stap 1: Kies de parameters\n  // Stap 2: Werk één stap bij\n  // Stap 3: Voeg een ondergrens toe\n  // Stap 4: Test een andere startwaarde\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test een andere startwaarde",
        "text": "Kleine veranderingen kunnen grote gevolgen hebben.",
        "code": "// Stap 4: Test een andere startwaarde\n// Ecosysteem simuleren\n// Simuleer prooien en roofdieren in een eenvoudig ecosysteem.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Ecosysteem simuleren',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer prooien en roofdieren in een eenvoudig ecosysteem.');\n  // Stap 1: Kies de parameters\n  // Stap 2: Werk één stap bij\n  // Stap 3: Voeg een ondergrens toe\n  // Stap 4: Test een andere startwaarde\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Dit model is een vereenvoudiging; echte ecosystemen zijn complexer.",
      "Plot de populaties om oscillaties te zien."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "molecuulmassa",
    "title": "Molecuulmassa berekenen",
    "emoji": "⚗️",
    "category": "Wetenschap",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Bereken de massa van een molecuul uit een formule.",
    "description": "Je leert een dictionary met atoommassa's en een eenvoudige parser. Je berekent de molaire massa van bekende stoffen.",
    "learn": [
      "chemie",
      "object",
      "parsen",
      "rekenen"
    ],
    "steps": [
      {
        "title": "Maak een atoomtabel",
        "text": "De waarden zijn afgeronde atoommassa's.",
        "code": "// Stap 1: Maak een atoomtabel\n// Molecuulmassa berekenen\n// Bereken de massa van een molecuul uit een formule.\n// Categorie: Wetenschap"
      },
      {
        "title": "Lees een formule",
        "text": "Ondersteun letters en kleine getallen.",
        "code": "// Stap 2: Lees een formule\n// Molecuulmassa berekenen\n// Bereken de massa van een molecuul uit een formule.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Molecuulmassa berekenen',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken de massa van een molecuul uit een formule.');\n  // Stap 1: Maak een atoomtabel\n  // Stap 2: Lees een formule\n  // Stap 3: Bereken de massa\n  // Stap 4: Test meerdere stoffen\n}"
      },
      {
        "title": "Bereken de massa",
        "text": "Vermenigvuldig elk atoom met zijn aantal.",
        "code": "// Stap 3: Bereken de massa\n// Molecuulmassa berekenen\n// Bereken de massa van een molecuul uit een formule.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Molecuulmassa berekenen',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken de massa van een molecuul uit een formule.');\n  // Stap 1: Maak een atoomtabel\n  // Stap 2: Lees een formule\n  // Stap 3: Bereken de massa\n  // Stap 4: Test meerdere stoffen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test meerdere stoffen",
        "text": "Controleer of de uitkomsten kloppen.",
        "code": "// Stap 4: Test meerdere stoffen\n// Molecuulmassa berekenen\n// Bereken de massa van een molecuul uit een formule.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Molecuulmassa berekenen',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken de massa van een molecuul uit een formule.');\n  // Stap 1: Maak een atoomtabel\n  // Stap 2: Lees een formule\n  // Stap 3: Bereken de massa\n  // Stap 4: Test meerdere stoffen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik haakjes in formules pas als je parser ze ondersteunt.",
      "Controleer je atoommassa's met een betrouwbare tabel."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "warmteverspreiding",
    "title": "Warmteverspreiding",
    "emoji": "🌡️",
    "category": "Wetenschap",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Simuleer hoe warmte zich verspreidt door een plaat.",
    "description": "Je leert een raster bijwerken met de warmtevergelijking. Je ziet hoe warmte van hete naar koude plekken stroomt.",
    "learn": [
      "simulatie",
      "raster",
      "warmte",
      "wiskunde"
    ],
    "steps": [
      {
        "title": "Maak een raster",
        "text": "Een lijst met rijen bevat temperaturen.",
        "code": "// Stap 1: Maak een raster\n// Warmteverspreiding\n// Simuleer hoe warmte zich verspreidt door een plaat.\n// Categorie: Wetenschap"
      },
      {
        "title": "Werk één stap bij",
        "text": "Elke cel wordt het gemiddelde van zijn buren.",
        "code": "// Stap 2: Werk één stap bij\n// Warmteverspreiding\n// Simuleer hoe warmte zich verspreidt door een plaat.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Warmteverspreiding',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer hoe warmte zich verspreidt door een plaat.');\n  // Stap 1: Maak een raster\n  // Stap 2: Werk één stap bij\n  // Stap 3: Herhaal en toon\n  // Stap 4: Voeg een warmtebron toe\n}"
      },
      {
        "title": "Herhaal en toon",
        "text": "Na veel stappen is de warmte verdeeld.",
        "code": "// Stap 3: Herhaal en toon\n// Warmteverspreiding\n// Simuleer hoe warmte zich verspreidt door een plaat.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Warmteverspreiding',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer hoe warmte zich verspreidt door een plaat.');\n  // Stap 1: Maak een raster\n  // Stap 2: Werk één stap bij\n  // Stap 3: Herhaal en toon\n  // Stap 4: Voeg een warmtebron toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Voeg een warmtebron toe",
        "text": "Houd één cel op een vaste temperatuur.",
        "code": "// Stap 4: Voeg een warmtebron toe\n// Warmteverspreiding\n// Simuleer hoe warmte zich verspreidt door een plaat.\n// Categorie: Wetenschap\n\nconst state = {\n  project: 'Warmteverspreiding',\n  categorie: 'Wetenschap',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer hoe warmte zich verspreidt door een plaat.');\n  // Stap 1: Maak een raster\n  // Stap 2: Werk één stap bij\n  // Stap 3: Herhaal en toon\n  // Stap 4: Voeg een warmtebron toe\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Dit is een diffusiemodel, geen volledige warmteberekening.",
      "Kleinere rasters zijn sneller om te testen."
    ],
    "next": [
      "priemgetallen",
      "fibonacci"
    ],
    "custom": false
  },
  {
    "id": "nieuwsbrief-aanmelding",
    "title": "Nieuwsbrief-aanmelding",
    "emoji": "📨",
    "category": "Web",
    "level": "Beginner",
    "time": "50 min",
    "summary": "Verzamel e-mailadressen via een webpagina-formulier.",
    "description": "Je leert formulieren verwerken, invoer controleren en aanmeldingen opslaan. Je schrijft alleen geldige adressen naar een bestand.",
    "learn": [
      "webpagina",
      "forms",
      "validatie",
      "bestanden"
    ],
    "steps": [
      {
        "title": "Toon het formulier",
        "text": "Een eenvoudig formulier met een e-mailveld.",
        "code": "// Stap 1: Toon het formulier\n// Nieuwsbrief-aanmelding\n// Verzamel e-mailadressen via een webpagina-formulier.\n// Categorie: Web"
      },
      {
        "title": "Controleer het adres",
        "text": "Een simpele controle op een apenstaart en een punt.",
        "code": "// Stap 2: Controleer het adres\n// Nieuwsbrief-aanmelding\n// Verzamel e-mailadressen via een webpagina-formulier.\n// Categorie: Web\n\nconst state = {\n  project: 'Nieuwsbrief-aanmelding',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verzamel e-mailadressen via een webpagina-formulier.');\n  // Stap 1: Toon het formulier\n  // Stap 2: Controleer het adres\n  // Stap 3: Sla de aanmelding op\n  // Stap 4: Toon het aantal aanmeldingen\n}"
      },
      {
        "title": "Sla de aanmelding op",
        "text": "Voorkom dubbele adressen.",
        "code": "// Stap 3: Sla de aanmelding op\n// Nieuwsbrief-aanmelding\n// Verzamel e-mailadressen via een webpagina-formulier.\n// Categorie: Web\n\nconst state = {\n  project: 'Nieuwsbrief-aanmelding',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verzamel e-mailadressen via een webpagina-formulier.');\n  // Stap 1: Toon het formulier\n  // Stap 2: Controleer het adres\n  // Stap 3: Sla de aanmelding op\n  // Stap 4: Toon het aantal aanmeldingen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon het aantal aanmeldingen",
        "text": "Een beheerroute geeft inzicht.",
        "code": "// Stap 4: Toon het aantal aanmeldingen\n// Nieuwsbrief-aanmelding\n// Verzamel e-mailadressen via een webpagina-formulier.\n// Categorie: Web\n\nconst state = {\n  project: 'Nieuwsbrief-aanmelding',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verzamel e-mailadressen via een webpagina-formulier.');\n  // Stap 1: Toon het formulier\n  // Stap 2: Controleer het adres\n  // Stap 3: Sla de aanmelding op\n  // Stap 4: Toon het aantal aanmeldingen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Verstuur geen echte nieuwsbrief zonder toestemming.",
      "Gebruik voor productie een database en dubbele opt-in."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "flask-favorieten",
    "title": "Favorieten bewaren",
    "emoji": "⭐",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Laat bezoekers favorieten opslaan in een cookie.",
    "description": "Je leert een lijst in een sessie bewaren en toggle-knoppen maken. Je begrijpt dat een cookie per browser geldt.",
    "learn": [
      "webpagina",
      "sessies",
      "cookies",
      "lijsten"
    ],
    "steps": [
      {
        "title": "Maak een itemlijst",
        "text": "Een paar voorbeelditems met een id.",
        "code": "// Stap 1: Maak een itemlijst\n// Favorieten bewaren\n// Laat bezoekers favorieten opslaan in een cookie.\n// Categorie: Web"
      },
      {
        "title": "Toon de items",
        "text": "Elk item krijgt een knop om te favorieten.",
        "code": "// Stap 2: Toon de items\n// Favorieten bewaren\n// Laat bezoekers favorieten opslaan in een cookie.\n// Categorie: Web\n\nconst state = {\n  project: 'Favorieten bewaren',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat bezoekers favorieten opslaan in een cookie.');\n  // Stap 1: Maak een itemlijst\n  // Stap 2: Toon de items\n  // Stap 3: Wissel de favoriet\n  // Stap 4: Toon alleen favorieten\n}"
      },
      {
        "title": "Wissel de favoriet",
        "text": "Voeg toe of verwijder uit de sessielijst.",
        "code": "// Stap 3: Wissel de favoriet\n// Favorieten bewaren\n// Laat bezoekers favorieten opslaan in een cookie.\n// Categorie: Web\n\nconst state = {\n  project: 'Favorieten bewaren',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat bezoekers favorieten opslaan in een cookie.');\n  // Stap 1: Maak een itemlijst\n  // Stap 2: Toon de items\n  // Stap 3: Wissel de favoriet\n  // Stap 4: Toon alleen favorieten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon alleen favorieten",
        "text": "Een filterroute maakt de lijst bruikbaar.",
        "code": "// Stap 4: Toon alleen favorieten\n// Favorieten bewaren\n// Laat bezoekers favorieten opslaan in een cookie.\n// Categorie: Web\n\nconst state = {\n  project: 'Favorieten bewaren',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat bezoekers favorieten opslaan in een cookie.');\n  // Stap 1: Maak een itemlijst\n  // Stap 2: Toon de items\n  // Stap 3: Wissel de favoriet\n  // Stap 4: Toon alleen favorieten\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Sessies verdwijnen als de browser cookies wist.",
      "Bewaar geen gevoelige gegevens in een cookie."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "sitemap-generator",
    "title": "Sitemap maken",
    "emoji": "🗺️",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Genereer een sitemap.xml voor je website.",
    "description": "Je leert XML opbouwen en URL's netjes escapen. Zoekmachines gebruiken een sitemap om je pagina's te vinden.",
    "learn": [
      "xml",
      "urls",
      "bestanden",
      "seo"
    ],
    "steps": [
      {
        "title": "Verzamel je pagina's",
        "text": "Een lijst met paden is genoeg.",
        "code": "// Stap 1: Verzamel je pagina's\n// Sitemap maken\n// Genereer een sitemap.xml voor je website.\n// Categorie: Web"
      },
      {
        "title": "Bouw de XML",
        "text": "Elke URL krijgt een loc en een prioriteit.",
        "code": "// Stap 2: Bouw de XML\n// Sitemap maken\n// Genereer een sitemap.xml voor je website.\n// Categorie: Web\n\nconst state = {\n  project: 'Sitemap maken',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer een sitemap.xml voor je website.');\n  // Stap 1: Verzamel je pagina\\'s\n  // Stap 2: Bouw de XML\n  // Stap 3: Schrijf het bestand\n  // Stap 4: Valideer de XML\n}"
      },
      {
        "title": "Schrijf het bestand",
        "text": "Sla de sitemap op in je webmap.",
        "code": "// Stap 3: Schrijf het bestand\n// Sitemap maken\n// Genereer een sitemap.xml voor je website.\n// Categorie: Web\n\nconst state = {\n  project: 'Sitemap maken',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer een sitemap.xml voor je website.');\n  // Stap 1: Verzamel je pagina\\'s\n  // Stap 2: Bouw de XML\n  // Stap 3: Schrijf het bestand\n  // Stap 4: Valideer de XML\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Valideer de XML",
        "text": "Gebruik een parser om te controleren of het bestand klopt.",
        "code": "// Stap 4: Valideer de XML\n// Sitemap maken\n// Genereer een sitemap.xml voor je website.\n// Categorie: Web\n\nconst state = {\n  project: 'Sitemap maken',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Genereer een sitemap.xml voor je website.');\n  // Stap 1: Verzamel je pagina\\'s\n  // Stap 2: Bouw de XML\n  // Stap 3: Schrijf het bestand\n  // Stap 4: Valideer de XML\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik volledige URL's met https.",
      "Verwijs alleen naar pagina's die echt bestaan."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "webhook-ontvanger",
    "title": "Webhook-ontvanger",
    "emoji": "🔔",
    "category": "Web",
    "level": "Gevorderd",
    "time": "90 min",
    "summary": "Ontvang JSON-berichten van een andere dienst.",
    "description": "Je leert POST-verzoeken zonder formulier verwerken en een gedeeld geheim controleren. Je logt alleen wat nodig is.",
    "learn": [
      "webpagina",
      "json",
      "webhooks",
      "beveiliging"
    ],
    "steps": [
      {
        "title": "Maak een endpoint",
        "text": "Accepteer alleen POST met JSON.",
        "code": "// Stap 1: Maak een endpoint\n// Webhook-ontvanger\n// Ontvang JSON-berichten van een andere dienst.\n// Categorie: Web"
      },
      {
        "title": "Controleer een geheim",
        "text": "Een gedeeld token in de header voorkomt misbruik.",
        "code": "// Stap 2: Controleer een geheim\n// Webhook-ontvanger\n// Ontvang JSON-berichten van een andere dienst.\n// Categorie: Web\n\nconst state = {\n  project: 'Webhook-ontvanger',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontvang JSON-berichten van een andere dienst.');\n  // Stap 1: Maak een endpoint\n  // Stap 2: Controleer een geheim\n  // Stap 3: Log het bericht\n  // Stap 4: Test lokaal\n}"
      },
      {
        "title": "Log het bericht",
        "text": "Schrijf een paar veilige velden naar een logbestand.",
        "code": "// Stap 3: Log het bericht\n// Webhook-ontvanger\n// Ontvang JSON-berichten van een andere dienst.\n// Categorie: Web\n\nconst state = {\n  project: 'Webhook-ontvanger',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontvang JSON-berichten van een andere dienst.');\n  // Stap 1: Maak een endpoint\n  // Stap 2: Controleer een geheim\n  // Stap 3: Log het bericht\n  // Stap 4: Test lokaal\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test lokaal",
        "text": "Gebruik curl of fetch om een bericht te sturen.",
        "code": "// Stap 4: Test lokaal\n// Webhook-ontvanger\n// Ontvang JSON-berichten van een andere dienst.\n// Categorie: Web\n\nconst state = {\n  project: 'Webhook-ontvanger',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Ontvang JSON-berichten van een andere dienst.');\n  // Stap 1: Maak een endpoint\n  // Stap 2: Controleer een geheim\n  // Stap 3: Log het bericht\n  // Stap 4: Test lokaal\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik een lange, willekeurige secret uit je omgeving.",
      "Log geen wachtwoorden of persoonlijke gegevens."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "csv-upload",
    "title": "CSV uploaden",
    "emoji": "📤",
    "category": "Web",
    "level": "Gemiddeld",
    "time": "75 min",
    "summary": "Laat een gebruiker een CSV uploaden en toon een samenvatting.",
    "description": "Je leert bestanduploads veilig verwerken en CSV parsen. Je toont alleen een voorbeeld en slaat het bestand tijdelijk op.",
    "learn": [
      "webpagina",
      "csv",
      "upload",
      "validatie"
    ],
    "steps": [
      {
        "title": "Maak een uploadformulier",
        "text": "Gebruik multipart en beperk de bestandstypes.",
        "code": "// Stap 1: Maak een uploadformulier\n// CSV uploaden\n// Laat een gebruiker een CSV uploaden en toon een samenvatting.\n// Categorie: Web"
      },
      {
        "title": "Lees de CSV",
        "text": "Decodeer als utf-8 en gebruik DictReader.",
        "code": "// Stap 2: Lees de CSV\n// CSV uploaden\n// Laat een gebruiker een CSV uploaden en toon een samenvatting.\n// Categorie: Web\n\nconst state = {\n  project: 'CSV uploaden',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een gebruiker een CSV uploaden en toon een samenvatting.');\n  // Stap 1: Maak een uploadformulier\n  // Stap 2: Lees de CSV\n  // Stap 3: Toon een voorbeeld\n  // Stap 4: Beperk de grootte\n}"
      },
      {
        "title": "Toon een voorbeeld",
        "text": "Laat de eerste regels zien in een tabel.",
        "code": "// Stap 3: Toon een voorbeeld\n// CSV uploaden\n// Laat een gebruiker een CSV uploaden en toon een samenvatting.\n// Categorie: Web\n\nconst state = {\n  project: 'CSV uploaden',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een gebruiker een CSV uploaden en toon een samenvatting.');\n  // Stap 1: Maak een uploadformulier\n  // Stap 2: Lees de CSV\n  // Stap 3: Toon een voorbeeld\n  // Stap 4: Beperk de grootte\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Beperk de grootte",
        "text": "Voorkom dat iemand een enorm bestand uploadt.",
        "code": "// Stap 4: Beperk de grootte\n// CSV uploaden\n// Laat een gebruiker een CSV uploaden en toon een samenvatting.\n// Categorie: Web\n\nconst state = {\n  project: 'CSV uploaden',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat een gebruiker een CSV uploaden en toon een samenvatting.');\n  // Stap 1: Maak een uploadformulier\n  // Stap 2: Lees de CSV\n  // Stap 3: Toon een voorbeeld\n  // Stap 4: Beperk de grootte\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Escape celwaarden voordat je ze in HTML zet.",
      "Bewaar uploads niet permanent zonder opschoning."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "eigen-404",
    "title": "Eigen foutpagina's",
    "emoji": "🚧",
    "category": "Web",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Maak vriendelijke 404- en 500-pagina's.",
    "description": "Je leert foutafhandeling in webpagina en het verschil tussen een foutpagina en een crash. Je houdt de site bruikbaar als er iets misgaat.",
    "learn": [
      "webpagina",
      "errors",
      "templates",
      "statuscodes"
    ],
    "steps": [
      {
        "title": "Maak een 404-pagina",
        "text": "Registreer een handler voor not found.",
        "code": "// Stap 1: Maak een 404-pagina\n// Eigen foutpagina\\'s\n// Maak vriendelijke 404- en 500-pagina\\'s.\n// Categorie: Web"
      },
      {
        "title": "Maak de template",
        "text": "Een korte uitleg en een link terug naar huis.",
        "code": "// Stap 2: Maak de template\n// Eigen foutpagina\\'s\n// Maak vriendelijke 404- en 500-pagina\\'s.\n// Categorie: Web\n\nconst state = {\n  project: 'Eigen foutpagina\\'s',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak vriendelijke 404- en 500-pagina\\'s.');\n  // Stap 1: Maak een 404-pagina\n  // Stap 2: Maak de template\n  // Stap 3: Vang serverfouten op\n  // Stap 4: Test de routes\n}"
      },
      {
        "title": "Vang serverfouten op",
        "text": "Toon nooit interne foutdetails aan bezoekers.",
        "code": "// Stap 3: Vang serverfouten op\n// Eigen foutpagina\\'s\n// Maak vriendelijke 404- en 500-pagina\\'s.\n// Categorie: Web\n\nconst state = {\n  project: 'Eigen foutpagina\\'s',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak vriendelijke 404- en 500-pagina\\'s.');\n  // Stap 1: Maak een 404-pagina\n  // Stap 2: Maak de template\n  // Stap 3: Vang serverfouten op\n  // Stap 4: Test de routes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test de routes",
        "text": "Vraag een onbekend pad op en controleer de statuscode.",
        "code": "// Stap 4: Test de routes\n// Eigen foutpagina\\'s\n// Maak vriendelijke 404- en 500-pagina\\'s.\n// Categorie: Web\n\nconst state = {\n  project: 'Eigen foutpagina\\'s',\n  categorie: 'Web',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak vriendelijke 404- en 500-pagina\\'s.');\n  // Stap 1: Maak een 404-pagina\n  // Stap 2: Maak de template\n  // Stap 3: Vang serverfouten op\n  // Stap 4: Test de routes\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Log fouten server-side, maar toon ze niet aan de gebruiker.",
      "Test ook een route die bewust een fout veroorzaakt."
    ],
    "next": [
      "weer-app",
      "webscraper"
    ],
    "custom": false
  },
  {
    "id": "veilige-bestandsnaam",
    "title": "Veilige bestandsnamen",
    "emoji": "🛡️",
    "category": "Security",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Maak gebruikersinvoer veilig voor bestandsnamen.",
    "description": "Je leert path traversal herkennen en bestandsnamen opschonen. Je voorkomt dat iemand met ../ bij systeembestanden komt.",
    "learn": [
      "pathlib",
      "strings",
      "security",
      "validatie"
    ],
    "steps": [
      {
        "title": "Zie het gevaar",
        "text": "Een naam met .. kan buiten de bedoelde map wijzen.",
        "code": "// Stap 1: Zie het gevaar\n// Veilige bestandsnamen\n// Maak gebruikersinvoer veilig voor bestandsnamen.\n// Categorie: Security"
      },
      {
        "title": "Schoon de naam op",
        "text": "Behoud alleen letters, cijfers, punt, streep en underscore.",
        "code": "// Stap 2: Schoon de naam op\n// Veilige bestandsnamen\n// Maak gebruikersinvoer veilig voor bestandsnamen.\n// Categorie: Security\n\nconst state = {\n  project: 'Veilige bestandsnamen',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak gebruikersinvoer veilig voor bestandsnamen.');\n  // Stap 1: Zie het gevaar\n  // Stap 2: Schoon de naam op\n  // Stap 3: Controleer de eindmap\n  // Stap 4: Test aanvallen\n}"
      },
      {
        "title": "Controleer de eindmap",
        "text": "De opgeloste locatie moet binnen de uploadmap blijven.",
        "code": "// Stap 3: Controleer de eindmap\n// Veilige bestandsnamen\n// Maak gebruikersinvoer veilig voor bestandsnamen.\n// Categorie: Security\n\nconst state = {\n  project: 'Veilige bestandsnamen',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak gebruikersinvoer veilig voor bestandsnamen.');\n  // Stap 1: Zie het gevaar\n  // Stap 2: Schoon de naam op\n  // Stap 3: Controleer de eindmap\n  // Stap 4: Test aanvallen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test aanvallen",
        "text": "Probeer paden met .. en met schuine strepen.",
        "code": "// Stap 4: Test aanvallen\n// Veilige bestandsnamen\n// Maak gebruikersinvoer veilig voor bestandsnamen.\n// Categorie: Security\n\nconst state = {\n  project: 'Veilige bestandsnamen',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Maak gebruikersinvoer veilig voor bestandsnamen.');\n  // Stap 1: Zie het gevaar\n  // Stap 2: Schoon de naam op\n  // Stap 3: Controleer de eindmap\n  // Stap 4: Test aanvallen\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Gebruik nooit de originele bestandsnaam zonder controle.",
      "Test op Windows en Linux als je beide ondersteunt."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "log-maskeren",
    "title": "Gevoelige data maskeren",
    "emoji": "🕶️",
    "category": "Security",
    "level": "Gemiddeld",
    "time": "60 min",
    "summary": "Verwijder e-mailadressen en tokens uit logregels.",
    "description": "Je leert regex gebruiken om gevoelige gegevens te herkennen. Je maakt logbestanden deelbaar zonder privégegevens weg te geven.",
    "learn": [
      "regex",
      "privacy",
      "loggen",
      "security"
    ],
    "steps": [
      {
        "title": "Maak testregels",
        "text": "Gebruik verzonnen gegevens.",
        "code": "// Stap 1: Maak testregels\n// Gevoelige data maskeren\n// Verwijder e-mailadressen en tokens uit logregels.\n// Categorie: Security"
      },
      {
        "title": "Maskeer e-mailadressen",
        "text": "Vervang het deel voor de apenstaart.",
        "code": "// Stap 2: Maskeer e-mailadressen\n// Gevoelige data maskeren\n// Verwijder e-mailadressen en tokens uit logregels.\n// Categorie: Security\n\nconst state = {\n  project: 'Gevoelige data maskeren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Maskeer tokens",
        "text": "Vervang waarden achter token= of password=.",
        "code": "// Stap 3: Maskeer tokens\n// Gevoelige data maskeren\n// Verwijder e-mailadressen en tokens uit logregels.\n// Categorie: Security\n\nconst state = {\n  project: 'Gevoelige data maskeren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verwijder e-mailadressen en tokens uit logregels.');\n  // Stap 1: Maak testregels\n  // Stap 2: Maskeer e-mailadressen\n  // Stap 3: Maskeer tokens\n  // Stap 4: Verwerk het log\n  // Stap 5: Controleer het resultaat\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Verwerk het log",
        "text": "Pas beide filters toe en schrijf een schoner bestand.",
        "code": "// Stap 4: Verwerk het log\n// Gevoelige data maskeren\n// Verwijder e-mailadressen en tokens uit logregels.\n// Categorie: Security\n\nconst state = {\n  project: 'Gevoelige data maskeren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verwijder e-mailadressen en tokens uit logregels.');\n  // Stap 1: Maak testregels\n  // Stap 2: Maskeer e-mailadressen\n  // Stap 3: Maskeer tokens\n  // Stap 4: Verwerk het log\n  // Stap 5: Controleer het resultaat\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Controleer het resultaat",
        "text": "Zoek naar apenstaarten en tokenwaarden.",
        "code": "// Stap 5: Controleer het resultaat\n// Gevoelige data maskeren\n// Verwijder e-mailadressen en tokens uit logregels.\n// Categorie: Security\n\nconst state = {\n  project: 'Gevoelige data maskeren',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Verwijder e-mailadressen en tokens uit logregels.');\n  // Stap 1: Maak testregels\n  // Stap 2: Maskeer e-mailadressen\n  // Stap 3: Maskeer tokens\n  // Stap 4: Verwerk het log\n  // Stap 5: Controleer het resultaat\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test je regex op valse positieven.",
      "Verwijder logs met geheimen liever helemaal."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "hash-kraken",
    "title": "Hash kraken (demo)",
    "emoji": "🔓",
    "category": "Security",
    "level": "Gemiddeld",
    "time": "70 min",
    "summary": "Laat zien waarom korte wachtwoorden onveilig zijn.",
    "description": "Je leert een woordenlijstaanval op een hash simuleren. Je gebruikt alleen zelfgemaakte hashes en verzonnen wachtwoorden.",
    "learn": [
      "hashlib",
      "woordenlijst",
      "security",
      "demo"
    ],
    "steps": [
      {
        "title": "Maak een doelhash",
        "text": "Hash een zwak testwachtwoord.",
        "code": "// Stap 1: Maak een doelhash\n// Hash kraken (demo)\n// Laat zien waarom korte wachtwoorden onveilig zijn.\n// Categorie: Security"
      },
      {
        "title": "Probeer woorden",
        "text": "Hash elk woord uit een kleine lijst en vergelijk.",
        "code": "// Stap 2: Probeer woorden\n// Hash kraken (demo)\n// Laat zien waarom korte wachtwoorden onveilig zijn.\n// Categorie: Security\n\nconst state = {\n  project: 'Hash kraken (demo)',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat zien waarom korte wachtwoorden onveilig zijn.');\n  // Stap 1: Maak een doelhash\n  // Stap 2: Probeer woorden\n  // Stap 3: Voeg cijfers toe\n  // Stap 4: Trek de les\n}"
      },
      {
        "title": "Voeg cijfers toe",
        "text": "Echte aanvallers proberen ook varianten.",
        "code": "// Stap 3: Voeg cijfers toe\n// Hash kraken (demo)\n// Laat zien waarom korte wachtwoorden onveilig zijn.\n// Categorie: Security\n\nconst state = {\n  project: 'Hash kraken (demo)',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat zien waarom korte wachtwoorden onveilig zijn.');\n  // Stap 1: Maak een doelhash\n  // Stap 2: Probeer woorden\n  // Stap 3: Voeg cijfers toe\n  // Stap 4: Trek de les\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Trek de les",
        "text": "Lange wachtwoorden en een salt maken dit veel moeilijker.",
        "code": "// Stap 4: Trek de les\n// Hash kraken (demo)\n// Laat zien waarom korte wachtwoorden onveilig zijn.\n// Categorie: Security\n\nconst state = {\n  project: 'Hash kraken (demo)',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Laat zien waarom korte wachtwoorden onveilig zijn.');\n  // Stap 1: Maak een doelhash\n  // Stap 2: Probeer woorden\n  // Stap 3: Voeg cijfers toe\n  // Stap 4: Trek de les\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Kraak alleen je eigen testhashes.",
      "Gebruik geen echte wachtwoorden of hashes van anderen."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "twee-factor-demo",
    "title": "Twee-factor demo",
    "emoji": "📱",
    "category": "Security",
    "level": "Gevorderd",
    "time": "2 uur",
    "summary": "Simuleer een tijdelijke code met HMAC.",
    "description": "Je leert hoe tijdgebaseerde codes werken: een geheim plus de tijd, gehasht met HMAC. Je vergelijkt codes veilig met compare_digest.",
    "learn": [
      "hmac",
      "tijd",
      "security",
      "codes"
    ],
    "steps": [
      {
        "title": "Maak een geheim",
        "text": "De sleutel blijft op de server en in de authenticator-app.",
        "code": "// Stap 1: Maak een geheim\n// Twee-factor demo\n// Simuleer een tijdelijke code met HMAC.\n// Categorie: Security"
      },
      {
        "title": "Bereken een code",
        "text": "Gebruik een tijdvak van 30 seconden.",
        "code": "// Stap 2: Bereken een code\n// Twee-factor demo\n// Simuleer een tijdelijke code met HMAC.\n// Categorie: Security\n\nconst state = {\n  project: 'Twee-factor demo',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een tijdelijke code met HMAC.');\n  // Stap 1: Maak een geheim\n  // Stap 2: Bereken een code\n  // Stap 3: Controleer de code\n  // Stap 4: Test de demo\n}"
      },
      {
        "title": "Controleer de code",
        "text": "Vergelijk in constante tijd en accepteer één tijdvak speling.",
        "code": "// Stap 3: Controleer de code\n// Twee-factor demo\n// Simuleer een tijdelijke code met HMAC.\n// Categorie: Security\n\nconst state = {\n  project: 'Twee-factor demo',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een tijdelijke code met HMAC.');\n  // Stap 1: Maak een geheim\n  // Stap 2: Bereken een code\n  // Stap 3: Controleer de code\n  // Stap 4: Test de demo\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Test de demo",
        "text": "Print de code en controleer hem direct.",
        "code": "// Stap 4: Test de demo\n// Twee-factor demo\n// Simuleer een tijdelijke code met HMAC.\n// Categorie: Security\n\nconst state = {\n  project: 'Twee-factor demo',\n  categorie: 'Security',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Simuleer een tijdelijke code met HMAC.');\n  // Stap 1: Maak een geheim\n  // Stap 2: Bereken een code\n  // Stap 3: Controleer de code\n  // Stap 4: Test de demo\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Dit is een leerproject; gebruik in productie een bewezen TOTP-bibliotheek.",
      "Toon het geheim nooit in een log."
    ],
    "next": [
      "wachtwoord-sterkt",
      "caesar-cipher"
    ],
    "custom": false
  },
  {
    "id": "kleurenkiezer",
    "title": "Kleurenkiezer",
    "emoji": "🌈",
    "category": "GUI",
    "level": "Beginner",
    "time": "40 min",
    "summary": "Kies een kleur en kopieer de hexcode.",
    "description": "Je leert kleuren mengen met schuifjes en hexcodes maken. Je bouwt een handig hulpmiddel voor webdesign.",
    "learn": [
      "HTML en JavaScript",
      "rgb",
      "hex",
      "schuifjes"
    ],
    "steps": [
      {
        "title": "Maak drie schuifjes",
        "text": "Rood, groen en blauw lopen van 0 tot 255.",
        "code": "// Stap 1: Maak drie schuifjes\n// Kleurenkiezer\n// Kies een kleur en kopieer de hexcode.\n// Categorie: GUI"
      },
      {
        "title": "Toon de kleur",
        "text": "Een label met een achtergrondkleur laat het resultaat zien.",
        "code": "// Stap 2: Toon de kleur\n// Kleurenkiezer\n// Kies een kleur en kopieer de hexcode.\n// Categorie: GUI\n\nconst state = {\n  project: 'Kleurenkiezer',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Kies een kleur en kopieer de hexcode.');\n  // Stap 1: Maak drie schuifjes\n  // Stap 2: Toon de kleur\n  // Stap 3: Werk de hexcode bij\n  // Stap 4: Kopieer de code\n}"
      },
      {
        "title": "Werk de hexcode bij",
        "text": "Maak een hexcode en toon die.",
        "code": "// Stap 3: Werk de hexcode bij\n// Kleurenkiezer\n// Kies een kleur en kopieer de hexcode.\n// Categorie: GUI\n\nconst state = {\n  project: 'Kleurenkiezer',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Kies een kleur en kopieer de hexcode.');\n  // Stap 1: Maak drie schuifjes\n  // Stap 2: Toon de kleur\n  // Stap 3: Werk de hexcode bij\n  // Stap 4: Kopieer de code\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Kopieer de code",
        "text": "Een knop zet de hexcode op het klembord.",
        "code": "// Stap 4: Kopieer de code\n// Kleurenkiezer\n// Kies een kleur en kopieer de hexcode.\n// Categorie: GUI\n\nconst state = {\n  project: 'Kleurenkiezer',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Kies een kleur en kopieer de hexcode.');\n  // Stap 1: Maak drie schuifjes\n  // Stap 2: Toon de kleur\n  // Stap 3: Werk de hexcode bij\n  // Stap 4: Kopieer de code\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de kleur op een witte en een donkere achtergrond.",
      "Controleer het contrast voordat je de kleur gebruikt."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "stopwatch-gui",
    "title": "Stopwatch",
    "emoji": "⏱️",
    "category": "GUI",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Bouw een stopwatch met start, stop en reset.",
    "description": "Je leert tijd opslaan en een label elke 100 milliseconden verversen. Je oefent met knoppen en eenvoudige state.",
    "learn": [
      "HTML en JavaScript",
      "tijd",
      "after",
      "knoppen"
    ],
    "steps": [
      {
        "title": "Maak het scherm",
        "text": "Een groot label toont de tijd.",
        "code": "// Stap 1: Maak het scherm\n// Stopwatch\n// Bouw een stopwatch met start, stop en reset.\n// Categorie: GUI"
      },
      {
        "title": "Start de timer",
        "text": "Bewaar de starttijd en een vlag.",
        "code": "// Stap 2: Start de timer\n// Stopwatch\n// Bouw een stopwatch met start, stop en reset.\n// Categorie: GUI\n\nconst state = {\n  project: 'Stopwatch',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een stopwatch met start, stop en reset.');\n  // Stap 1: Maak het scherm\n  // Stap 2: Start de timer\n  // Stap 3: Werk de weergave bij\n  // Stap 4: Stop en reset\n}"
      },
      {
        "title": "Werk de weergave bij",
        "text": "Bereken de verstreken tijd elke 100 ms.",
        "code": "// Stap 3: Werk de weergave bij\n// Stopwatch\n// Bouw een stopwatch met start, stop en reset.\n// Categorie: GUI\n\nconst state = {\n  project: 'Stopwatch',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een stopwatch met start, stop en reset.');\n  // Stap 1: Maak het scherm\n  // Stap 2: Start de timer\n  // Stap 3: Werk de weergave bij\n  // Stap 4: Stop en reset\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Stop en reset",
        "text": "Stop de lus en zet de tijd terug.",
        "code": "// Stap 4: Stop en reset\n// Stopwatch\n// Bouw een stopwatch met start, stop en reset.\n// Categorie: GUI\n\nconst state = {\n  project: 'Stopwatch',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bouw een stopwatch met start, stop en reset.');\n  // Stap 1: Maak het scherm\n  // Stap 2: Start de timer\n  // Stap 3: Werk de weergave bij\n  // Stap 4: Stop en reset\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test de stopwatch na een minuut.",
      "Gebruik perf_counter voor korte metingen."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "mp3-speler",
    "title": "Muziekspeler",
    "emoji": "🎧",
    "category": "GUI",
    "level": "Gemiddeld",
    "time": "90 min",
    "summary": "Beluister een lokaal muziekbestand met knoppen.",
    "description": "Je leert Canvas.mixer gebruiken en een bestandsdialoog openen. Je bouwt een eenvoudige speler voor je eigen muziek.",
    "learn": [
      "Canvas",
      "mixer",
      "filedialog",
      "knoppen"
    ],
    "steps": [
      {
        "title": "Start de mixer",
        "text": "Canvas.mixer kan mp3 en ogg afspelen.",
        "code": "// Stap 1: Start de mixer\n// Muziekspeler\n// Beluister een lokaal muziekbestand met knoppen.\n// Categorie: GUI"
      },
      {
        "title": "Laad een bestand",
        "text": "Vraag de gebruiker om een muziekbestand.",
        "code": "// Stap 2: Laad een bestand\n// Muziekspeler\n// Beluister een lokaal muziekbestand met knoppen.\n// Categorie: GUI\n\nconst state = {\n  project: 'Muziekspeler',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};"
      },
      {
        "title": "Voeg bediening toe",
        "text": "Stop, pauze en hervat met knoppen.",
        "code": "// Stap 3: Voeg bediening toe\n// Muziekspeler\n// Beluister een lokaal muziekbestand met knoppen.\n// Categorie: GUI\n\nconst state = {\n  project: 'Muziekspeler',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beluister een lokaal muziekbestand met knoppen.');\n  // Stap 1: Start de mixer\n  // Stap 2: Laad een bestand\n  // Stap 3: Voeg bediening toe\n  // Stap 4: Stel het volume in\n  // Stap 5: Start de app\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}"
      },
      {
        "title": "Stel het volume in",
        "text": "Het volume loopt van 0.0 tot 1.0.",
        "code": "// Stap 4: Stel het volume in\n// Muziekspeler\n// Beluister een lokaal muziekbestand met knoppen.\n// Categorie: GUI\n\nconst state = {\n  project: 'Muziekspeler',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beluister een lokaal muziekbestand met knoppen.');\n  // Stap 1: Start de mixer\n  // Stap 2: Laad een bestand\n  // Stap 3: Voeg bediening toe\n  // Stap 4: Stel het volume in\n  // Stap 5: Start de app\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Start de app",
        "text": "Houd het venster open.",
        "code": "// Stap 5: Start de app\n// Muziekspeler\n// Beluister een lokaal muziekbestand met knoppen.\n// Categorie: GUI\n\nconst state = {\n  project: 'Muziekspeler',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Beluister een lokaal muziekbestand met knoppen.');\n  // Stap 1: Start de mixer\n  // Stap 2: Laad een bestand\n  // Stap 3: Voeg bediening toe\n  // Stap 4: Stel het volume in\n  // Stap 5: Start de app\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met een kort bestand.",
      "Gebruik alleen muziek die je mag afspelen."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  },
  {
    "id": "bmi-app",
    "title": "BMI-app",
    "emoji": "⚖️",
    "category": "GUI",
    "level": "Beginner",
    "time": "45 min",
    "summary": "Bereken je BMI en toon een categorie.",
    "description": "Je leert invoer omzetten naar floats en een berekening tonen. Je voegt een duidelijke waarschuwing toe dat BMI een ruwe maat is.",
    "learn": [
      "HTML en JavaScript",
      "floats",
      "berekenen",
      "gezondheid"
    ],
    "steps": [
      {
        "title": "Maak de invoervelden",
        "text": "Vraag lengte in centimeters en gewicht in kilo's.",
        "code": "// Stap 1: Maak de invoervelden\n// BMI-app\n// Bereken je BMI en toon een categorie.\n// Categorie: GUI"
      },
      {
        "title": "Bereken de BMI",
        "text": "Deel gewicht door lengte in meters in het kwadraat.",
        "code": "// Stap 2: Bereken de BMI\n// BMI-app\n// Bereken je BMI en toon een categorie.\n// Categorie: GUI\n\nconst state = {\n  project: 'BMI-app',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken je BMI en toon een categorie.');\n  // Stap 1: Maak de invoervelden\n  // Stap 2: Bereken de BMI\n  // Stap 3: Voeg een categorie toe\n  // Stap 4: Toon een waarschuwing\n}"
      },
      {
        "title": "Voeg een categorie toe",
        "text": "Gebruik de officiële grenzen als ruwe indicatie.",
        "code": "// Stap 3: Voeg een categorie toe\n// BMI-app\n// Bereken je BMI en toon een categorie.\n// Categorie: GUI\n\nconst state = {\n  project: 'BMI-app',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken je BMI en toon een categorie.');\n  // Stap 1: Maak de invoervelden\n  // Stap 2: Bereken de BMI\n  // Stap 3: Voeg een categorie toe\n  // Stap 4: Toon een waarschuwing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}"
      },
      {
        "title": "Toon een waarschuwing",
        "text": "BMI houdt geen rekening met spier massa of leeftijd.",
        "code": "// Stap 4: Toon een waarschuwing\n// BMI-app\n// Bereken je BMI en toon een categorie.\n// Categorie: GUI\n\nconst state = {\n  project: 'BMI-app',\n  categorie: 'GUI',\n  functies: [],\n  log: [],\n  voltooid: 0\n};\n\nfunction start() {\n  console.log('Start: ' + state.project);\n  console.log('Doel: Bereken je BMI en toon een categorie.');\n  // Stap 1: Maak de invoervelden\n  // Stap 2: Bereken de BMI\n  // Stap 3: Voeg een categorie toe\n  // Stap 4: Toon een waarschuwing\n}\n\nfunction toonInfo(state){\n  console.log('Project: ' + state.project);\n  state.log.push('info');\n  state.voltooid += 1;\n}\n\nfunction toonResultaat(state) {\n  console.log('--- Resultaat ---');\n  console.log('Project:', state.project);\n  console.log('Functies:', state.functies.join(', '));\n  console.log('Voltooid:', state.voltooid);\n  console.log('Log:', state.log);\n}\n\nstart();\ntoonInfo(state);\ntoonResultaat(state);"
      }
    ],
    "tips": [
      "Test met een geldige en een ongeldige invoer.",
      "Vraag bij twijfel altijd advies aan een professional."
    ],
    "next": [
      "pomodoro-timer",
      "rekenmachine-gui"
    ],
    "custom": false
  }
];
