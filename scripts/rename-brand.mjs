import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skipDirs = new Set([".git", "node_modules"]);
const exts = new Set([".html", ".js", ".mjs", ".json", ".css", ".md", ".txt", ".xml", ".webmanifest", ".svg"]);
let changed = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!skipDirs.has(entry.name)) walk(full);
      continue;
    }
    if (!exts.has(path.extname(entry.name))) continue;
    const before = fs.readFileSync(full, "utf8");
    let after = before.split("EasyCodey").join("EasyCodey");
    // keep env var name stable
    after = after.split("EASYCODEY_TRACK").join("EASYCODEY_TRACK");
    // keep the all-caps marker only where it was intentional code? none
    if (after !== before) {
      fs.writeFileSync(full, after, "utf8");
      changed++;
    }
  }
}
walk(root);
console.log(`Brand casing bijgewerkt in ${changed} bestanden.`);
