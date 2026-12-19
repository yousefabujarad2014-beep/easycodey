/* Uitleg van code in gewone taal.
   De AI-coach kan dit beter, maar de editor moet ook zonder internet blijven
   werken. Daarom staat hier een kleine, herkenbare uitleg per regel. */

const MAX_LINES = 80;

function clean(line) {
  return String(line || "").replace(/\t/g, "    ");
}

function indentOf(line) {
  return clean(line).match(/^ */)[0].length;
}

function nameFromFunction(line) {
  const match = clean(line).match(/^def\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/);
  return match ? { name: match[1], args: match[2].trim() } : null;
}

/* Eén korte zin per regel. Onbekende regels krijgen een neutrale uitleg,
   zodat er nooit een leeg gat in het overzicht valt. */
export function explainLine(raw) {
  const line = clean(raw);
  const text = line.trim();
  if (!text) return "Lege regel: even ademruimte tussen stukken code.";
  if (text.startsWith("#")) return `Commentaar: ${text.replace(/^#+\s*/, "")}. JavaScript slaat dit over.`;

  const fn = nameFromFunction(text);
  if (fn) {
    return fn.args
      ? `Je maakt een functie ${fn.name} met de invoer ${fn.args}.`
      : `Je maakt een functie ${fn.name} zonder invoer.`;
  }

  if (/^class\s+([A-Za-z_][\w]*)/.test(text)) {
    const name = text.match(/^class\s+([A-Za-z_][\w]*)/)[1];
    return `Je maakt een klasse ${name}: een bouwtekening voor objecten.`;
  }

  if (/^for\s+(.+?)\s+in\s+(.+?):/.test(text)) {
    const match = text.match(/^for\s+(.+?)\s+in\s+(.+?):/);
    return `Herhaal iets voor elk stukje ${match[1]} in ${match[2]}.`;
  }

  if (/^while\s+(.+?):/.test(text)) {
    const match = text.match(/^while\s+(.+?):/);
    return `Blijf herhalen zolang ${match[1]} waar is.`;
  }

  if (/^if\s+(.+?):/.test(text)) {
    const match = text.match(/^if\s+(.+?):/);
    return `Als ${match[1]} waar is, doe je de regels hieronder.`;
  }
  if (/^elif\s+(.+?):/.test(text)) {
    const match = text.match(/^elif\s+(.+?):/);
    return `Anders, als ${match[1]} waar is, doe je dit.`;
  }
  if (/^else\s*:/.test(text)) return "In alle andere gevallen doe je dit.";

  if (/^return\b/.test(text)) {
    const value = text.replace(/^return\s*/, "");
    return value ? `Geef ${value} terug aan de code die de functie gebruikte.` : "Stop met de functie en geef niets terug.";
  }

  if (/^import\s+/.test(text)) return `Haal een extra bibliotheek binnen: ${text.replace(/^import\s+/, "")}.`;
  if (/^from\s+/.test(text)) return `Haal iets uit een bibliotheek: ${text}.`;

  if (/^print\s*\(/.test(text)) return `Laat iets zien op het scherm: ${text.replace(/^print\s*\(/, "").replace(/\)\s*$/, "")}.`;
  if (/^input\s*\(/.test(text)) return "Vraag de gebruiker om iets te typen.";
  if (/=\s*input\s*\(/.test(text)) return `Bewaar wat de gebruiker typt in ${text.split("=")[0].trim()}.`;

  if (/\.append\s*\(/.test(text)) return `Voeg iets toe aan de lijst ${text.split(".")[0].trim()}.`;

  if (/^[A-Za-z_][\w]*\s*=\s*/.test(text)) {
    const name = text.split("=")[0].trim();
    const value = text.slice(text.indexOf("=") + 1).trim();
    if (/^\[/.test(value)) return `Maak een lijst met de naam ${name}.`;
    if (/^\{/.test(value)) return `Maak een dictionary met de naam ${name}.`;
    if (/^f?["']/.test(value)) return `Bewaar een tekst in ${name}.`;
    if (/^\d/.test(value)) return `Bewaar het getal ${value} in ${name}.`;
    return `Bewaar ${value} in de variabele ${name}.`;
  }

  if (/^(break|continue|pass)\b/.test(text)) {
    if (text.startsWith("break")) return "Stop met de lus.";
    if (text.startsWith("continue")) return "Sla de rest van deze ronde over en ga verder met de volgende.";
    return "Doe even niets; deze regel houdt de code geldig.";
  }

  if (/^[A-Za-z_][\w.]*\s*\(/.test(text)) {
    const name = text.split("(")[0].trim();
    return `Voer de functie ${name} uit.`;
  }

  return `Deze regel hoort bij het stuk hierboven${indentOf(line) ? " en staat dieper ingesprongen" : ""}.`;
}

export function explainLocally(code) {
  const all = String(code || "").split(/\r?\n/);
  const used = all.slice(0, MAX_LINES);
  return {
    truncated: all.length > MAX_LINES,
    lines: used.map((line, index) => ({
      number: index + 1,
      code: line,
      text: explainLine(line)
    }))
  };
}

/* Prompt voor de online coach. De coach krijgt alleen de code die de leerling
   selecteerde, niet zijn voortgang of account. */
export function buildExplainPrompt(code, language = "nl") {
  const snippet = String(code || "").slice(0, 6000);
  const languageLine =
    language === "en"
      ? "Answer in English."
      : language === "fr"
        ? "Réponds en français."
        : "Antwoord in het Nederlands.";
  return `Leg deze JavaScript-code regel voor regel uit aan een beginner. ${languageLine}
Gebruik korte, eenvoudige zinnen. Noem bij elke regel het regelnummer en wat die regel doet.
Leg ook uit wat het programma samen doet. Verzin niets: staat iets niet in de code, zeg dat dan.
Geef geen volledige oplossing voor een oefening, alleen uitleg.

Code:
\`\`\`javascript
${snippet}
\`\`\``;
}
