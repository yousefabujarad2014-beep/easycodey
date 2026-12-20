/* EasyCodey Pro: vrije projecten, Pro-status, toegangscodes en de AI-daglimiet.
   Alles blijft lokaal op dit profiel. Een echt betaalaccount kan later via de
   betaalprovider worden toegevoegd; de code hier is bewust eenvoudig. */

import { IDEAS } from "../data/index.js";
import * as store from "./store.js";

export const FREE_PROJECT_COUNT = 50;

export const PRO_PLANS = [
  {
    id: "maand",
    name: "Maand",
    price: 4.99,
    period: "per maand",
    note: "Alle 161 projecten, 30 dagen, voor 3 personen."
  },
  {
    id: "jaar",
    name: "Jaar",
    price: 14.99,
    period: "per jaar",
    note: "Alle 161 projecten, 1 jaar lang, voor 3 personen."
  },
  {
    id: "levenslang",
    name: "Levenslang",
    price: 99.99,
    period: "eenmalig",
    note: "Alle 161 projecten, voor altijd, voor 3 personen."
  }
];

/* Prijzen tonen met een komma, zoals in België en Nederland gebruikelijk. */
export function formatPrice(value) {
  return Number(value).toFixed(2).replace(".", ",");
}

export const AI_LIMITS = {
  free: 5,
  pro: 100
};

const MONTH_MS = 30 * 24 * 60 * 60 * 1000;
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const CODE_PREFIX = "ECY";
const CODE_LENGTH = 15; // ECY + 12 tekens
const PLAN_LETTERS = { maand: "M", jaar: "Y", levenslang: "L" };

function dayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatProCode(raw) {
  const value = String(raw || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  if (value.length !== CODE_LENGTH) return String(raw || "").trim();
  return `${value.slice(0, 3)}-${value.slice(3, 7)}-${value.slice(7, 11)}-${value.slice(11)}`;
}

export function planLabel(plan) {
  return plan === "levenslang" ? "Levenslang" : plan === "jaar" ? "Jaar" : plan === "maand" ? "Maand" : "";
}

/* Pro is actief als de eigenaar is ingelogd, of als er een geldige code is
   geactiveerd. Een jaarabonnement verloopt na 365 dagen; levenslang nooit. */
export function proStatus() {
  const owner = store.isActiveProfileOwner();
  const pro = store.getPro();
  const now = Date.now();
  let active = owner;
  let expiresAt = 0;
  let lifetime = pro.lifetime || pro.plan === "levenslang";

  if (!active && pro.plan === "levenslang") {
    active = true;
    lifetime = true;
  } else if (!active && pro.plan === "jaar" && pro.activatedAt > 0) {
    expiresAt = pro.activatedAt + YEAR_MS;
    active = now < expiresAt;
  } else if (!active && pro.plan === "maand" && pro.activatedAt > 0) {
    expiresAt = pro.activatedAt + MONTH_MS;
    active = now < expiresAt;
  }

  return {
    active,
    owner,
    plan: active ? pro.plan : "",
    lifetime: Boolean(active && lifetime),
    activatedAt: pro.activatedAt,
    expiresAt: active ? expiresAt : 0,
    code: pro.code
  };
}

export function isProActive() {
  return proStatus().active;
}

/* De eerste 50 projecten en alle eigen projecten zijn altijd gratis. */
export function isIdeaUnlocked(idea) {
  if (!idea) return false;
  if (idea.custom) return true;
  if (isProActive()) return true;
  const index = IDEAS.findIndex((item) => item.id === idea.id);
  return index >= 0 && index < FREE_PROJECT_COUNT;
}

export function freeIdeas() {
  return IDEAS.slice(0, FREE_PROJECT_COUNT);
}

export function lockedCount() {
  return Math.max(0, IDEAS.length - FREE_PROJECT_COUNT);
}

/* Toegangscode: ECY-XXXX-XXXX-XXXX.
   Het eerste teken na ECY is Y (jaar) of L (levenslang). Het laatste teken is
   een checksum van de 11 tekens daarvoor. Zo herkent de app typfouten meteen. */
export const PRO_CODE_MAX_USES = 3;

/* Laat zien of een code al gebruikt is op dit toestel en hoeveel profielen
   hem al gebruiken. Zo kan één code niet stilletjes door tien mensen worden
   gebruikt: na drie profielen op dit toestel stopt de activatie. */
export function proCodeUsage(input) {
  const result = validateProCode(input);
  if (!result.ok) {
    return { ...result, used: false, uses: 0, remaining: 0, maxUses: PRO_CODE_MAX_USES, profiles: [] };
  }
  const entry = store.getProCodeUsage(result.code);
  const profiles = Array.isArray(entry?.profiles) ? entry.profiles : [];
  const uses = profiles.length;
  return {
    ...result,
    used: uses > 0,
    uses,
    remaining: Math.max(0, PRO_CODE_MAX_USES - uses),
    maxUses: PRO_CODE_MAX_USES,
    firstUsedAt: Number(entry?.firstUsedAt) || 0,
    profiles
  };
}

export function validateProCode(input) {
  const raw = String(input || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");

  if (!raw.startsWith(CODE_PREFIX) || raw.length !== CODE_LENGTH) {
    return { ok: false, error: "Het formaat is ECY-XXXX-XXXX-XXXX." };
  }

  const body = raw.slice(3, 14);
  const check = raw[14];
  const planLetter = body[0];

  if (planLetter !== "Y" && planLetter !== "L" && planLetter !== "M") {
    return { ok: false, error: "Deze code hoort niet bij EasyCodey Pro." };
  }
  if (![...raw].every((character) => ALPHABET.includes(character))) {
    return { ok: false, error: "De code bevat een teken dat niet bestaat." };
  }

  const sum = [...body].reduce((total, character) => total + ALPHABET.indexOf(character), 0);
  if (ALPHABET[sum % ALPHABET.length] !== check) {
    return { ok: false, error: "De code klopt niet helemaal. Controleer elk teken." };
  }

  return {
    ok: true,
    plan: planLetter === "L" ? "levenslang" : planLetter === "M" ? "maand" : "jaar",
    code: formatProCode(raw)
  };
}

export function activateProCode(input) {
  const result = validateProCode(input);
  if (!result.ok) return result;

  const usage = proCodeUsage(result.code);
  const active = store.getActiveProfile();
  const activeId = active?.id || "gast";
  const alreadyOnProfile = usage.profiles.some((profile) => profile.id === activeId);
  if (usage.used && usage.remaining <= 0 && !alreadyOnProfile) {
    return {
      ok: false,
      used: true,
      error: "Deze code is al op 3 profielen gebruikt. Vraag een nieuwe code."
    };
  }

  const current = proStatus();
  if (current.active && current.lifetime) {
    store.savePro({ code: result.code });
    store.markProCodeUsed(result.code, "levenslang");
    return { ok: true, plan: "levenslang", extended: false, already: true };
  }

  const now = Date.now();
  if (result.plan === "levenslang") {
    store.savePro({
      plan: "levenslang",
      code: result.code,
      activatedAt: now,
      lifetime: true
    });
    store.markProCodeUsed(result.code, "levenslang");
    return { ok: true, plan: "levenslang", extended: current.active };
  }

  // Een maand of jaar verlengt vanaf de huidige einddatum als hetzelfde plan nog loopt.
  const sameTimedPlan = current.active && current.plan === result.plan && current.expiresAt > now;
  const start = sameTimedPlan ? current.expiresAt : now;
  store.savePro({
    plan: result.plan,
    code: result.code,
    activatedAt: start,
    lifetime: false
  });
  store.markProCodeUsed(result.code, result.plan);
  return { ok: true, plan: result.plan, extended: current.active };
}

export function deactivatePro() {
  store.clearPro();
}

/* Genereert een nieuwe geldige Pro-code (voor de eigenaar). De code werkt in de
   app op basis van formaat + checksum; er is geen server die "eenmalig gebruikt"
   afdwingt, tenzij je later een eigen teller/worker toevoegt. */
export function generateProCode(plan = "jaar") {
  const planLetter = PLAN_LETTERS[plan] || "Y";
  const values = new Uint32Array(11);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(values);
  else for (let i = 0; i < values.length; i += 1) values[i] = Math.floor(Math.random() * 0xffffffff);

  let body = planLetter;
  for (let i = 0; body.length < 11; i += 1) body += ALPHABET[values[i] % ALPHABET.length];
  const sum = [...body].reduce((total, character) => total + ALPHABET.indexOf(character), 0);
  const raw = `${CODE_PREFIX}${body}${ALPHABET[sum % ALPHABET.length]}`;
  return formatProCode(raw);
}

export function generateProCodes(count = 10, plan = "jaar") {
  const out = [];
  const seen = new Set();
  let guard = 0;
  while (out.length < count && guard < count * 20) {
    guard += 1;
    const code = generateProCode(plan);
    if (seen.has(code)) continue;
    seen.add(code);
    out.push(code);
  }
  return out;
}

/* De AI-daglimiet: gratis 5 vragen per dag, Pro 100. De eigenaar is onbeperkt.
   Eigen API-sleutel en de offline coach tellen nooit mee; dat regelt app.js. */
export function aiQuota() {
  const status = proStatus();
  const limit = status.owner ? Infinity : status.active ? AI_LIMITS.pro : AI_LIMITS.free;
  const pro = store.getPro();
  const today = dayKey();
  const used = pro.aiDay === today ? pro.aiUsed : 0;
  const unlimited = !Number.isFinite(limit);

  return {
    unlimited,
    limit,
    used,
    remaining: unlimited ? Infinity : Math.max(0, limit - used),
    day: today
  };
}

export function canAskAI() {
  const quota = aiQuota();
  return quota.unlimited || quota.remaining > 0;
}

export function recordAIQuestion() {
  const quota = aiQuota();
  if (quota.unlimited) return quota;
  const pro = store.getPro();
  const used = (pro.aiDay === quota.day ? pro.aiUsed : 0) + 1;
  store.savePro({ aiDay: quota.day, aiUsed: used });
  return aiQuota();
}
