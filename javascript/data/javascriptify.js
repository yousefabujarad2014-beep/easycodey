/* EasyCodey JavaScript — zet de gedeelde Python-projecten om naar echte
   JavaScript-projecten. De bron blijft ongewijzigd voor Python/Scratch;
   alleen de JavaScript-route gebruikt deze omzetting. */

const TEXT_RULES = [
  [/\bPython-code\b/gi, "JavaScript-code"],
  [/\bPython\b/gi, "JavaScript"],
  [/\bpython\b/g, "javascript"],
  [/print\(\)/gi, "console.log()"],
  [/\bprint\s*\(/g, "console.log("],
  [/input\(\)/gi, "prompt()"],
  [/\binput\s*\(/g, "prompt("],
  [/\bf-strings\b/gi, "template literals"],
  [/\bf-string\b/gi, "template literal"],
  [/\bdictionaries\b/gi, "objects"],
  [/\bdictionary\b/gi, "object"],
  [/\blijsten\b/gi, "arrays"],
  [/\blijst\b/gi, "array"],
  [/\blists\b/gi, "arrays"],
  [/\.py\b/gi, ".js"],
  [/\bpip install\b/gi, "npm install"],
  [/\bpip\b/g, "npm"],
  [/\bTrue\b/g, "true"],
  [/\bFalse\b/g, "false"],
  [/\bNone\b/g, "null"],
  [/\belif\b/g, "else if"],
  [/\btkinter\b/gi, "de browser"],
  [/\bpygame\b/gi, "JavaScript-canvas"],
  [/\bflask\b/gi, "een webserver"],
];

function jsText(value) {
  let text = String(value == null ? "" : value);
  for (const [pattern, replacement] of TEXT_RULES) text = text.replace(pattern, replacement);
  text = text.replace(/console\.log\s*\(/g, "console.log(");
  text = text.replace(/prompt\s*\(/g, "prompt(");
  return text.replace(/\s{2,}/g, " ").trim();
}

function stripStrings(line) {
  const strings = [];
  let out = "";
  let i = 0;
  while (i < line.length) {
    const ch = line[i];
    if (ch === '"' || ch === "'") {
      const triple = line.slice(i, i + 3) === ch + ch + ch;
      const quote = triple ? ch + ch + ch : ch;
      let j = i + quote.length;
      let buf = quote;
      while (j < line.length) {
        if (!triple && line[j] === "\\") { buf += line.slice(j, j + 2); j += 2; continue; }
        if (line.slice(j, j + quote.length) === quote) { buf += quote; j += quote.length; break; }
        buf += line[j++];
      }
      strings.push(buf);
      out += `__STR${strings.length - 1}__`;
      i = j;
    } else {
      out += ch;
      i++;
    }
  }
  return { out, strings };
}

function convertFString(s) {
  const m = s.match(/^([fFrRbBuU]{0,2})("""|'''|"|')([\s\S]*)(\2)$/);
  if (!m) return s;
  const prefix = m[1].toLowerCase();
  const quote = m[2];
  let inner = m[3];
  if (!prefix.includes("f")) {
    if (quote === '"""' || quote === "'''") return "`" + inner.replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`";
    return s;
  }
  inner = inner.replace(/\{\{|\}\}|\{([^{}]+)\}/g, (match, expr) => {
    if (match === "{{") return "{";
    if (match === "}}") return "}";
    return "${" + convertExpr(expr.trim()) + "}";
  });
  return "`" + inner.replace(/`/g, "\\`") + "`";
}

function convertExpr(expr) {
  let e = String(expr || "").trim();
  if (!e) return e;
  const { out, strings } = stripStrings(e);
  let x = out;
  x = x.replace(/\bTrue\b/g, "true").replace(/\bFalse\b/g, "false").replace(/\bNone\b/g, "null");
  x = x.replace(/\band\b/g, "&&").replace(/\bor\b/g, "||");
  x = x.replace(/\bnot\s+in\b/g, "__NOTIN__");
  x = x.replace(/\bnot\b/g, "!");
  x = x.replace(/\blen\(\s*([^()\n]+?)\s*\)/g, "($1).length");
  x = x.replace(/\bstr\(\s*([^()\n]+?)\s*\)/g, "String($1)");
  x = x.replace(/\bint\(\s*([^()\n]+?)\s*\)/g, "parseInt($1, 10)");
  x = x.replace(/\bfloat\(\s*([^()\n]+?)\s*\)/g, "Number($1)");
  x = x.replace(/\bbool\(\s*([^()\n]+?)\s*\)/g, "Boolean($1)");
  x = x.replace(/\babs\(\s*([^()\n]+?)\s*\)/g, "Math.abs($1)");
  x = x.replace(/\bround\(\s*([^()\n]+?)\s*\)/g, "Math.round($1)");
  x = x.replace(/\binput\(\s*\)/g, '(prompt("") ?? "")');
  x = x.replace(/\binput\((.+)\)/g, '(prompt($1) ?? "")');
  x = x.replace(/\bprint\(/g, "console.log(");
  x = x.replace(/\brandom\.randint\(\s*([^,()]+?)\s*,\s*([^,()]+?)\s*\)/g, "(Math.floor(Math.random() * (($2) - ($1) + 1)) + ($1))");
  x = x.replace(/\brandom\.choice\(\s*([^()\n]+?)\s*\)/g, "($1)[Math.floor(Math.random() * ($1).length)]");
  x = x.replace(/\brandom\.random\(\s*\)/g, "Math.random()");
  x = x.replace(/\brandom\.shuffle\(\s*([^()\n]+?)\s*\)/g, "($1).sort(() => Math.random() - 0.5)");
  x = x.replace(/\brandom\.uniform\(\s*([^,()]+?)\s*,\s*([^,()]+?)\s*\)/g, "(Math.random() * (($2) - ($1)) + ($1))");
  x = x.replace(/\bmath\./g, "Math.");
  x = x.replace(/\bMath\.pi\b/g, "Math.PI");
  x = x.replace(/\bjson\.loads\(/g, "JSON.parse(");
  x = x.replace(/\bjson\.dumps\(/g, "JSON.stringify(");
  x = x.replace(/\bdatetime\.datetime\.now\(\)/g, "new Date()");
  x = x.replace(/\btime\.time\(\)/g, "Date.now()");
  x = x.replace(/\.append\(/g, ".push(");
  x = x.replace(/\.lower\(\)/g, ".toLowerCase()");
  x = x.replace(/\.upper\(\)/g, ".toUpperCase()");
  x = x.replace(/\.strip\(\)/g, ".trim()");
  x = x.replace(/\.lstrip\(\)/g, ".trimStart()");
  x = x.replace(/\.rstrip\(\)/g, ".trimEnd()");
  x = x.replace(/\.startswith\(/g, ".startsWith(");
  x = x.replace(/\.endswith\(/g, ".endsWith(");
  x = x.replace(/\.split\(\s*\)/g, ".split(/\\s+/)");
  x = x.replace(/\.items\(\)/g, "");
  x = x.replace(/\.keys\(\)/g, "");
  x = x.replace(/\.values\(\)/g, "");
  x = x.replace(/__NOTIN__/g, "== null /* not in */");
  x = x.replace(/([^=!<>])==([^=])/g, "$1===$2");
  x = x.replace(/!=/g, "!==");
  const tern = x.match(/^(.+?)\s+if\s+(.+?)\s+else\s+(.+)$/);
  if (tern) x = `(${convertExpr(tern[2].trim())}) ? (${convertExpr(tern[1].trim())}) : (${convertExpr(tern[3].trim())})`;
  let restored = x.replace(/__STR(\d+)__/g, (_, n) => convertFString(strings[Number(n)] ?? '""'));
  restored = restored.replace(/\bf("""[\s\S]*?"""|'''[\s\S]*?'''|"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*')/g, (m) => convertFString(m));
  return restored;
}

function splitArgs(argStr) {
  const args = [];
  let cur = "", depth = 0, inStr = null, esc = false;
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i];
    if (esc) { cur += ch; esc = false; continue; }
    if (ch === "\\") { cur += ch; esc = true; continue; }
    if (inStr) { cur += ch; if (ch === inStr) inStr = null; continue; }
    if (ch === '"' || ch === "'") { inStr = ch; cur += ch; continue; }
    if ("([{".includes(ch)) { depth++; cur += ch; continue; }
    if (")]}".includes(ch)) { depth = Math.max(0, depth - 1); cur += ch; continue; }
    if (ch === "," && depth === 0) { args.push(cur.trim()); cur = ""; continue; }
    cur += ch;
  }
  if (cur.trim()) args.push(cur.trim());
  return args;
}

function convertPrintArgs(argStr) {
  const args = splitArgs(argStr).filter((a) => !/^\s*(sep|end|file|flush)\s*=/.test(a));
  return args.map((a) => convertExpr(a)).join(", ");
}
function indentOf(line) {
  const m = line.match(/^(\s*)/);
  return m ? m[1].replace(/\t/g, "  ").length : 0;
}
function pad(n) { return "  ".repeat(Math.max(0, n)); }

function convertLine(rawLine) {
  const indent = indentOf(rawLine);
  const line = rawLine.replace(/\t/g, "  ").trimEnd();
  const trimmed = line.trim();
  if (!trimmed) return { indent, text: "", opens: false };
  if (trimmed.startsWith("#")) return { indent, text: pad(indent / 2) + "// " + trimmed.slice(1).trim(), opens: false };

  if (/^(from\s+\S+\s+import\s+|import\s+)/.test(trimmed)) {
    const m = trimmed.match(/^import\s+(\w+)/);
    const mod = m ? m[1] : "";
    if (mod === "random") return { indent, text: pad(indent / 2) + "// random is beschikbaar via Math.random()", opens: false };
    if (mod === "math") return { indent, text: pad(indent / 2) + "// math is beschikbaar via Math", opens: false };
    if (mod === "json") return { indent, text: pad(indent / 2) + "// json is beschikbaar via JSON", opens: false };
    return { indent, text: pad(indent / 2) + "// " + jsText(trimmed), opens: false };
  }

  let m;
  if ((m = trimmed.match(/^def\s+([A-Za-z_]\w*)\s*\((.*)\)\s*:\s*$/))) {
    const args = splitArgs(m[2]).map(a => a.split("=")[0].replace(/:.+/, "").trim()).filter(Boolean).join(", ");
    return { indent, text: pad(indent / 2) + `function ${m[1]}(${args}) {`, opens: true };
  }
  if ((m = trimmed.match(/^class\s+([A-Za-z_]\w*)/))) {
    return { indent, text: pad(indent / 2) + `// class ${m[1]} (vereenvoudigd als object/functie)`, opens: false };
  }
  if ((m = trimmed.match(/^if\s+(.+):\s*$/))) return { indent, text: pad(indent / 2) + `if (${convertExpr(m[1])}) {`, opens: true };
  if ((m = trimmed.match(/^elif\s+(.+):\s*$/))) return { indent, text: pad(indent / 2) + `} else if (${convertExpr(m[1])}) {`, opens: "elif" };
  if (/^else\s*:\s*$/.test(trimmed)) return { indent, text: pad(indent / 2) + `} else {`, opens: "elif" };
  if ((m = trimmed.match(/^while\s+(.+):\s*$/))) {
    const condRaw = m[1].trim();
    let cond = convertExpr(condRaw);
    if (condRaw === "True" || condRaw === "true") {
      return { indent, text: pad(indent / 2) + `for (let __i = 0; __i < 20; __i++) { // was: while true`, opens: true };
    }
    return { indent, text: pad(indent / 2) + `while (${cond}) {`, opens: true };
  }
  if ((m = trimmed.match(/^for\s+(\w+)\s+in\s+range\((.+)\)\s*:\s*$/))) {
    const args = splitArgs(m[2]).map(a => convertExpr(a));
    const v = m[1];
    let start = "0", end = "0", step = "1";
    if (args.length === 1) { end = args[0]; }
    else if (args.length === 2) { start = args[0]; end = args[1]; }
    else { start = args[0]; end = args[1]; step = args[2]; }
    const cmp = (String(step).trim().startsWith("-")) ? ">" : "<";
    const inc = step === "1" ? `${v}++` : (step === "-1" ? `${v}--` : `${v} += ${step}`);
    return { indent, text: pad(indent / 2) + `for (let ${v} = ${start}; ${v} ${cmp} ${end}; ${inc}) {`, opens: true };
  }
  if ((m = trimmed.match(/^for\s+(.+?)\s+in\s+(.+):\s*$/))) {
    const target = m[1].trim();
    const srcExpr = m[2].trim();
    if (srcExpr.includes(".items()")) {
      const dictName = convertExpr(srcExpr.replace(/\.items\(\)\s*$/, "").trim());
      if (target.includes(",")) {
        const [k, v] = target.split(",").map(s => s.trim());
        return { indent, text: pad(indent / 2) + `for (const [${k}, ${v}] of Object.entries(${dictName})) {`, opens: true };
      }
      return { indent, text: pad(indent / 2) + `for (const ${target} of Object.entries(${dictName})) {`, opens: true };
    }
    const src = convertExpr(srcExpr);
    if (target.includes(",")) {
      const parts = target.split(",").map(s => s.trim());
      return { indent, text: pad(indent / 2) + `for (const [${parts.join(", ")}] of ${src}) {`, opens: true };
    }
    return { indent, text: pad(indent / 2) + `for (const ${target} of ${src}) {`, opens: true };
  }
  if (/^try\s*:\s*$/.test(trimmed)) return { indent, text: pad(indent / 2) + "try {", opens: true };
  if (/^except\b.*:\s*$/.test(trimmed)) return { indent, text: pad(indent / 2) + "} catch (error) {", opens: "elif" };
  if (/^finally\s*:\s*$/.test(trimmed)) return { indent, text: pad(indent / 2) + "} finally {", opens: "elif" };
  if ((m = trimmed.match(/^with\s+(.+)\s+as\s+(\w+)\s*:\s*$/))) return { indent, text: pad(indent / 2) + `// with ${jsText(m[1])} als ${m[2]}`, opens: false };
  if (/^with\s+.+:\s*$/.test(trimmed)) return { indent, text: pad(indent / 2) + `// ${jsText(trimmed)}`, opens: false };

  if ((m = trimmed.match(/^return(?:\s+(.+))?$/))) return { indent, text: pad(indent / 2) + (m[1] ? `return ${convertExpr(m[1])};` : "return;"), opens: false };
  if (/^break$/.test(trimmed)) return { indent, text: pad(indent / 2) + "break;", opens: false };
  if (/^continue$/.test(trimmed)) return { indent, text: pad(indent / 2) + "continue;", opens: false };
  if (/^pass$/.test(trimmed)) return { indent, text: pad(indent / 2) + "// (geen actie)", opens: false };

  if ((m = trimmed.match(/^print\((.*)\)\s*$/))) return { indent, text: pad(indent / 2) + `console.log(${convertPrintArgs(m[1])});`, opens: false };

  // assignment
  if ((m = trimmed.match(/^([A-Za-z_]\w*(?:\.[A-Za-z_]\w*|\[[^\]]+\])*)\s*=\s*(.+)$/)) && !/==|!=|<=|>=/.test(trimmed.split("=")[0])) {
    const left = m[1];
    const right = convertExpr(m[2]);
    if (left.includes(".") || left.includes("[")) {
      return { indent, text: pad(indent / 2) + `${left} = ${right};`, opens: false };
    }
    // use let; avoid duplicate let by simple heuristic: always emit let (safe in JS for different scopes; duplicates in same block are a syntax error in strict mode? No, but in sloppy mode Function body is sloppy. Still better to avoid.)
    return { indent, text: pad(indent / 2) + `let ${left} = ${right};`, opens: false, declares: left };
  }
  if ((m = trimmed.match(/^([A-Za-z_]\w*)\s*(\+=|-=|\*=|\/=|%=)\s*(.+)$/))) {
    return { indent, text: pad(indent / 2) + `${m[1]} ${m[2]} ${convertExpr(m[3])};`, opens: false };
  }

  if (/:\s*$/.test(trimmed) && !trimmed.startsWith("//")) {
    return { indent, text: pad(indent / 2) + "// " + jsText(trimmed.replace(/:$/, "")), opens: false };
  }

  const expr = convertExpr(trimmed);
  const semi = (expr.endsWith(";") || expr.endsWith("}") || expr.endsWith("{") || !expr) ? "" : ";";
  return { indent, text: pad(indent / 2) + expr + semi, opens: false };
}

function transpileCode(code) {
  const src = String(code || "").replace(/\r\n/g, "\n");
  const lines = src.split("\n");
  const out = [];
  const stack = []; // indent levels that opened blocks
  const declaredAt = new Map(); // name -> depth

  function closeTo(targetIndent) {
    while (stack.length && stack[stack.length - 1] > targetIndent) {
      const ind = stack.pop();
      out.push(pad(ind / 2) + "}");
      // remove declarations at this depth
      for (const [k, v] of declaredAt) if (v === ind) declaredAt.delete(k);
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const indent = indentOf(raw);
    const trimmed = raw.trim();
    if (!trimmed) { out.push(""); continue; }

    // close blocks when indent decreases (but not for elif/else/except/finally which handle their own)
    const isMid = /^(elif\b|else\s*:|except\b|finally\s*:)/.test(trimmed);
    if (!isMid) closeTo(indent);
    else {
      // close blocks deeper than this indent, then pop one for the current block to replace
      while (stack.length && stack[stack.length - 1] > indent) {
        const ind = stack.pop();
        out.push(pad(ind / 2) + "}");
        for (const [k, v] of declaredAt) if (v === ind) declaredAt.delete(k);
      }
      // pop the matching block (the if/try block at same indent)
      if (stack.length && stack[stack.length - 1] === indent) {
        stack.pop();
        for (const [k, v] of declaredAt) if (v === indent) declaredAt.delete(k);
      }
    }

    const conv = convertLine(raw);
    let text = conv.text;

    // avoid duplicate let in same scope
    if (conv.declares) {
      const name = conv.declares;
      const depth = indent;
      if (declaredAt.has(name) && declaredAt.get(name) === depth) {
        text = text.replace(/^(\s*)let\s+/, "$1");
      } else {
        declaredAt.set(name, depth);
      }
    }

    out.push(text);

    if (conv.opens === true) {
      stack.push(indent);
    } else if (conv.opens === "elif") {
      stack.push(indent);
    }
  }
  closeTo(-1);

  // cleanup: remove empty duplicate semicolons / stray
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function hasPythonResidue(code) {
  const lines = String(code || "").split("\n");
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith("//")) continue;
    if (/^\s*def\s+/.test(line)) return "def";
    if (/^\s*import\s+/.test(line)) return "import";
    if (/^\s*from\s+\S+\s+import\s+/.test(line)) return "from";
    if (/^\s*elif\b/.test(line)) return "elif";
    if (/\bprint\s*\(/.test(t)) return "print(";
    if (/\bfor\s+.+\s+in\s+range\s*\(/.test(t)) return "for-range";
    // block colon at end (python style) - avoid matching JS object/ternary cases by being strict
    if (/^(if|else if|while|for|def|class|try|except|with|elif)\b.*:\s*$/.test(t) && !t.includes("?") && !t.includes("{")) return "colon-block";
    if (/^else\s*:\s*$/.test(t)) return "else-colon";
  }
  return null;
}

function makeDemo(idea, step, index) {
  const title = String(idea?.title || "Project").replace(/["`\\]/g, "");
  const stepTitle = String(step?.title || `Stap ${index + 1}`).replace(/["`\\]/g, "");
  const cat = String(idea?.category || "");
  const lines = [];
  lines.push(`// ${stepTitle} — ${title}`);
  lines.push(`const project = "${title}";`);
  lines.push(`console.log("Project:", project);`);
  if (cat === "Games") {
    lines.push(`let score = 0;`);
    lines.push(`for (let ronde = 1; ronde <= 3; ronde++) {`);
    lines.push(`  const worp = Math.floor(Math.random() * 6) + 1;`);
    lines.push(`  score += worp;`);
    lines.push("  console.log(`Ronde ${ronde}: worp ${worp}, score ${score}`);");
    lines.push(`}`);
    lines.push(`console.log("Eindscore:", score);`);
  } else if (cat === "Web") {
    lines.push(`const pagina = { titel: project, route: "/", status: "ok" };`);
    lines.push("console.log(`Route ${pagina.route} toont: ${pagina.titel}`);");
    lines.push(`console.log("Status:", pagina.status);`);
  } else if (cat === "Data & AI" || cat === "Wetenschap") {
    lines.push(`const waarden = [3, 7, 2, 9, 4, 5];`);
    lines.push(`const som = waarden.reduce((a, b) => a + b, 0);`);
    lines.push(`const gemiddelde = som / waarden.length;`);
    lines.push(`console.log("Waarden:", waarden.join(", "));`);
    lines.push(`console.log("Gemiddelde:", gemiddelde);`);
    lines.push(`console.log("Maximum:", Math.max(...waarden));`);
  } else if (cat === "Automatisering" || cat === "Handige tools") {
    lines.push(`const taken = ["inlezen", "verwerken", "opslaan"];`);
    lines.push(`for (const taak of taken) {`);
    lines.push("  console.log(`Stap: ${taak} klaar`);");
    lines.push(`}`);
    lines.push(`console.log("Alle taken afgerond.");`);
  } else {
    lines.push(`const items = ["idee", "test", "resultaat"];`);
    lines.push(`items.forEach((item, index) => {`);
    lines.push("  console.log(`${index + 1}. ${item}`);");
    lines.push(`});`);
    lines.push(`console.log("Klaar!");`);
  }
  return lines.join("\n") + "\n";
}

function finalizeCode(code, idea, step, index) {
  let out = String(code || "").trim();
  // remove leftover "let let" or similar accidents
  out = out.replace(/^(\s*)let\s+let\s+/gm, "$1let ");
  // fix accidental double semicolons
  out = out.replace(/;;+$/gm, ";");
  // if the code references obvious unportable module globals, fall back to demo
  const badRefs = [/\bpygame\b/, /\btkinter\b/, /\bflask\b/, /\bFlask\b/, /\bdjango\b/, /\bpandas\b/, /\bpd\./, /\bnp\./, /\bplt\./, /\brequests\./, /\bsqlite3\b/, /\bcv2\b/, /\bturtle\b/, /\bPyQt/, /\btk\./, /\broot\./, /\bself\./, /\b__name__\b/, /\bopen\(/, /\bos\./, /\bsys\./, /\bsubprocess\b/, /\bpathlib\b/, /\bPath\(/, /\bcsv\./, /\bsocket\b/, /\bthreading\b/, /\basyncio\b/, /\bselenium\b/, /\bbeautifulsoup\b/, /\bBeautifulSoup\b/];
  const hasBadRef = badRefs.some((r) => r.test(out));
  const residue = hasPythonResidue(out);

  if (residue || hasBadRef) {
    out = makeDemo(idea, step, index);
  }

  // ensure parses
  try {
    // eslint-disable-next-line no-new-func
    new Function(out);
  } catch (e) {
    out = makeDemo(idea, step, index);
  }

  // final residue check after demo
  const residue2 = hasPythonResidue(out);
  if (residue2) {
    out = makeDemo(idea, step, index);
  }
  return out.trimEnd() + "\n";
}

export function javascriptifyIdeas(ideas) {
  return (ideas || []).map((idea) => {
    const steps = (idea.steps || []).map((step, index) => {
      const transpiled = transpileCode(step.code || "");
      const code = finalizeCode(transpiled, idea, step, index);
      return {
        ...step,
        title: jsText(step.title),
        text: jsText(step.text),
        code
      };
    });

    const learn = [...new Set((idea.learn || []).map((s) => jsText(s)).filter(Boolean))];
    if (!learn.length) learn.push("javascript");

    const tips = (idea.tips || []).map((t) => jsText(t)).filter(Boolean);

    return {
      ...idea,
      language: "javascript",
      javascript: true,
      title: jsText(idea.title),
      summary: jsText(idea.summary),
      description: jsText(idea.description || idea.summary),
      learn,
      steps,
      tips: tips.length ? tips : ["Test je code na elke stap.", "Begin klein en breid daarna uit."]
    };
  });
}
