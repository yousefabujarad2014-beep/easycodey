// QA-tool: vergelijkt de drie taalversies en telt Python-sporen in Scratch/JS.
import { IDEAS as PY } from "../data/index.js";
import { IDEAS as SCRATCH } from "../scratch/data/index.js";
import { IDEAS as JS } from "../javascript/data/index.js";

const tracks = { python: PY, scratch: SCRATCH, javascript: JS };
const patterns = {
  "Python": /\bPython\b/i,
  "print(": /print\(/,
  "int(": /int\(/,
  "elif": /\belif\b/,
  "while": /\bwhile\b/,
  "try/except": /\b(try|except)\b/,
  "module": /\bmodule\b/i,
  "f-string": /f-string/i,
  "import": /\bimport\b/,
  "def ": /\bdef\s/,
  "str()": /str\(/,
  "list": /\blist\b/,
  "append": /\.append\(/,
  "True/False": /\b(True|False)\b/
};

for (const [name, ideas] of Object.entries(tracks)) {
  const text = ideas.flatMap((i) => i.steps.map((s) => s.text)).join("\n");
  const titles = ideas.flatMap((i) => i.steps.map((s) => s.title)).join("\n");
  const learn = ideas.flatMap((i) => i.learn).join("\n");
  const tips = ideas.flatMap((i) => i.tips).join("\n");
  const all = [text, titles, learn, tips].join("\n");
  const hits = Object.entries(patterns)
    .map(([label, re]) => `${label}=${(all.match(new RegExp(re, "g")) || []).length}`)
    .join("  ");
  console.log(`${name.padEnd(11)} ideeën=${ideas.length} stappen=${ideas.reduce((n, i) => n + i.steps.length, 0)}  ${hits}`);
}

const byId = (list) => new Map(list.map((i) => [i.id, i]));
const py = byId(PY);
for (const name of ["scratch", "javascript"]) {
  const other = byId(tracks[name]);
  let missing = 0;
  let stepMismatch = 0;
  let codeEmpty = 0;
  for (const [id, idea] of py) {
    const twin = other.get(id);
    if (!twin) { missing++; continue; }
    if (twin.steps.length !== idea.steps.length) stepMismatch++;
    if (twin.steps.some((s) => !s.code.trim())) codeEmpty++;
  }
  console.log(`${name}: ontbrekend=${missing} andere-stap-aantallen=${stepMismatch} lege-code=${codeEmpty}`);
}

if (process.argv.includes("--details")) {
  for (const name of ["scratch", "javascript"]) {
    console.log(`\n=== ${name}: teksten met Python-sporen ===`);
    for (const idea of tracks[name]) {
      idea.steps.forEach((step, index) => {
        if (patterns.Python.test(step.text) || patterns["int("].test(step.text) ||
            patterns.elif.test(step.text) || patterns.while.test(step.text) ||
            patterns["try/except"].test(step.text) || patterns.module.test(step.text)) {
          console.log(`${idea.id} stap ${index + 1}: ${step.text}`);
        }
      });
    }
    console.log(`\n=== ${name}: learn/tips met Python-sporen ===`);
    for (const idea of tracks[name]) {
      const items = [...idea.learn, ...idea.tips].filter((x) =>
        patterns.Python.test(x) || patterns.elif.test(x) || patterns.module.test(x) || patterns["f-string"].test(x));
      if (items.length) console.log(`${idea.id}: ${items.join(" | ")}`);
    }
  }
}
