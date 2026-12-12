/* Genereert EasyCodey Pro-toegangscodes in het formaat ECY-XXXX-XXXX-XXXX.
   Het eerste teken na ECY is Y (jaar) of L (levenslang). Het laatste teken is
   een checksum van de elf tekens daarvoor, precies zoals validateProCode()
   in js/pro.js verwacht.

   Gebruik:
     node scripts/make-pro-codes.mjs            (5 jaarcodes)
     node scripts/make-pro-codes.mjs 10 jaar
     node scripts/make-pro-codes.mjs 3 levenslang
*/
import { randomBytes } from "node:crypto";
import { validateProCode } from "../js/pro.js";

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PLAN_LETTERS = { jaar: "Y", levenslang: "L" };

const args = process.argv.slice(2);
const count = Math.max(1, Math.min(500, Number(args[0]) || 5));
const plan = args[1] === "levenslang" || args[1] === "L" ? "levenslang" : "jaar";
const planLetter = PLAN_LETTERS[plan];

function randomChar() {
  // Gebruik crypto voor onvoorspelbare codes; modulo-bias is hier verwaarloosbaar.
  return ALPHABET[randomBytes(1)[0] % ALPHABET.length];
}

function checksum(body) {
  const sum = [...body].reduce((total, character) => total + ALPHABET.indexOf(character), 0);
  return ALPHABET[sum % ALPHABET.length];
}

function makeCode() {
  let body = planLetter;
  while (body.length < 11) body += randomChar();
  const raw = `ECY${body}${checksum(body)}`;
  return `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7, 11)}-${raw.slice(11)}`;
}

const codes = [];
const seen = new Set();
let guard = 0;
while (codes.length < count && guard < count * 50) {
  guard += 1;
  const code = makeCode();
  if (seen.has(code)) continue;
  seen.add(code);
  const check = validateProCode(code);
  if (!check.ok) {
    console.error(`Interne fout: gegenereerde code ${code} is ongeldig: ${check.error}`);
    process.exit(1);
  }
  if (check.plan !== plan) {
    console.error(`Interne fout: ${code} hoort bij ${check.plan}, niet ${plan}`);
    process.exit(1);
  }
  codes.push(code);
}

console.log(`# ${codes.length} EasyCodey Pro-codes (${plan})`);
for (const code of codes) console.log(code);
