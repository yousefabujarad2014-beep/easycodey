/* EasyCodey Scratch — zet de gedeelde projecten om naar echte Scratchprojecten.
   De bronprojecten blijven ongewijzigd voor Python en JavaScript; alleen deze
   track gebruikt blokrecepten, Scratch-uitleg en beginblokken. */

import { newBlock } from "../js/block-defs.js";

let blockCounter = 0;

function mk(type, values = {}, children = []) {
  const block = newBlock(type);
  if (!block) return null;
  block.id = `b_scratch_${blockCounter++}`;
  Object.assign(block.v, values);
  if (children.length) block.c = children.filter(Boolean);
  return block;
}

const TEXT_RULES = [
  [/\bPython-code\b/gi, "Scratch-blokken"],
  [/\bPython\b/gi, "Scratch"],
  [/\bpython\b/g, "scratch"],
  [/\bprint\(\)/gi, "zeg"],
  [/\binput\(\)/gi, "vraag"],
  [/\bimport random\b/gi, "willekeurig getal"],
  [/\bfuncties\b/gi, "blokken"],
  [/\bfunctie\b/gi, "blok"],
  [/\bdef\s+/g, "blok "],
  [/\bfor-lus\b/gi, "herhaal-blok"],
  [/\bwhile-lus\b/gi, "herhaal-tot-blok"],
  [/\.py\b/gi, ".sb3"],
  [/\bcode\b/gi, "blokken"]
];

function scratchifyText(value) {
  let text = String(value == null ? "" : value);
  for (const [pattern, replacement] of TEXT_RULES) text = text.replace(pattern, replacement);
  return text.replace(/\s{2,}/g, " ").trim();
}

const SCRATCH_TIPS = {
  Games: [
    "Test je spel eerst met een korte ronde.",
    "Laat je script stoppen als het spel afgelopen is."
  ],
  Web: [
    "Gebruik zeg-blokken om te tonen wat er gebeurt.",
    "Bouw eerst één onderdeel en voeg daarna de rest toe."
  ],
  GUI: [
    "Houd je podium overzichtelijk tijdens het testen.",
    "Laat een blok zien wanneer er iets verandert."
  ],
  "Data & AI": [
    "Teken eerst één voorbeeld uit met blokken.",
    "Controleer het resultaat met een handmatig voorbeeld."
  ],
  "Handige tools": [
    "Maak een kopie van je script voordat je het aanpast.",
    "Test met kleine getallen zodat je fouten snel ziet."
  ],
  Automatisering: [
    "Laat elk blok een korte boodschap zeggen tijdens het testen.",
    "Begin met één herhaal-blok en breid daarna uit."
  ],
  Security: [
    "Gebruik dit alleen op systemen waarvoor je toestemming hebt.",
    "Deel nooit een wachtwoord via een zeg-blok."
  ],
  Wetenschap: [
    "Noteer eerst wat je verwacht te zien.",
    "Vergelijk je uitkomst met een handmatige berekening."
  ],
  "Kunst & Creatief": [
    "Bewaar een tussenversie van je script om te experimenteren.",
    "Begin klein en vergroot je uiterlijk daarna."
  ],
  Onderwijs: [
    "Maak je uitleg kort en test hem met iemand anders.",
    "Voeg na een fout meteen een herkansing toe."
  ]
};

function cleanExpr(value) {
  return String(value == null ? "" : value)
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .replace(/\bPython-code\b/gi, "Scratch-blokken")
    .replace(/\bPython\b/gi, "Scratch")
    .replace(/\bpython\b/g, "scratch")
    .replace(/random\.randint\(\s*([^,]+),\s*([^)]+)\s*\)/gi, "willekeurig van ($1) tot ($2)")
    .replace(/random\.random\(\)/gi, "willekeurig van (0) tot (1)")
    .replace(/len\(\s*([^)]+)\s*\)/gi, "lengte van [$1]")
    .replace(/str\(/gi, "tekst van (")
    .replace(/int\(/gi, "getal van (")
    .replace(/input\(/gi, "vraag (")
    .replace(/print\(/gi, "zeg (")
    .trim()
    .slice(0, 72);
}

function opensBlock(line) {
  return /^(if|elif|else|for|while|def|class)\b/i.test(line.trim()) || /:\s*$/.test(line.trim());
}

function recipeLine(line, indent) {
  const raw = line.trim();
  const pad = "  ".repeat(indent);
  if (!raw) return null;
  if (raw.startsWith("#")) return `${pad}// ${raw.slice(1).trim()}`;

  let m;
  if ((m = raw.match(/^if\s+(.+):$/i))) return `${pad}als ${cleanExpr(m[1])} dan {`;
  if ((m = raw.match(/^elif\s+(.+):$/i))) return `${pad}anders als ${cleanExpr(m[1])} dan {`;
  if (/^else\s*:/i.test(raw)) return `${pad}anders {`;
  if ((m = raw.match(/^for\s+\w+\s+in\s+range\(\s*([^)]+)\s*\):$/i))) return `${pad}herhaal (${cleanExpr(m[1])}) {`;
  if ((m = raw.match(/^for\s+(\w+)\s+in\s+(.+):$/i))) return `${pad}voor elk [${m[1]}] in [${cleanExpr(m[2])}] {`;
  if ((m = raw.match(/^while\s+(.+):$/i))) return `${pad}herhaal tot ${cleanExpr(m[1])} {`;
  if ((m = raw.match(/^def\s+(\w+)\s*\(/))) return `${pad}wanneer ik [${m[1]}] ontvang {`;
  if (/^import\s+random\b/i.test(raw)) return `${pad}willekeurig van (1) tot (10)`;
  if (/^(import|from)\s+/i.test(raw)) return null;
  if ((m = raw.match(/^return\s+(.+)$/i))) return `${pad}zend [${cleanExpr(m[1])}]`;
  if (/^break\b/i.test(raw)) return `${pad}stop dit script`;
  if (/^continue\b/i.test(raw)) return null;
  if ((m = raw.match(/^print\s*\((.*)\)\s*$/i))) return `${pad}zeg [${cleanExpr(m[1])}]`;
  if ((m = raw.match(/^(\w+)\s*=\s*input\s*\((.*)\)\s*$/i))) return `${pad}zet [${m[1]}] op (vraag [${cleanExpr(m[2])}])`;
  if ((m = raw.match(/^(\w+)\.append\(\s*(.+)\s*\)$/))) return `${pad}voeg [${cleanExpr(m[2])}] toe aan [${m[1]}]`;
  if ((m = raw.match(/^(\w+)\s*\+=?\s*(.+)$/))) return `${pad}verander [${m[1]}] met (${cleanExpr(m[2])})`;
  if ((m = raw.match(/^(\w+)\s*=\s*(.+)$/))) return `${pad}zet [${m[1]}] op (${cleanExpr(m[2])})`;
  return `${pad}// ${raw.slice(0, 72)}`;
}

function fallbackRecipe(idea, index) {
  const title = String(idea.title || "Mijn project").slice(0, 42);
  if (index === 0) return [`wanneer 🟢 wordt aangeklikt`, `zeg [${title}]`];
  return [
    `zet [score] op (0)`,
    `herhaal (10) {`,
    `  beweeg (10) stappen`,
    `  verander [score] met (1)`,
    `}`,
    `zeg [score]`
  ];
}

function codeToRecipe(code, idea, index) {
  const source = String(code || "").split(/\r?\n/).filter((line) => line.trim());
  const out = [];
  let depth = 0;
  let recognized = 0;

  for (const line of source.slice(0, 18)) {
    const indent = Math.floor((line.match(/^ */)?.[0].length || 0) / 4);
    while (depth > indent) {
      out.push(`${"  ".repeat(depth - 1)}}`);
      depth -= 1;
    }
    const text = recipeLine(line, indent);
    if (text) {
      out.push(text);
      if (!text.includes("//")) recognized += 1;
    }
    if (opensBlock(line)) depth = indent + 1;
  }
  while (depth > 0) {
    out.push(`${"  ".repeat(depth - 1)}}`);
    depth -= 1;
  }

  if (recognized < 2) return fallbackRecipe(idea, index);
  if (index === 0 && !out[0]?.startsWith("wanneer")) out.unshift("wanneer 🟢 wordt aangeklikt");
  return out.slice(0, 16);
}

function starterBlocks(idea) {
  const title = String(idea.title || "Mijn project").slice(0, 42);
  const tokens = [idea.title, idea.summary, ...(idea.steps || []).map((step) => step.code)]
    .join(" ")
    .toLowerCase();
  const has = (...words) => words.some((word) => tokens.includes(word));
  const body = [mk("say", { MSG: title })];

  if (has("random", "raad", "gok", "willekeurig", "score")) {
    body.push(mk("setvar", { VAR: "score", VAL: "0" }));
  }
  if (has("beweeg", "move", "spel", "game", "sprite", "race")) {
    body.push(mk("move", { STEPS: "10" }), mk("turnright", { DEGREES: "15" }));
  }
  if (has("input", "vraag", "antwoord", "dictee", "quiz")) {
    body.push(mk("say", { MSG: "Wat denk je?" }));
  }
  if (has("for ", "while", "herhaal", "ronde", "elke", "repeat", "beurt")) {
    body.push(mk("repeat", { TIMES: "5" }, [mk("changevar", { VAR: "score", VAL: "1" })]));
  }
  if (has("if ", "als ", "controle", "voorwaarde", "vergelijk")) {
    body.push(mk("if", { COND: "score > 0" }, [mk("say", { MSG: "Goed bezig!" })]));
  }
  if (has("teken", "draw", "kleur", "uiterlijk", "costume", "vorm")) {
    body.push(mk("nextcostume"), mk("changesize", { N: "10" }));
  }
  if (has("muis", "mouse", "klik")) {
    body.push(mk("wait", { SEC: "1" }));
  }
  if (body.length < 3) body.push(mk("changevar", { VAR: "score", VAL: "1" }));
  if (body.length < 4) body.push(mk("showvar", { VAR: "score" }));

  return [mk("whenflag"), ...body.slice(0, 8)].filter(Boolean);
}

export function scratchifyIdeas(ideas) {
  return (ideas || []).map((idea) => {
    const steps = (idea.steps || []).map((step, index) => ({
      ...step,
      title: scratchifyText(step.title),
      text: scratchifyText(step.text),
      code: codeToRecipe(step.code, idea, index).join("\n")
    }));

    const learn = [...new Set((idea.learn || []).map((skill) => scratchifyText(skill)).filter(Boolean))];
    if (!learn.length) learn.push("scratch");

    return {
      ...idea,
      language: "scratch",
      scratch: true,
      title: scratchifyText(idea.title),
      summary: scratchifyText(idea.summary),
      description: scratchifyText(idea.description || idea.summary),
      learn,
      steps,
      tips: SCRATCH_TIPS[idea.category] || SCRATCH_TIPS["Handige tools"],
      blocks: starterBlocks(idea),
      vars: ["score"]
    };
  });
}
