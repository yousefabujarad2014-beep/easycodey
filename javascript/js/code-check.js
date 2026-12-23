/* Automatische code-controle voor de JavaScript-editor.
   De controle is bewust voorzichtig: liever een tip die klopt dan een valse
   foutmelding. Echte JavaScript-fouten komen nog steeds uit de runner zelf. */

const PLACEHOLDER = /(todo|fixme|jouw code|your code|hier komt|code hier|vervang dit|replace this|<jouw|<your|placeholder)/i;

function maskCode(code) {
  let plain = "";
  let i = 0;
  let line = 1;
  let inString = null; // ', ", `
  let inLineComment = false;
  let inBlockComment = false;
  let escaped = false;
  let templateDepth = 0;
  let unterminatedLine = 0;
  let unterminatedBlock = 0;
  let unterminatedTemplate = 0;

  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];

    if (inLineComment) {
      if (ch === "\n") {
        inLineComment = false;
        plain += "\n";
        line += 1;
      } else {
        plain += " ";
      }
      i += 1;
      continue;
    }

    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        plain += "  ";
        i += 2;
        inBlockComment = false;
        continue;
      }
      plain += ch === "\n" ? "\n" : " ";
      if (ch === "\n") line += 1;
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
      if (inString === "`") {
        // Template literal: handle simple ${ ... } nesting by counting braces naively.
        if (ch === "$" && next === "{") {
          plain += "  ";
          i += 2;
          // Skip until matching } at same template depth by scanning simply.
          let depth = 1;
          while (i < code.length && depth > 0) {
            const c = code[i];
            const n = code[i + 1];
            if (c === "\n") { plain += "\n"; line += 1; i += 1; continue; }
            if (c === "'" || c === '"') {
              // skip simple nested string
              const quote = c;
              plain += " ";
              i += 1;
              let esc = false;
              while (i < code.length) {
                const sc = code[i];
                if (sc === "\n") { plain += "\n"; line += 1; i += 1; break; }
                if (esc) { esc = false; plain += " "; i += 1; continue; }
                if (sc === "\\") { esc = true; plain += " "; i += 1; continue; }
                if (sc === quote) { plain += " "; i += 1; break; }
                plain += " ";
                i += 1;
              }
              continue;
            }
            if (c === "`") {
              // nested template literal: skip recursively-ish by treating as string
              plain += " ";
              i += 1;
              let esc = false;
              while (i < code.length) {
                const tc = code[i];
                const tn = code[i + 1];
                if (tc === "\n") { plain += "\n"; line += 1; i += 1; continue; }
                if (esc) { esc = false; plain += " "; i += 1; continue; }
                if (tc === "\\") { esc = true; plain += " "; i += 1; continue; }
                if (tc === "`") { plain += " "; i += 1; break; }
                if (tc === "$" && tn === "{") { depth += 1; plain += "  "; i += 2; continue; }
                plain += " ";
                i += 1;
              }
              continue;
            }
            if (c === "/" && n === "/") {
              plain += "  "; i += 2;
              while (i < code.length && code[i] !== "\n") { plain += " "; i += 1; }
              continue;
            }
            if (c === "{") depth += 1;
            if (c === "}") {
              depth -= 1;
              if (depth === 0) { plain += " "; i += 1; break; }
            }
            plain += c;
            i += 1;
          }
          continue;
        }
        if (ch === "`") {
          plain += ch;
          inString = null;
          i += 1;
          continue;
        }
        plain += ch === "\n" ? "\n" : " ";
        if (ch === "\n") line += 1;
        i += 1;
        continue;
      }

      if (ch === inString) {
        plain += ch;
        inString = null;
        i += 1;
        continue;
      }
      if (ch === "\n") {
        if (!unterminatedLine) unterminatedLine = line;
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

    // not in string/comment
    if (ch === "/" && next === "/") {
      inLineComment = true;
      plain += "  ";
      i += 2;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      unterminatedBlock = line;
      plain += "  ";
      i += 2;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      inString = ch;
      escaped = false;
      if (ch === "`") unterminatedTemplate = line;
      plain += ch;
      i += 1;
      continue;
    }

    plain += ch;
    if (ch === "\n") line += 1;
    i += 1;
  }

  if (inString === "`" && !unterminatedTemplate) unterminatedTemplate = line;
  if (inBlockComment) {
    // keep unterminatedBlock as start line
  } else {
    unterminatedBlock = 0;
  }

  return { plain, unterminatedLine, unterminatedBlock, unterminatedTemplate: (inString === "`" ? unterminatedTemplate : 0) };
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
            detail: `Er staat een ${ch} zonder bijpassend openingshaakje. Controleer je haakjes en accolades.`,
            line
          }
        };
      }
    }
  }

  if (stack.length) {
    const last = stack[stack.length - 1];
    const name = last.ch === "{" ? "accolade" : "haakje";
    return {
      ok: false,
      finding: {
        level: "error",
        title: `${name[0].toUpperCase()}${name.slice(1)} niet gesloten`,
        detail: `Dit teken (${last.ch}) wordt niet meer gesloten. Tel je haakjes en accolades per regel.`,
        line: last.line
      }
    };
  }

  return { ok: true };
}

function collectDeclaredNames(plain) {
  const names = new Set();
  const patterns = [
    /\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g,
    /\bfunction\s+([A-Za-z_$][\w$]*)/g,
    /\bclass\s+([A-Za-z_$][\w$]*)/g,
    /\b(?:for|catch)\s*\(\s*(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(plain))) names.add(m[1]);
  }
  // Also treat function parameters as declared (simple heuristic)
  const paramRe = /\bfunction\s*[A-Za-z_$]*\s*\(([^)]*)\)/g;
  let pm;
  while ((pm = paramRe.exec(plain))) {
    pm[1].split(",").map((s) => s.trim().replace(/[={}[\]\s].*$/, "").replace(/^\.\.\./, "")).filter(Boolean).forEach((n) => {
      if (/^[A-Za-z_$][\w$]*$/.test(n)) names.add(n);
    });
  }
  const arrowRe = /\(([^)]*)\)\s*=>/g;
  let am;
  while ((am = arrowRe.exec(plain))) {
    am[1].split(",").map((s) => s.trim().replace(/[={}[\]\s].*$/, "").replace(/^\.\.\./, "")).filter(Boolean).forEach((n) => {
      if (/^[A-Za-z_$][\w$]*$/.test(n)) names.add(n);
    });
  }
  return names;
}

function hasPythonLikeSyntax(plain) {
  const lines = plain.split("\n");
  let score = 0;
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;
    if (/^(def|elif)\b/.test(t)) score += 2;
    if (/^(if|for|while|else)\b[^{}\n]*:\s*$/.test(t)) score += 1;
    if (/^print\s+["'(]/.test(t)) score += 2;
    if (/^\s*from\s+\w+\s+import\b/.test(t)) score += 2;
  }
  return score >= 2;
}

export function checkJavaScriptCode(code) {
  const source = String(code || "");
  const findings = [];
  const seen = new Set();

  const add = (finding) => {
    const key = `${finding.level}|${finding.title}|${finding.line || 0}|${finding.extra || ""}|${finding.detail || ""}`;
    if (seen.has(key)) return;
    seen.add(key);
    findings.push(finding);
  };

  if (!source.trim()) {
    return { ok: true, findings: [], counts: { error: 0, warning: 0, tip: 0 } };
  }

  const { plain, unterminatedLine, unterminatedBlock, unterminatedTemplate } = maskCode(source);
  const lines = plain.split("\n");
  const sourceLines = source.split("\n");

  if (unterminatedBlock) {
    add({
      level: "error",
      title: "Commentaarblok niet gesloten",
      detail: "Een /* ... */ commentaarblok wordt niet afgesloten. Sluit het met */.",
      line: unterminatedBlock
    });
  }
  if (unterminatedTemplate) {
    add({
      level: "error",
      title: "Template-tekenreeks niet gesloten",
      detail: "Een tekst met backticks (`) wordt niet afgesloten. Sluit hem met nog een `.",
      line: unterminatedTemplate
    });
  }
  if (unterminatedLine) {
    add({
      level: "error",
      title: "Aanhalingsteken niet gesloten",
      detail: "Een tekst tussen aanhalingstekens loopt door tot het einde van de regel. Sluit de tekst met hetzelfde teken.",
      line: unterminatedLine
    });
  }

  const brackets = bracketCheck(plain);
  if (!brackets.ok && brackets.finding) add(brackets.finding);

  const declared = collectDeclaredNames(plain);
  const pythonLike = hasPythonLikeSyntax(plain);
  let hasConsoleLog = false;
  let sawWhileTrue = false;

  lines.forEach((line, index) => {
    const number = index + 1;
    const trimmed = line.trim();
    const original = sourceLines[index] || "";
    const originalTrimmed = original.trim();
    if (!trimmed) return;

    if (/\bconsole\.log\s*\(/.test(line)) hasConsoleLog = true;

    // Python-like syntax tips
    if (/^\s*print\s*\(/.test(line)) {
      add({
        level: "tip",
        title: "Gebruik console.log() in JavaScript",
        detail: "In JavaScript gebruik je console.log(...) om iets te tonen. print() is Python.",
        line: number
      });
    }
    if (pythonLike && /^(if|for|while|else|function|def|elif)\b.*:\s*$/.test(trimmed) && !/[{}]/.test(trimmed)) {
      add({
        level: "tip",
        title: "Dit lijkt op Python-syntax",
        detail: "In JavaScript gebruik je geen : aan het einde van een blok, maar accolades { } om codeblokken te maken.",
        line: number
      });
    }

    // Assignment in condition: if (x = 1) / while (x = 1)
    const condMatch = line.match(/\b(if|while|for)\s*\((.*)\)/);
    if (condMatch) {
      const cond = condMatch[2];
      // find single = not part of ==, ===, !=, !==, <=, >=, =>
      if (/(^|[^=!<>])=(?!=)(?!>)/.test(cond)) {
        add({
          level: "warning",
          title: "Mogelijke toewijzing in plaats van vergelijking",
          detail: "In een voorwaarde vergelijk je meestal met === (of ==). Eén = wijst een waarde toe en dat is vaak een fout.",
          line: number
        });
      }
    }

    // == vs === tip (but not !=, !==, ==null? keep simple)
    if (/[^!=]==[^=]/.test(line) || /[^!=]==$/.test(line)) {
      add({
        level: "tip",
        title: "Gebruik liever === dan ==",
        detail: "== vergelijkt met type-conversie. === is strenger en voorkomt verrassingen. Bijvoorbeeld 0 == \"0\" is true, maar 0 === \"0\" is false.",
        line: number
      });
    }

    // while (true)
    if (/\bwhile\s*\(\s*true\s*\)/.test(line)) {
      sawWhileTrue = true;
      add({
        level: "warning",
        title: "Mogelijk oneindige lus",
        detail: "while (true) stopt alleen als je ergens break gebruikt. Zonder break blijft je programma doorgaan.",
        line: number
      });
    }

    // Missing let/const/var for plain assignment at line start
    const assignMatch = trimmed.match(/^([A-Za-z_$][\w$]*)\s*=(?!=)(?!>)/);
    if (assignMatch) {
      const name = assignMatch[1];
      const reserved = new Set(["if", "for", "while", "switch", "catch", "function", "class", "return", "throw", "else", "do", "try", "typeof", "new", "delete", "void", "yield", "await", "case", "break", "continue", "export", "import", "default"]);
      if (!reserved.has(name) && !declared.has(name) && !/^(this|self|window|globalThis|document|console|Math|Array|Object|JSON|Number|String|Boolean|Date)$/.test(name)) {
        add({
          level: "tip",
          title: "Mogelijk ontbreekt let of const",
          detail: `Als ${name} een nieuwe variabele is, zet er let of const voor. Bijvoorbeeld: let ${name} = ...`,
          line: number,
          extra: name
        });
      }
    }

    // Missing semicolon tip (simple heuristic)
    if (
      !/[;{}(),:[\]]\s*$/.test(trimmed)
      && !/^\/\//.test(trimmed)
      && !/^\/\*/.test(trimmed)
      && !/^\*/.test(trimmed)
      && !/^(if|for|while|switch|catch|function|class|else|do|try|finally)\b/.test(trimmed)
      && !/^(export|import)\b/.test(trimmed)
      && !/\b(do|else)\s*$/.test(trimmed)
      && /[A-Za-z0-9_\]"'`)\]]$/.test(trimmed)
      && !trimmed.endsWith("=>")
    ) {
      // Only add as a soft tip and avoid noisy duplicates
      add({
        level: "tip",
        title: "Puntkomma ontbreekt misschien",
        detail: "Deze regel eindigt zonder ;. In JavaScript is dat vaak toegestaan, maar een puntkomma maakt je code duidelijker.",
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

  if (sawWhileTrue && !/\bbreak\b/.test(plain)) {
    // the while(true) warning was already added; make it a bit clearer by not duplicating
  }

  // Real syntax check with new Function
  try {
    // eslint-disable-next-line no-new-func
    new Function(source);
  } catch (err) {
    if (err && (err.name === "SyntaxError" || /SyntaxError/i.test(String(err)))) {
      const text = String(err.stack || err.message || "");
      let match = text.match(/<anonymous>:(\d+):(\d+)/) || text.match(/Function:(\d+):(\d+)/);
      let line = 0;
      if (match) {
        const rawLine = Number(match[1]);
        // new Function() adds a small wrapper offset; subtract the common 2-line header.
        line = Math.max(1, rawLine - 2);
      } else {
        const lineMatch = text.match(/\bline\s+(\d+)/i);
        if (lineMatch) line = Number(lineMatch[1]);
      }
      // Avoid duplicate when we already found an unterminated string/bracket
      const hasStructuralError = findings.some((f) => f.level === "error");
      if (!hasStructuralError) {
        add({
          level: "error",
          title: "Syntaxfout in JavaScript",
          detail: String(err.message || "JavaScript kan deze code niet lezen."),
          line: line || undefined
        });
      }
    }
  }

  if (!hasConsoleLog && !pythonLike) {
    add({
      level: "tip",
      title: "Je programma toont nog niets",
      detail: "Voeg een console.log(...) toe om te zien wat je code doet."
    });
  }

  const counts = { error: 0, warning: 0, tip: 0 };
  for (const finding of findings) counts[finding.level] += 1;

  return {
    ok: counts.error === 0,
    findings,
    counts
  };
}
