/* Maakt de uitleg van Scratch en JavaScript taal-eigen.
   De structuur (velden, aantal stappen, volgorde, code-opbouw) blijft gelijk. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const shared = [
  ["Vergelijk de gok met het geheime getal. Gebruik elif voor de tweede controle: zo wordt alleen de juiste tak uitgevoerd.", "@ELIF@"],
  ["Als iemand 'abc' typt, crasht int(). Met try en except vang je die fout op en vraag je opnieuw. Zo werkt je spel pas echt goed.", "@INPUT@"],
  ["Een while True-loop toont steeds hetzelfde menu. Met break stop je het programma. Zo werkt bijna elke terminal-app.", "@MENU@"],
  ["Een API kan traag zijn of offline. Met try/except voorkom je dat je programma crasht. Geef een duidelijke melding en stop netjes.", "@API@"],
  ["Met de csv-module maak je een bestand dat je in Excel of Google Sheets kunt openen. newline='' voorkomt lege regels op Windows.", "@CSV@"],
  ["De wave-module schrijft de header en de samples.", "@WAVE@"],
  ["\"if / elif / else\"", "@IFELSE@"]
];

const localized = {
  scratch: {
    "@ELIF@": "Vergelijk de gok met het geheime getal. Gebruik een Anders als-blok voor de tweede controle: zo wordt alleen de juiste tak uitgevoerd.",
    "@INPUT@": "Als iemand 'abc' typt, kun je dat niet als getal gebruiken. Controleer de invoer met een Als-blok en vraag opnieuw. Zo werkt je spel pas echt goed.",
    "@MENU@": "Een Herhaal voor altijd-blok toont steeds hetzelfde menu. Met Stop dit script stop je het programma. Zo werkt bijna elke app.",
    "@API@": "Een API kan traag zijn of offline. Controleer het antwoord voordat je het gebruikt, zodat je project niet crasht. Geef een duidelijke melding en stop netjes.",
    "@CSV@": "Met een lijst kun je de gegevens bewaren en ze als tekstbestand downloaden, bijvoorbeeld voor Excel of Google Sheets.",
    "@WAVE@": "Het Geluid-blok bewaart de toon als een sample.",
    "@IFELSE@": "\"als / anders als / anders\"",
    "Met de module random laat je Scratch willekeurig kiezen. Print het getal één keer tijdens het testen, zodat je weet of je code klopt. Daarna haal je die regel weer weg.":
      "Met het blok Willekeurig getal laat je Scratch willekeurig kiezen. Laat het getal één keer zien met een zeg-blok tijdens het testen. Daarna haal je dat blok weer weg.",
    "prompt() geeft altijd tekst terug. Met int() maak je er een heel getal van. Test wat er gebeurt als je letters intypt — daar komen we later op terug.":
      "Het blok Vraag en wacht geeft altijd tekst terug. Met Zet om naar getal maak je er een heel getal van. Test wat er gebeurt als je letters intypt — daar komen we later op terug.",
    "Een while-loop blijft vragen stellen tot de speler wint. De teller pogingen houdt bij hoeveel gokken je nodig had. Met break stop je de loop.":
      "Een Herhaal tot-blok blijft vragen stellen tot de speler wint. De teller pogingen houdt bij hoeveel gokken je nodig had. Met Stop dit script stop je de lus."
  },
  javascript: {
    "@ELIF@": "Vergelijk de gok met het geheime getal. Gebruik else if voor de tweede controle: zo wordt alleen de juiste tak uitgevoerd.",
    "@INPUT@": "Als iemand 'abc' typt, geeft Number() NaN. Controleer dat en vraag opnieuw. Zo werkt je spel pas echt goed.",
    "@MENU@": "Een while (true)-lus toont steeds hetzelfde menu. Met break stop je het programma. Zo werkt bijna elke app.",
    "@API@": "Een API kan traag zijn of offline. Met try/catch voorkom je dat je programma crasht. Geef een duidelijke melding en stop netjes.",
    "@CSV@": "Met een array en een Blob maak je een bestand dat je in Excel of Google Sheets kunt openen.",
    "@WAVE@": "De Web Audio API schrijft de samples naar je audiobuffer.",
    "@IFELSE@": "\"if / else if / else\"",
    "Met de module random laat je JavaScript willekeurig kiezen. Print het getal één keer tijdens het testen, zodat je weet of je code klopt. Daarna haal je die regel weer weg.":
      "Met Math.random() laat je JavaScript willekeurig kiezen. Log het getal één keer met console.log() tijdens het testen. Daarna haal je die regel weer weg.",
    "prompt() geeft altijd tekst terug. Met int() maak je er een heel getal van. Test wat er gebeurt als je letters intypt — daar komen we later op terug.":
      "prompt() geeft altijd tekst terug. Met Number() maak je er een getal van. Test wat er gebeurt als je letters intypt — daar komen we later op terug.",
    "Een while-loop blijft vragen stellen tot de speler wint. De teller pogingen houdt bij hoeveel gokken je nodig had. Met break stop je de loop.":
      "Een while-lus blijft vragen stellen tot de speler wint. De teller pogingen houdt bij hoeveel gokken je nodig had. Met break stop je de lus."
  }
};

for (const [track, replacements] of Object.entries(localized)) {
  const file = path.join(root, track, "data", "ideas-01.js");
  let text = fs.readFileSync(file, "utf8");
  let changed = 0;

  for (const [from, to] of shared) {
    const count = text.split(from).length - 1;
    if (!count) throw new Error(`${track}: niet gevonden: ${from.slice(0, 60)}`);
    text = text.split(from).join(to);
    changed += count;
  }
  for (const [from, to] of Object.entries(replacements)) {
    const count = text.split(from).length - 1;
    if (!count) throw new Error(`${track}: niet gevonden: ${from.slice(0, 60)}`);
    text = text.split(from).join(to);
    changed += count;
  }

  fs.writeFileSync(file, text, "utf8");
  console.log(`${track}: ${changed} uitleg-regels aangepast.`);
}
