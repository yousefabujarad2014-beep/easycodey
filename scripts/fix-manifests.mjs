import fs from "node:fs";
const map = { scratch: "Scratch", python: "Python", javascript: "JavaScript" };
for (const [k, v] of Object.entries(map)) {
  const f = `${k}/manifest.webmanifest`;
  const j = JSON.parse(fs.readFileSync(f, "utf8"));
  j.name = `EASYCODEY — ${v}`;
  j.short_name = "EASYCODEY";
  j.description = `EASYCODEY ${v} — leer programmeren met projecten.`;
  fs.writeFileSync(f, JSON.stringify(j, null, 2) + "\n");
  console.log("ok", k);
}
