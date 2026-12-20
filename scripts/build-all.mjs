/* Bouwt de volledige EASYCODEY-site:
   1. de drie lessen-sites (Scratch, Python, JavaScript) met elk 161 projectpagina's
   2. de gedeelde pagina's in de hoofdmap
   3. de oude root-URL's als doorstuurpagina's naar /python/ en /start/ naar / */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = path.join(root, "scripts", "build-pages.mjs");

function run(file, env = {}) {
  execFileSync(process.execPath, [file], {
    cwd: root,
    env: { ...process.env, ...env },
    stdio: "inherit"
  });
}

for (const track of ["scratch", "python", "javascript"]) {
  run(script, { EASYCODEY_TRACK: track });
}
run(script, { EASYCODEY_TRACK: "" });
run(path.join(root, "scripts", "redirect-root-pages.mjs"));
run(path.join(root, "scripts", "redirect-start-page.mjs"));
console.log("EASYCODEY-build klaar.");
