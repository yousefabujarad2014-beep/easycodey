/* Dezelfde 3-stappen-leerroute in de interactieve lessen-sites. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const order = [
  { id: "scratch", label: "Scratch", mark: "S", color: "#ff8a4c" },
  { id: "python", label: "Python", mark: "Py", color: "#ffd43b" },
  { id: "javascript", label: "JavaScript", mark: "JS", color: "#7dd3fc" }
];

for (const track of ["python", "scratch", "javascript"]) {
  const file = path.join(root, track, "app.js");
  const source = fs.readFileSync(file, "utf8");
  if (source.includes("function routeCard(")) {
    console.log(`${track}: leerroute al aanwezig.`);
    continue;
  }
  const nl = source.includes("\r\n") ? "\r\n" : "\n";

  const items = order.map((item, index) => {
    const current = item.id === track;
    return `      <li class="route-step${current ? " is-current" : ""}">
        <a href="/${item.id}/idee/\${e(ideaId)}/"${current ? ' aria-current="page"' : ""}>
          <span class="route-index">0${index + 1}</span>
          <span class="route-mark" style="--route-color:${item.color}" aria-hidden="true">${item.mark}</span>
          <span class="route-name">${item.label}</span>
          <span class="route-arrow" aria-hidden="true">${current ? "•" : "→"}</span>
        </a>
      </li>`;
  }).join("\n");

  const helper = `/* EASYCODEY — leerroute in 3 stappen: Scratch → Python → JavaScript. */
function routeCard(ideaId) {
  return \`<div class="side-card route-card">
    <h3>Leerroute in 3 stappen</h3>
    <p class="route-intro">Eerst Scratch, dan Python, daarna JavaScript. Zelfde project, andere taal.</p>
    <ol class="route-steps">
${items}
    </ol>
  </div>\`;
}

`;

  const anchor = "function renderDetail(id) {";
  if (source.split(anchor).length !== 2) throw new Error(`${track}: renderDetail anker niet uniek.`);
  let next = source.replace(anchor, helper.replace(/\n/g, nl) + anchor);

  const insertAnchor = `        <div class="side-card">${nl}          <h3>Over dit project</h3>`;
  if (next.split(insertAnchor).length !== 2) throw new Error(`${track}: aside anker niet uniek.`);
  next = next.replace(insertAnchor, `        \${routeCard(idea.id)}${nl}${nl}` + insertAnchor);

  fs.writeFileSync(file, next, "utf8");
  console.log(`${track}: leerroute toegevoegd aan de interactieve site.`);
}
