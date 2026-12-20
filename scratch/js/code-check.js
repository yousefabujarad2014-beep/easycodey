/* Automatische code-controle voor de editor en de Python-ruimte.
   De controle is bewust voorzichtig: liever een tip die klopt dan een valse
   foutmelding. Echte Python-fouten komen nog steeds uit Pyodide zelf. */

const OPTIONAL_PACKAGES = [
  "pygame",
  "tkinter",
  "matplotlib",
  "PIL",
  "flask",
  "requests",
  "pandas",
  "numpy",
  "scipy",
  "django",
  "selenium",
  "beautifulsoup4",
  "bs4"
];

const PLACEHOLDER = /(todo|fixme|jouw code|your code|hier komt|code hier|vervang dit|replace this|<jouw|<your|placeholder)/i;

/* Vervangt comments en tekst tussen aanhalingstekens door spaties. Zo vinden
   we haakjes en dubbele punten zonder dat een `#` of `:` in een string stoort. */
function maskCode(code) {
  let plain = "";
  let i = 0;
  let line = 1;
  let inString = null;
  let triple = false;
  let escaped = false;
  let inComment = false;
  let unterminatedLine = 0;
  let stringStartLine = 1;

  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];
    const after = code[i + 2];

    if (inComment) {
      if (ch === "\n") {
        inComment = false;
        plain += "\n";
        line += 1;
      } else {
        plain += " ";
      }
      i += 1;
      continue;
    }

    if (inString) {
      if (escaped) {
        escaped = false;
        plain += ch === "\n" ? "\n" : " ";
        if (ch === "\n") line += 1;
        i += 1;
        continue;
      }
      if (ch === "\\") {
        escaped = true;
        plain += " ";
        i += 1;
        continue;
      }
      if (triple) {
        if (ch === inString && next === inString && after === inString) {
          plain += "   ";
          i += 3;
          inString = null;
          triple = false;
          continue;
        }
        plain += ch === "\n" ? "\n" : " ";
        if (ch === "\n") line += 1;
        i += 1;
        continue;
      }
      if (ch === inString) {
        plain += ch;
        i += 1;
        inString = null;
        continue;
      }
      if (ch === "\n") {
        if (!unterminatedLine) unterminatedLine = stringStartLine;
        plain += "\n";
        line += 1;
        inString = null;
        i += 1;
        continue;
      }
      plain += " ";
      i += 1;
      continue;
    }

    if (ch === "#") {
      inComment = true;
      plain += " ";
      i += 1;
      continue;
    }

    if (ch === "'" || ch === '"') {
      if (next === ch && after === ch) {
        inString = ch;
        triple = true;
        stringStartLine = line;
        plain += "   ";
        i += 3;
        continue;
      }
      inString = ch;
      triple = false;
      stringStartLine = line;
      plain += ch;
      i += 1;
      continue;
    }

    plain += ch;
    if (ch === "\n") line += 1;
    i += 1;
  }

  if (inString && !triple && !unterminatedLine) unterminatedLine = stringStartLine;

  return {
    plain,
    unterminatedLine,
    unterminatedTriple: inString && triple ? stringStartLine : 0
  };
}

function collectImports(plain) {
  const modules = new Set();
  for (const line of plain.split("\n")) {
    const direct = line.match(/^\s*import\s+(.+)$/);
    if (direct) {
      for (const part of direct[1].split(",")) {
        const name = part.trim().split(/\s+as\s+/i)[0].trim();
        if (name) modules.add(name.split(".")[0]);
      }
    }
    const from = line.match(/^\s*from\s+([\w.]+)\s+import\b/);
    if (from) modules.add(from[1].split(".")[0]);
  }
  return [...modules].filter(Boolean);
}

function bracketCheck(plain) {
  const open = { "(": ")", "[": "]", "{": "}" };
  const close = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  let line = 1;

  for (const ch of plain) {
    if (ch === "\n") {
      line += 1;
      continue;
    }
    if (open[ch]) {
      stack.push({ ch, line });
      continue;
    }
    if (close[ch]) {
      const last = stack.pop();
      if (!last || last.ch !== close[ch]) {
        return {
          ok: false,
          finding: {
            level: "error",
            title: "Haakje sluit niet",
            detail: `Er staat een ${ch} zonder bijpassend openingshaakje. Controleer je haakjes.`,
            line
          }
        };
      }
    }
  }

  if (stack.length) {
    const last = stack[stack.length - 1];
    return {
      ok: false,
      finding: {
        level: "error",
        title: "Haakje niet gesloten",
        detail: `Dit haakje (${last.ch}) wordt niet meer gesloten. Tel je haakjes per regel.`,
        line: last.line
      }
    };
  }

  return { ok: true };
}

export function checkPythonCode(code) {
  const source = String(code || "");
  const findings = [];
  const seen = new Set();

  const add = (finding) => {
    const key = `${finding.level}|${finding.title}|${finding.line || 0}|${finding.extra || ""}`;
    if (seen.has(key)) return;
    seen.add(key);
    findings.push(finding);
  };

  if (!source.trim()) {
    return { ok: true, findings: [], counts: { error: 0, warning: 0, tip: 0 }, imports: [] };
  }

  const { plain, unterminatedLine, unterminatedTriple } = maskCode(source);
  const lines = plain.split("\n");
  const sourceLines = source.split("\n");

  if (unterminatedLine && !unterminatedTriple) {
    add({
      level: "error",
      title: "Aanhalingsteken niet gesloten",
      detail: "Een tekst tussen aanhalingstekens loopt door tot het einde van de regel. Sluit het met hetzelfde teken.",
      line: unterminatedLine
    });
  }
  if (unterminatedTriple) {
    add({
      level: "error",
      title: "Driedubbele aanhalingstekens niet gesloten",
      detail: "Een tekst met drie aanhalingstekens wordt niet afgesloten. Sluit hem met drie dezelfde tekens.",
      line: unterminatedTriple
    });
  }

  const brackets = bracketCheck(plain);
  if (!brackets.ok && brackets.finding) add(brackets.finding);

  const header = /^\s*(?:async\s+)?(def|class|if|elif|else|for|while|try|except|finally|with)\b/;
  let mixedIndent = false;
  let sawLoopTrue = false;
  let sawBreak = false;
  let hasPrint = false;

  lines.forEach((line, index) => {
    const number = index + 1;
    const trimmed = line.trim();
    if (!trimmed) return;

    const original = sourceLines[index] || "";
    const indent = original.match(/^[\t ]*/)?.[0] || "";
    if ((indent.includes("\t") && indent.includes(" ")) || /^\t+ +/.test(indent) || /^ +\t+/.test(indent)) {
      mixedIndent = true;
    }

    if (header.test(line) && !line.includes(":")) {
      const keyword = line.trim().match(/^(?:async\s+)?(\w+)/)?.[1] || "";
      add({
        level: "error",
        title: "Dubbele punt ontbreekt",
        detail: `Na ${keyword} hoort een dubbele punt aan het einde van de regel.`,
        line: number
      });
    }

    if (/^\s*(?:async\s+)?def\s+[A-Za-z_]\w*\s*$/.test(line)) {
      add({
        level: "error",
        title: "Haakjes ontbreken bij def",
        detail: "Een functie begint met def naam( ... ): met ronde haakjes en een dubbele punt.",
        line: number
      });
    }

    if (/^\s*print\s+[^(\s]/.test(line)) {
      add({
        level: "error",
        title: "Oude print-syntax",
        detail: "Gebruik print(\"...\") met haakjes. Zonder haakjes is het Python 2 en dat werkt niet.",
        line: number
      });
    }

    if (/^\s*(if|elif|while)\b/.test(line)) {
      const condition = line.replace(/^\s*(if|elif|while)\b/, "").split("#")[0];
      if (/(^|[^=!<>:])=(?!=)/.test(condition)) {
        add({
          level: "warning",
          title: "Vergelijking met één =-teken",
          detail: "In een voorwaarde vergelijk je met ==. Eén = ken je een waarde toe.",
          line: number
        });
      }
      if (/\bis\s+(\d|["'])/.test(condition)) {
        add({
          level: "warning",
          title: "Gebruik == in plaats van is",
          detail: "Met is vergelijk je of twee dingen hetzelfde object zijn. Voor getallen en tekst gebruik je ==.",
          line: number
        });
      }
    }

    if (/^\s*except\s*:\s*$/.test(line)) {
      add({
        level: "tip",
        title: "Leeg except-blok",
        detail: "Noem de fout die je verwacht, bijvoorbeeld except ValueError:. Dan vang je niet per ongeluk alles op.",
        line: number
      });
    }

    if (/^\s*while\s+True\s*:/.test(line)) sawLoopTrue = true;
    if (/\bbreak\b/.test(line)) sawBreak = true;
    if (/\bprint\s*\(/.test(line) || /^\s*print\s+/.test(line)) hasPrint = true;

    if (/(\.\.\.|\bpass\b)\s*(#.*)?$/.test(trimmed) && /^\s*(\.\.\.|pass)\s*(#.*)?$/.test(line)) {
      add({
        level: "warning",
        title: "Placeholder in je code",
        detail: "pass of ... doet niets. Vervang het door de echte code voor deze stap.",
        line: number
      });
    }

    if (PLACEHOLDER.test(original)) {
      add({
        level: "warning",
        title: "Er staat nog een placeholder",
        detail: "Woorden zoals TODO of 'jouw code' betekenen dat je hier nog iets moet invullen.",
        line: number
      });
    }
  });

  if (mixedIndent) {
    add({
      level: "warning",
      title: "Tabs en spaties door elkaar",
      detail: "Gebruik overal vier spaties voor inspringen. Python vindt gemengde tabs en spaties verwarrend."
    });
  }

  if (sawLoopTrue && !sawBreak) {
    add({
      level: "warning",
      title: "Mogelijk oneindige loop",
      detail: "while True: stopt alleen met een break. Zonder break blijft je programma doorgaan."
    });
  }

  const imports = collectImports(plain);
  const unavailable = imports.filter((name) => OPTIONAL_PACKAGES.includes(name));
  for (const name of unavailable) {
    add({
      level: "warning",
      title: "Bibliotheek werkt misschien niet in de browser",
      detail: "Deze bibliotheek is niet standaard beschikbaar in de browser. Probeer het voorbeeld eerst zonder, of gebruik de offline coach.",
      extra: name
    });
  }

  if (!hasPrint) {
    add({
      level: "tip",
      title: "Je programma toont nog niets",
      detail: "Voeg een print(...) toe om te zien wat je code doet."
    });
  }

  const defined = new Map();
  lines.forEach((line, index) => {
    const match = line.match(/^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(/);
    if (match && !match[1].startsWith("__")) defined.set(match[1], index + 1);
  });
  for (const [name, number] of defined) {
    const uses = plain.match(new RegExp(`\\b${name}\\s*\\(`, "g")) || [];
    if (uses.length <= 1) {
      add({
        level: "tip",
        title: "Functie wordt niet gebruikt",
        detail: "Deze functie wordt gedefinieerd maar nergens aangeroepen. Roep hem aan om hem te testen.",
        extra: name,
        line: number
      });
    }
  }

  const counts = { error: 0, warning: 0, tip: 0 };
  for (const finding of findings) counts[finding.level] += 1;

  return {
    ok: counts.error === 0,
    findings,
    counts,
    imports
  };
}
