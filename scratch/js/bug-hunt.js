/* Bug-jacht: korte, gecureerde stukjes code met precies één duidelijke fout.
   De leerling voert de code uit, vergelijkt de uitvoer met wat er moest komen,
   vraagt eventueel een hint en bekijkt daarna de oplossing. */

export const BUG_HUNT = [
  { id:"tekst-en-getal", duel:{ question:"Wat is de fout?", options:["Je voegt tekst en getal verkeerd samen.","De variabele score bestaat niet.","Zeg kan alleen getallen tonen."] },
    title:"De score die niet klopt", emoji:"🔢", level:"Beginner",
    intro:"Dit project wil de score tonen, maar er gaat iets mis.",
    broken:"maak variabele [score]\nmaak [score] 10\nzeg [voeg [Score:] en (score) samen]",
    expected:"Score: 10",
    hint:"Gebruik het blok 'voeg ... samen' met een tekst en het getal.",
    fix:"maak variabele [score]\nmaak [score] 10\nzeg [voeg [Score: ] en (score) samen]",
    explanation:"Met 'voeg samen' maak je van tekst en getal één tekst." },
  { id:"range-einde", duel:{ question:"Wat is de fout?", options:["De lus herhaalt 4 keer in plaats van 5.","De lus stopt meteen.","Er ontbreekt een blok."] },
    title:"Eén keer te weinig", emoji:"1️⃣", level:"Beginner",
    intro:"Je wilt 5 keer een stap tonen.",
    broken:"herhaal (4)\n  zeg [Stap]",
    expected:"Stap stap stap stap stap",
    hint:"Zet het aantal herhalingen op 5.",
    fix:"herhaal (5)\n  zeg [Stap]",
    explanation:"Het getal in 'herhaal' is het aantal keren." },
  { id:"enkele-is", duel:{ question:"Wat is de fout?", options:["Je vergelijkt met = in plaats van =.","De variabele bestaat niet.","Het als-blok staat verkeerd."] },
    title:"De vergelijking", emoji:"⚖️", level:"Beginner",
    intro:"Het programma moet controleren of de score 10 is.",
    broken:"maak [score] 10\nals <(score) = [10]> dan\n  zeg [Geslaagd]",
    expected:"Geslaagd",
    hint:"Gebruik het vergelijkingsblok met een getal, zonder aanhalingstekens.",
    fix:"maak [score] 10\nals <(score) = (10)> dan\n  zeg [Geslaagd]",
    explanation:"Vergelijk getallen met het getallenblok, niet met tekst." },
  { id:"vergeten-return", duel:{ question:"Wat is de fout?", options:["Het blok geeft niets terug.","Het blok heeft een verkeerde naam.","zeg ontbreekt."] },
    title:"Het blok dat niets teruggeeft", emoji:"↩️", level:"Gemiddeld",
    intro:"Je wilt dat een blok een antwoord geeft.",
    broken:"maak blok [verdubbel]\n  (n) * (2)\nzeg [verdubbel (6)]",
    expected:"12",
    hint:"Gebruik het blok 'geef ... terug'.",
    fix:"maak blok [verdubbel]\n  geef ((n) * (2)) terug\nzeg [verdubbel (6)]",
    explanation:"Zonder 'geef terug' werkt een aangepast blok niet als antwoord." },
  { id:"lijst-index", duel:{ question:"Wat is de fout?", options:["Lijsten beginnen bij 1.","Lijsten beginnen bij 0.","De lijst is leeg."] },
    title:"Het verkeerde item", emoji:"📋", level:"Beginner",
    intro:"Je wilt het eerste item van de lijst tonen.",
    broken:"maak lijst [namen]\nvoeg [Sam] aan [namen] toe\nzeg [item (2) van [namen]]",
    expected:"Sam",
    hint:"Het eerste item zit op plek 1 in Scratch.",
    fix:"maak lijst [namen]\nvoeg [Sam] aan [namen] toe\nzeg [item (1) van [namen]]",
    explanation:"Scratch lijsten beginnen bij 1, arrays in andere talen vaak bij 0." },
  { id:"herhaal-altijd", duel:{ question:"Wat is de fout?", options:["Er ontbreekt een stopblok.","De groene vlag ontbreekt.","Herhaal altijd kan niet."] },
    title:"De lus die niet stopt", emoji:"🔁", level:"Gemiddeld",
    intro:"Je programma blijft doorlopen.",
    broken:"wanneer groene vlag\nherhaal altijd\n  verander [score] met 1",
    expected:"stopt na 10",
    hint:"Voeg een als-blok toe met 'stop alle'.",
    fix:"wanneer groene vlag\nherhaal altijd\n  verander [score] met 1\n  als <(score) > [10]> dan\n    stop alle",
    explanation:"Met 'stop alle' beëindig je een lus." },
  { id:"botsing", duel:{ question:"Wat is de fout?", options:["Je gebruikt het verkeerde botsingsblok.","De sprite bestaat niet.","Kleur is niet belangrijk."] },
    title:"De botsing die niet werkt", emoji:"💥", level:"Gemiddeld",
    intro:"Je wilt dat het spel stopt bij een botsing.",
    broken:"als <raak ik [kleur rood]?> dan\n  zeg [Game over]",
    expected:"Game over",
    hint:"Gebruik 'raak ik [sprite]?' in plaats van een kleur.",
    fix:"als <raak ik [asteroïde]?> dan\n  zeg [Game over]\n  stop alle",
    explanation:"Het blok 'raak ik [sprite]?' controleert botsingen." },
  { id:"variabele", duel:{ question:"Wat is de fout?", options:["De variabele is niet gemaakt.","De waarde is verkeerd.","zeg kan geen variabelen tonen."] },
    title:"De variabele die ontbreekt", emoji:"❓", level:"Beginner",
    intro:"Je wilt de score tonen, maar er gaat iets mis.",
    broken:"zeg [score]",
    expected:"0",
    hint:"Maak eerst de variabele [score] en zet hem op 0.",
    fix:"maak variabele [score]\nmaak [score] 0\nzeg [score]",
    explanation:"Een variabele moet bestaan voordat je hem kunt gebruiken." }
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
