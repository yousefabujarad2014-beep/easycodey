/* Zet een JavaScript-foutmelding om in een korte uitleg in eenvoudig Nederlands.
   De originele foutmelding blijft bewaard, zodat je altijd de technische details kunt zien. */

function clean(value) {
  return String(value ?? "").replace(/\r\n/g, "\n");
}

let FN_LINE_OFFSET = 2;
try {
  // eslint-disable-next-line no-new-func
  new Function("throw new Error('__line_probe__');")();
} catch (e) {
  const m = String((e && e.stack) || "").match(/<anonymous>:(\d+):/);
  if (m) FN_LINE_OFFSET = Math.max(0, Number(m[1]) - 1);
}

function getErrorInfo(error) {
  const text = clean(error?.stack || error?.message || error || "");
  const message = clean(error?.message || error || "").trim();
  const name = String(error?.name || "").trim();

  // Prefer an explicit normalized "line N" (added by the runner) because it
  // already accounts for the new Function() line offset.
  let line = 0;
  let column = 0;
  const explicit = message.match(/\bline\s+(\d+)(?::(\d+))?\b/i);
  if (explicit) {
    line = Number(explicit[1]);
    column = Number(explicit[2] || 0);
  } else {
    // Fall back to user-code frame from new Function / eval.
    let match = text.match(/<anonymous>:(\d+):(\d+)/) || text.match(/Function:(\d+):(\d+)/);
    let fromFn = Boolean(match);
    if (!match) {
      match = text.match(/eval:(\d+):(\d+)/);
      fromFn = false;
    }
    if (!match) {
      const lineMatch = text.match(/\bline\s+(\d+)(?::(\d+))?\b/i);
      if (lineMatch) match = [null, lineMatch[1], lineMatch[2] || "0"];
    }
    if (match) {
      const rawLine = Number(match[1]);
      line = fromFn ? Math.max(1, rawLine - FN_LINE_OFFSET) : rawLine;
      column = Number(match[2] || 0);
    }
  }

  let type = name;
  if (!type) {
    const typeMatch = message.match(/^([A-Za-z_][\w]*(?:Error|Exception))\s*:/);
    if (typeMatch) type = typeMatch[1];
  }

  return { text, message, type, line, column };
}

function normalizeName(message) {
  const m = message.match(/['"]([^'"]+)['"]\s+is not defined/) || message.match(/\b([A-Za-z_$][\w$]*)\s+is not defined/);
  return m ? m[1] : "";
}

function quoteName(name) {
  return `‘${name}’`;
}

export function explainJavaScriptError(error, code) {
  const { text, message, type, line, column } = getErrorInfo(error);
  const codeLines = clean(code).split("\n");
  const codeLine = line > 0 ? (codeLines[line - 1] || "") : "";
  const caret = column > 1 ? column - 1 : 0;

  const result = {
    type: type || "Error",
    title: "Er ging iets mis",
    detail: "JavaScript stopte met een fout. Lees de melding en kijk naar de genoemde regel.",
    hint: "JavaScript stopte met een fout. Lees de melding en kijk naar de genoemde regel.",
    tip: "Controleer de regel waar het misgaat en probeer opnieuw.",
    line,
    codeLine,
    caret,
    original: text.trim() || message,
    message
  };

  const set = (title, detail, tip) => {
    result.title = title;
    result.detail = detail;
    result.hint = detail;
    result.tip = tip;
    return result;
  };

  if (/Je script duurde te lang/i.test(message) || /duur\s*te\s*lang/i.test(message)) {
    return set(
      "Je script duurde te lang",
      "Je script duurde te lang (mogelijk een oneindige lus). JavaScript heeft het gestopt zodat de pagina niet vastloopt.",
      "Controleer je lussen: verandert de teller wel elke keer? Gebruik een voorwaarde die ooit false wordt."
    );
  }

  if (type === "SyntaxError" || /SyntaxError/i.test(message) || /Unexpected token/i.test(message) || /Unexpected end of input/i.test(message)) {
    if (/Unexpected end of input/i.test(message)) {
      return set(
        "De code is niet af (SyntaxError)",
        "JavaScript kwam het einde van je code tegen, maar verwachtte nog iets. Meestal ontbreekt er een haakje, accolade of aanhalingsteken.",
        "Tel je haakjes (), accolades {} en aanhalingstekens. Elk geopend teken moet ook weer gesloten worden."
      );
    }
    if (/Unexpected token/i.test(message)) {
      return set(
        "Onverwacht teken (SyntaxError)",
        "JavaScript zag een teken dat hier niet past. Vaak ontbreekt er een komma, haakje of aanhalingsteken, of staat er een typfout.",
        "Kijk naar de genoemde regel en de regel erboven. Controleer haakjes, komma's en aanhalingstekens."
      );
    }
    return set(
      "De code is geen geldige JavaScript (SyntaxError)",
      "JavaScript kan deze regel niet lezen. Er staat een teken of woord op een plek waar JavaScript het niet verwacht.",
      "Controleer haakjes, accolades, komma's en aanhalingstekens. Kijk ook naar de regel boven de genoemde regel."
    );
  }

  if (type === "ReferenceError" || /is not defined/i.test(message)) {
    const name = normalizeName(message);
    return set(
      `Naam niet gevonden (ReferenceError)${name ? `: ${quoteName(name)}` : ""}`,
      name
        ? `JavaScript kent de naam ${quoteName(name)} nog niet. Meestal staat er een typfout, of je gebruikt de variabele voordat je hem met let/const hebt gemaakt.`
        : "JavaScript kent een naam in je code nog niet. Meestal staat er een typfout, of je gebruikt de variabele te vroeg.",
      "Controleer de spelling en maak de variabele eerst aan met let of const voordat je hem gebruikt."
    );
  }

  if (type === "TypeError" || /is not a function/i.test(message) || /Cannot read properties/i.test(message) || /Cannot read property/i.test(message) || /Cannot set properties/i.test(message)) {
    if (/is not a function/i.test(message)) {
      const nameMatch = message.match(/([A-Za-z_$][\w$.]*)\s+is not a function/);
      const fnName = nameMatch ? nameMatch[1] : "";
      return set(
        "Dit is geen functie (TypeError)",
        fnName
          ? `${quoteName(fnName)} is geen functie, maar je probeert hem wel aan te roepen met haakjes ().`
          : "Je probeert iets aan te roepen als functie, maar het is geen functie.",
        "Controleer de naam en de spelling. Kijk ook of je niet per ongeluk een variabele dezelfde naam hebt gegeven als de functie."
      );
    }
    if (/Cannot read properties|Cannot read property/i.test(message)) {
      const propMatch = message.match(/reading '([^']+)'/) || message.match(/reading "([^"]+)"/) || message.match(/property '([^']+)'/);
      const prop = propMatch ? propMatch[1] : "";
      return set(
        "Kan eigenschap niet lezen (TypeError)",
        prop
          ? `Je probeert ${quoteName(prop)} te lezen van iets dat undefined of null is. Het object bestaat dus niet zoals je verwacht.`
          : "Je probeert iets te lezen van undefined of null. Dat betekent dat een waarde ontbreekt.",
        "Controleer of de variabele echt een waarde heeft. Kijk ook of de naam of index klopt."
      );
    }
    if (/Cannot set properties/i.test(message)) {
      return set(
        "Kan eigenschap niet instellen (TypeError)",
        "Je probeert iets aan te passen op een waarde die undefined of null is.",
        "Controleer of het object bestaat voordat je er iets in opslaat."
      );
    }
    return set(
      "De soorten waarden kloppen niet (TypeError)",
      message || "Je gebruikt een waarde op een manier die bij dat soort waarde niet past.",
      "Controleer wat er in je variabele zit. Gebruik console.log om de waarde te bekijken."
    );
  }

  if (type === "RangeError" || /Maximum call stack/i.test(message) || /Invalid array length/i.test(message)) {
    if (/Maximum call stack/i.test(message)) {
      return set(
        "Te veel functie-aanroepen (RangeError)",
        "Een functie blijft zichzelf aanroepen en stopt nooit. Daardoor raakt de stapel vol (maximum call stack).",
        "Zorg dat een functie die zichzelf aanroept een duidelijke stopvoorwaarde heeft."
      );
    }
    return set(
      "Waarde buiten bereik (RangeError)",
      message || "Een waarde ligt buiten het toegestane bereik.",
      "Controleer de getallen die je gebruikt, bijvoorbeeld bij een array-lengte of herhaling."
    );
  }

  if (/Error/i.test(type)) {
    return set(
      `Er ging iets mis (${type})`,
      message || "JavaScript stopte met een fout.",
      "Lees de technische foutmelding en kijk naar de genoemde regel. Pas de code aan en probeer opnieuw."
    );
  }

  return result;
}

function caretLine(codeLine, caret) {
  if (!codeLine || !caret) return "";
  return `${" ".repeat(caret)}^`;
}

export function formatJavaScriptError(error, code) {
  const info = explainJavaScriptError(error, code);
  const parts = [`❌ ${info.title}`];

  if (info.line > 0) {
    parts.push("");
    parts.push(`Regel ${info.line}:`);
    if (String(info.codeLine || "").trim()) {
      parts.push(`    ${String(info.codeLine).replace(/\t/g, "    ")}`);
      const caret = caretLine(String(info.codeLine), info.caret);
      if (caret) parts.push(`    ${caret}`);
    }
  }

  parts.push("");
  parts.push("Wat er misgaat:");
  parts.push(info.detail || info.hint);
  parts.push("");
  parts.push("Wat je kunt doen:");
  parts.push(info.tip);

  const original = String(info.original || "").trim();
  if (original) {
    parts.push("");
    parts.push("Technische foutmelding (voor gevorderden):");
    parts.push(original);
  }

  return parts.join("\n");
}
