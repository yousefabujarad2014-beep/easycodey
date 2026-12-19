/* Bug-jacht: korte, gecureerde stukjes code met precies één duidelijke fout.
   De leerling voert de code uit, vergelijkt de uitvoer met wat er moest komen,
   vraagt eventueel een hint en bekijkt daarna de oplossing. */

export const BUG_HUNT = [
  { id:"tekst-en-getal", duel:{ question:"Wat is de fout?", options:["Je plakt tekst en getal met + aan elkaar.","De variabele score bestaat niet.","console.log kan alleen getallen tonen."] },
    title:"De score die niet opgeteld wordt", emoji:"🔢", level:"Beginner",
    intro:"Dit programma wil de score tonen. Voer het uit en kijk naar de uitvoer.",
    broken:"let score = 10;\nconsole.log('Score: ' + score + 5);",
    expected:"Score: 105",
    hint:"Je plakt tekst aan een getal. Zet de som tussen haakjes: (score + 5).",
    fix:"let score = 10;\nconsole.log('Score: ' + (score + 5));",
    explanation:"+ plakt tekst aan elkaar. Met haakjes reken je eerst de som uit." },
  { id:"range-einde", duel:{ question:"Wat is de fout?", options:["De lus telt tot 4 in plaats van 5.","De lus print alleen de eerste waarde.","Er ontbreekt een variabele."] },
    title:"Eén getal te weinig", emoji:"1️⃣", level:"Beginner",
    intro:"De bedoeling is om 1 tot en met 5 te tonen. Er ontbreekt steeds één getal.",
    broken:"for (let getal = 1; getal < 5; getal++) {\n  console.log(getal);\n}",
    expected:"1\n2\n3\n4\n5",
    hint:"< 5 stopt bij 4. Gebruik <= 5.",
    fix:"for (let getal = 1; getal <= 5; getal++) {\n  console.log(getal);\n}",
    explanation:"Bij < stopt de lus vóór het laatste getal. Met <= tel je het mee." },
  { id:"enkele-is", duel:{ question:"Wat is de fout?", options:["Er staat één = in plaats van ===.","De variabele score heeft een verkeerde naam.","console.log hoort buiten de if."] },
    title:"De vergelijking die niet klopt", emoji:"⚖️", level:"Beginner",
    intro:"Het programma moet zeggen of de score hoog genoeg is.",
    broken:"let score = 10;\nif (score = 12) {\n  console.log('Geslaagd');\n}",
    expected:"(geen uitvoer)",
    hint:"Eén = wijst een waarde toe. Vergelijken doe je met ===.",
    fix:"let score = 10;\nif (score === 10) {\n  console.log('Geslaagd');\n}",
    explanation:"Met = maak je een variabele. Met === vergelijk je twee waarden." },
  { id:"hoofdletter-sleutel", duel:{ question:"Wat is de fout?", options:["Je leest de verkeerde eigenschap.","Het object bestaat niet.","console.log is verkeerd gespeld."] },
    title:"De verkeerde eigenschap", emoji:"🔤", level:"Beginner",
    intro:"Het programma moet de naam van het object tonen.",
    broken:"const persoon = { naam: 'Sam' };\nconsole.log(persoon.Naam);",
    expected:"Sam",
    hint:"JavaScript is hoofdlettergevoelig. De eigenschap heet naam, niet Naam.",
    fix:"const persoon = { naam: 'Sam' };\nconsole.log(persoon.naam);",
    explanation:"Eigenschappen moet je exact goed spellen, inclusief hoofdletters." },
  { id:"vergeten-return", duel:{ question:"Wat is de fout?", options:["De functie geeft niets terug.","De functie heeft de verkeerde naam.","console.log ontbreekt."] },
    title:"De functie die niets teruggeeft", emoji:"↩️", level:"Gemiddeld",
    intro:"De functie moet het dubbele teruggeven, maar toont niets.",
    broken:"function verdubbel(n) {\n  n * 2;\n}\nconsole.log(verdubbel(6));",
    expected:"12",
    hint:"Gebruik return om een waarde terug te geven.",
    fix:"function verdubbel(n) {\n  return n * 2;\n}\nconsole.log(verdubbel(6));",
    explanation:"Zonder return geeft een functie undefined terug." },
  { id:"lijst-index", duel:{ question:"Wat is de fout?", options:["Arrays beginnen bij 0.","De array is leeg.","console.log kan geen array tonen."] },
    title:"Het verkeerde item", emoji:"📋", level:"Beginner",
    intro:"Je wilt het eerste item van de array tonen.",
    broken:"const namen = ['Sam', 'Amina'];\nconsole.log(namen[1]);",
    expected:"Sam",
    hint:"Het eerste item zit op index 0, niet op 1.",
    fix:"const namen = ['Sam', 'Amina'];\nconsole.log(namen[0]);",
    explanation:"JavaScript telt vanaf 0. Index 1 is het tweede item." },
  { id:"inspringen", duel:{ question:"Wat is de fout?", options:["De accolade van de if ontbreekt.","De variabele is niet gemaakt.","console.log staat op de verkeerde regel."] },
    title:"Het blok dat niet sluit", emoji:"🧱", level:"Beginner",
    intro:"De if moet twee regels bevatten, maar er gaat iets mis.",
    broken:"let score = 10;\nif (score > 5)\nconsole.log('Hoog');\nconsole.log('Klaar');",
    expected:"Hoog\nKlaar",
    hint:"Zet de regel binnen de if tussen { en }.",
    fix:"let score = 10;\nif (score > 5) {\n  console.log('Hoog');\n}\nconsole.log('Klaar');",
    explanation:"Zonder accolades geldt alleen de eerste volgende regel." },
  { id:"verkeerde-methode", duel:{ question:"Wat is de fout?", options:["push heet in JavaScript zo.","Je gebruikt append in plaats van push.","De array kan niet groeien."] },
    title:"De verkeerde methode", emoji:"🧩", level:"Beginner",
    intro:"Je wilt een item aan de array toevoegen.",
    broken:"const taken = ['Leren'];\ntaken.append('Spelen');\nconsole.log(taken);",
    expected:"[ 'Leren', 'Spelen' ]",
    hint:"In JavaScript heet de methode push.",
    fix:"const taken = ['Leren'];\ntaken.push('Spelen');\nconsole.log(taken);",
    explanation:"Arrays hebben .push() om een item toe te voegen." }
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
