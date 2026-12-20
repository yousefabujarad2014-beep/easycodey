/* Voegt de gedeelde styling voor de 3-stappen-leerroute toe aan alle sites. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const marker = "/* EasyCodey — leerroute in 3 stappen */";
const css = `
${marker}
.route-card { border-color: color-mix(in srgb, var(--accent) 34%, var(--line)) !important; }
.route-intro { margin: 6px 0 13px; color: var(--muted); font-size: 0.82rem; line-height: 1.55; }
.route-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 7px; }
.route-step a {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 10px; border-radius: 12px;
  border: 1px solid var(--line); background: var(--bg);
  font-size: 0.86rem; color: var(--ink);
  transition: transform 160ms ease, border-color 160ms ease, background 160ms ease;
}
.route-step a:hover { transform: translateX(3px); border-color: var(--accent); }
.route-step.is-current a {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, var(--panel));
}
.route-index { font-family: var(--mono); font-size: 0.68rem; color: var(--muted); }
.route-mark {
  width: 27px; height: 27px; flex: 0 0 27px;
  display: grid; place-items: center; border-radius: 8px;
  font-family: var(--mono); font-size: 0.7rem; font-weight: 700;
  color: var(--route-color);
  border: 1px solid color-mix(in srgb, var(--route-color) 42%, transparent);
  background: color-mix(in srgb, var(--route-color) 12%, transparent);
}
.route-name { flex: 1; font-weight: 600; }
.route-arrow { font-family: var(--mono); color: var(--accent); }
@media (prefers-reduced-motion: reduce) { .route-step a { transition: none; } }
`;

for (const dir of [root, path.join(root, "python"), path.join(root, "scratch"), path.join(root, "javascript")]) {
  const file = path.join(dir, "styles.css");
  if (!fs.existsSync(file)) continue;
  const current = fs.readFileSync(file, "utf8");
  if (current.includes(marker)) continue;
  fs.writeFileSync(file, current + "\n" + css, "utf8");
  console.log(`Styling toegevoegd: ${file}`);
}
