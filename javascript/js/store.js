import {
  normalizeName,
  normalizeEmail,
  normalizePhone,
  validateRegistration,
  contactLabel
} from "./validation.js";

const STORAGE_KEY = "easycodey.v1";
const LEGACY_STORAGE_KEY = "easycode.v1";
const PROFILES_KEY = "easycodey.profiles.v1";
const ACTIVE_PROFILE_KEY = "easycodey.activeProfile.v1";
const USED_PRO_CODES_KEY = "easycodey.usedProCodes.v1";
const USED_PRO_CODES_LIMIT = 200;

/* Node-tests hebben geen localStorage. In de browser bestaat hij wel; deze
   kleine terugval houdt de tests en de opslaglogica hetzelfde. */
if (!globalThis.localStorage) {
  const memory = new Map();
  globalThis.localStorage = {
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => memory.set(key, String(value)),
    removeItem: (key) => memory.delete(key)
  };
}

/* Het eigenaarsaccount. Alleen deze naam met dit wachtwoord krijgt beheer.
   Er staat bewust geen leesbaar wachtwoord in de code: alleen de hash. */
const OWNER_NAME = "Yousef Abujarad";
const OWNER_SALT = "easycodey-owner-v2";
/* SHA-256 van OWNER_SALT + ":easycodey:yousef2014". Het wachtwoord zelf staat
   nergens in de code. Oude 32-bits hashes blijven herkend voor bestaande profielen. */
const OWNER_PASSWORD_HASH =
  "ae4184ca0699db935f57acd577ef72f99fe94bd023e7d337fd4b3985dac737b7";
const LEGACY_OWNER_HASH = "4rqs35";

const DEFAULT_STATE = {
  version: 1,
  theme: null,
  progress: {},
  settings: {
    apiKey: "",
    model: "",
    baseUrl: "",
    accessCode: "",
    useOnlineAI: true,
    textSize: "normaal"
  },
  customIdeas: [],
  lastProject: {
    ideaId: "",
    at: 0
  },
  editor: {
    code: "",
    projectId: "",
    updatedAt: 0
  },
  chat: {
    messages: [],
    updatedAt: 0
  },
  /* Dagelijkse leerserie: hoeveel dagen op rij de leerling iets deed. */
  streak: {
    current: 0,
    best: 0,
    totalDays: 0,
    lastDay: ""
  },
  /* Slimme herhaling: stappen die eerst lastig waren, komen later terug.
     Alles blijft lokaal op dit profiel en dit toestel. */
  practice: {
    difficult: {},
    last: null
  },
  /* EasyCodey Pro: lokaal op dit profiel. De eigenaar krijgt Pro automatisch. */
  pro: {
    plan: "",
    code: "",
    activatedAt: 0,
    lifetime: false,
    aiDay: "",
    aiUsed: 0
  },
  /* Mini-quizzen: welke mijlpalen (5, 10, 15, …) al gehaald zijn. */
  quiz: {
    passed: [],
    lastResultAt: 0
  },
  /* Bug-jacht: welke kapotte snippets al opgelost zijn. */
  bugHunt: {
    solved: []
  },
  /* Dagelijkse JavaScript-uitdaging: het gekozen antwoord per dag. */
  daily: {
    done: {}
  }
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

const CATEGORY_NAMES = [
  "Games",
  "Web",
  "GUI",
  "Data & AI",
  "Handige tools",
  "Automatisering",
  "Security",
  "Wetenschap",
  "Kunst & Creatief",
  "Onderwijs"
];
const LEVEL_NAMES = ["Beginner", "Gemiddeld", "Gevorderd"];

function cleanString(value, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function cleanStringList(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item) => typeof item === "string" && item.trim()).map((item) => item.trim()))];
}

function cleanSteps(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((step) => step && typeof step === "object" && cleanString(step.title))
    .map((step) => ({
      title: cleanString(step.title),
      text: cleanString(step.text),
      code: cleanString(step.code)
    }));
}

// Eigen en geïmporteerde projecten komen uit localStorage of een JSON-bestand.
// Maak ze eerst schoon, zodat een kapot bestand de detailpagina niet kan breken.
function sanitizeCustomIdea(raw) {
  if (!raw || typeof raw !== "object") return null;
  const title = cleanString(raw.title);
  const steps = cleanSteps(raw.steps);
  if (!title || !steps.length) return null;

  const learn = cleanStringList(raw.learn);
  const tips = cleanStringList(raw.tips);
  const id = cleanString(raw.id);

  return {
    id,
    title: title.slice(0, 120),
    emoji: cleanString(raw.emoji).slice(0, 8) || "🧪",
    category: CATEGORY_NAMES.includes(raw.category) ? raw.category : "Handige tools",
    level: LEVEL_NAMES.includes(raw.level) ? raw.level : "Beginner",
    time: cleanString(raw.time, "45 min"),
    summary: cleanString(raw.summary, `Een eigen project rond ${title}.`),
    description: cleanString(raw.description, cleanString(raw.summary, `Een eigen project rond ${title}.`)),
    learn: learn.length ? learn : ["functies", "lijsten", "while"],
    steps,
    tips: tips.length ? tips : ["Test je code na elke stap."],
    next: cleanStringList(raw.next),
    custom: true,
    createdAt: Number(raw.createdAt) || Date.now()
  };
}

function normalizeCustomIdeas(value) {
  const seen = new Set();
  const result = [];

  for (const raw of Array.isArray(value) ? value : []) {
    const idea = sanitizeCustomIdea(raw);
    if (!idea) continue;

    let id = idea.id || `eigen-${result.length + 1}-${Date.now()}`;
    while (seen.has(id)) id = `${id}-kopie`;
    seen.add(id);
    idea.id = id;
    result.push(idea);
  }

  return result;
}

let migratedFromLegacy = false;

function stateKey(profileId = activeProfileId) {
  return profileId ? `${STORAGE_KEY}.profile.${profileId}` : STORAGE_KEY;
}

const DIFFICULT_INTERVALS = [10 * 60 * 1000, 24 * 60 * 60 * 1000, 72 * 60 * 60 * 1000];

function difficultKey(ideaId, stepIndex) {
  return `${ideaId}::${stepIndex}`;
}

function normalizePractice(value) {
  const raw =
    value && typeof value === "object" && value.difficult && typeof value.difficult === "object"
      ? value.difficult
      : {};
  const difficult = {};

  for (const [key, entry] of Object.entries(raw)) {
    if (!entry || typeof entry !== "object") continue;
    const separator = key.lastIndexOf("::");
    if (separator < 1) continue;
    const ideaId = key.slice(0, separator);
    const stepIndex = Number(key.slice(separator + 2));
    if (!Number.isInteger(stepIndex) || stepIndex < 0) continue;

    difficult[difficultKey(ideaId, stepIndex)] = {
      ideaId,
      stepIndex,
      misses: Math.max(1, Number(entry.misses) || 1),
      successes: Math.max(0, Number(entry.successes) || 0),
      dueAt: Math.max(0, Number(entry.dueAt) || Date.now()),
      lastAt: Math.max(0, Number(entry.lastAt) || 0),
      createdAt: Math.max(0, Number(entry.createdAt) || Date.now())
    };
  }

  const rawLast = value?.last && typeof value.last === "object" ? value.last : null;
  const last = rawLast
    ? (() => {
        const ideaId = typeof rawLast.ideaId === "string" ? rawLast.ideaId : "";
        const from = Math.max(1, Number(rawLast.from) || 1);
        const to = Math.max(from, Number(rawLast.to) || from);
        return {
          ideaId,
          from,
          to,
          mode: ["project", "alle", "herhaling"].includes(rawLast.mode) ? rawLast.mode : "project",
          updatedAt: Math.max(0, Number(rawLast.updatedAt) || 0)
        };
      })()
    : null;

  return { difficult, last };
}

function normalizeState(parsed) {
  const source = parsed && typeof parsed === "object" ? parsed : {};
  return {
    ...clone(DEFAULT_STATE),
    ...source,
    settings: { ...DEFAULT_STATE.settings, ...(source.settings || {}) },
    progress: source.progress && typeof source.progress === "object" ? source.progress : {},
    customIdeas: normalizeCustomIdeas(source.customIdeas),
    lastProject: {
      ideaId: typeof source.lastProject?.ideaId === "string" ? source.lastProject.ideaId : "",
      at: Number(source.lastProject?.at) || 0
    },
    editor: {
      code: typeof source.editor?.code === "string" ? source.editor.code : "",
      projectId: typeof source.editor?.projectId === "string" ? source.editor.projectId : "",
      updatedAt: Number(source.editor?.updatedAt) || 0
    },
    chat: normalizeChat(source.chat),
    streak: {
      current: Math.max(0, Number(source.streak?.current) || 0),
      best: Math.max(0, Number(source.streak?.best) || 0),
      totalDays: Math.max(0, Number(source.streak?.totalDays) || 0),
      lastDay: typeof source.streak?.lastDay === "string" ? source.streak.lastDay : ""
    },
    practice: normalizePractice(source.practice),
    pro: normalizePro(source.pro),
    quiz: normalizeQuiz(source.quiz),
    bugHunt: normalizeBugHunt(source.bugHunt),
    daily: normalizeDaily(source.daily)
  };
}

const PRO_PLANS = ["maand", "jaar", "levenslang"];

function normalizePro(value) {
  const plan = PRO_PLANS.includes(value?.plan) ? value.plan : "";
  return {
    plan,
    code: typeof value?.code === "string" ? value.code : "",
    activatedAt: Number(value?.activatedAt) || 0,
    lifetime: value?.lifetime === true || plan === "levenslang",
    aiDay: typeof value?.aiDay === "string" ? value.aiDay : "",
    aiUsed: Math.max(0, Number(value?.aiUsed) || 0)
  };
}

function normalizeQuiz(value) {
  const passed = Array.isArray(value?.passed) ? value.passed : [];
  return {
    passed: [...new Set(passed.map((item) => Number(item)).filter((item) => Number.isInteger(item) && item >= 5))].sort(
      (a, b) => a - b
    ),
    lastResultAt: Number(value?.lastResultAt) || 0
  };
}

function normalizeBugHunt(value) {
  const solved = Array.isArray(value?.solved) ? value.solved : [];
  return {
    solved: [...new Set(solved.filter((item) => typeof item === "string" && item.trim()).map((item) => item.trim()))]
  };
}

/* Eén antwoord per lokale dag. Een nieuwe poging op dezelfde dag overschrijft
   het vorige antwoord, zodat de geschiedenis niet dubbel telt. */
function normalizeDaily(value) {
  const done = {};
  const source = value?.done && typeof value.done === "object" ? value.done : {};
  for (const [day, entry] of Object.entries(source)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !entry || typeof entry !== "object") continue;
    done[day] = {
      correct: entry.correct === true,
      choice: Number.isInteger(Number(entry.choice)) ? Number(entry.choice) : -1,
      at: Number(entry.at) || 0
    };
  }
  return { done };
}

const CHAT_LIMIT = 40;
const CHAT_MESSAGE_LIMIT = 12000;

function normalizeChat(value) {
  const messages = Array.isArray(value?.messages) ? value.messages : [];
  return {
    messages: messages
      .filter(
        (message) =>
          message &&
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string" &&
          message.content.trim()
      )
      .slice(-CHAT_LIMIT)
      .map(({ role, content }) => ({
        role,
        content: content.slice(0, CHAT_MESSAGE_LIMIT)
      })),
    updatedAt: Number(value?.updatedAt) || 0
  };
}

function readStateFromKey(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? normalizeState(JSON.parse(raw)) : clone(DEFAULT_STATE);
  } catch {
    return clone(DEFAULT_STATE);
  }
}

function writeStateToKey(profileId, value) {
  try {
    localStorage.setItem(stateKey(profileId), JSON.stringify(value));
  } catch {
    // Opslag kan geblokkeerd zijn (privémodus). De site blijft dan werken.
  }
}

function readState() {
  try {
    let raw = localStorage.getItem(stateKey());
    if (!raw && !activeProfileId) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
      migratedFromLegacy = Boolean(raw);
    }
    if (!raw) return clone(DEFAULT_STATE);
    return normalizeState(JSON.parse(raw));
  } catch {
    return clone(DEFAULT_STATE);
  }
}

function readProfiles() {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((profile) => profile && typeof profile.id === "string" && typeof profile.name === "string")
      .map((profile) => ({
        id: profile.id,
        name: String(profile.name).slice(0, 40),
        password:
          typeof profile.password === "string"
            ? profile.password
            : typeof profile.pin === "string"
              ? profile.pin
              : "",
        passwordSalt: typeof profile.passwordSalt === "string" ? profile.passwordSalt : "",
        createdAt: Number(profile.createdAt) || Date.now(),
        lastLoginAt: Number(profile.lastLoginAt) || 0,
        contact: typeof profile.contact === "string" ? profile.contact.slice(0, 160) : "",
        email: normalizeEmail(profile.email || ""),
        phone: normalizePhone(profile.phone || ""),
        online: profile.online === true,
        verified: profile.verified === true,
        remoteId: typeof profile.remoteId === "string" ? profile.remoteId : ""
      }));
  } catch {
    return [];
  }
}

function saveProfiles() {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // Zonder opslag werkt het gastprofiel gewoon verder.
  }
}

function readActiveProfileId() {
  try {
    const id = localStorage.getItem(ACTIVE_PROFILE_KEY) || "";
    return profiles.some((profile) => profile.id === id) ? id : "";
  } catch {
    return "";
  }
}

/* Kleine synchronous SHA-256 voor lokale profielen. Web Crypto is asynchroon;
   deze functie houdt registreren en inloggen sync zonder extra pakket. */
const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];

function sha256Hex(text) {
  const input = new TextEncoder().encode(String(text));
  const bitLength = input.length * 8;
  const totalLength = Math.ceil((input.length + 9) / 64) * 64;
  const bytes = new Uint8Array(totalLength);
  bytes.set(input);
  bytes[input.length] = 0x80;
  const view = new DataView(bytes.buffer);
  view.setUint32(totalLength - 8, Math.floor(bitLength / 0x100000000));
  view.setUint32(totalLength - 4, bitLength >>> 0);

  const hash = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ];
  const words = new Uint32Array(64);

  for (let offset = 0; offset < totalLength; offset += 64) {
    for (let index = 0; index < 16; index += 1) {
      words[index] = view.getUint32(offset + index * 4);
    }
    for (let index = 16; index < 64; index += 1) {
      const x = words[index - 15];
      const y = words[index - 2];
      const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
      const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
      words[index] = (words[index - 16] + s0 + words[index - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = hash;
    for (let index = 0; index < 64; index += 1) {
      const s1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const choose = (e & f) ^ (~e & g);
      const temporary1 = (h + s1 + choose + SHA256_K[index] + words[index]) >>> 0;
      const s0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const majority = (a & b) ^ (a & c) ^ (b & c);
      const temporary2 = (s0 + majority) >>> 0;
      h = g; g = f; f = e;
      e = (d + temporary1) >>> 0;
      d = c; c = b; b = a;
      a = (temporary1 + temporary2) >>> 0;
    }
    const next = [a, b, c, d, e, f, g, h];
    for (let index = 0; index < 8; index += 1) {
      hash[index] = (hash[index] + next[index]) >>> 0;
    }
  }

  return hash.map((word) => word.toString(16).padStart(8, "0")).join("");
}

function hashSecret(secret, salt = "local-v1") {
  return sha256Hex(`${salt}:easycodey:${secret}`);
}

function legacyHashSecret(secret) {
  let hash = 2166136261;
  const text = `easycodey:${secret}`;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function passwordMatches(profile, password) {
  const clean = String(password || "").trim();
  if (profile.passwordSalt) {
    return hashSecret(clean, profile.passwordSalt) === profile.password;
  }
  return legacyHashSecret(clean) === profile.password;
}

function safeProfile(profile) {
  if (!profile) return null;
  return {
    id: profile.id,
    name: profile.name,
    createdAt: profile.createdAt,
    lastLoginAt: profile.lastLoginAt,
    isOwner: isOwnerAccount(profile),
    online: profile.online === true,
    verified: profile.verified === true
  };
}

function ownerProfile(profile) {
  if (!profile) return null;
  return {
    id: profile.id,
    name: profile.name,
    createdAt: profile.createdAt,
    lastLoginAt: profile.lastLoginAt,
    contact: profile.contact || "",
    email: profile.email || "",
    phone: profile.phone || "",
    isOwner: isOwnerAccount(profile),
    online: profile.online === true,
    verified: profile.verified === true
  };
}

/* ------------------------------ eigenaarsaccount ------------------------------
   Inloggen met de eigenaarsnaam en het eigenaars-wachtwoord maakt dit profiel
   eigenaar. Dat werkt op elk toestel: het account wordt bij de eerste login
   lokaal aangemaakt. Zonder die login blijft het beheerscherm vergrendeld. */

function isOwnerAccount(profile) {
  if (!profile || typeof profile.name !== "string") return false;
  return (
    profile.name.trim().toLowerCase() === OWNER_NAME.toLowerCase() &&
    (profile.password === OWNER_PASSWORD_HASH || profile.password === LEGACY_OWNER_HASH)
  );
}

export function isOwnerPassword(password) {
  const clean = String(password || "").trim();
  return (
    hashSecret(clean, OWNER_SALT) === OWNER_PASSWORD_HASH ||
    legacyHashSecret(clean) === LEGACY_OWNER_HASH
  );
}

export function isOwnerCredentials(name, password) {
  const cleanName = String(name || "").trim().toLowerCase();
  if (cleanName !== OWNER_NAME.toLowerCase()) return false;
  return isOwnerPassword(password);
}

export function isActiveProfileOwner() {
  return isOwnerAccount(profiles.find((profile) => profile.id === activeProfileId));
}

let profiles = readProfiles();
let activeProfileId = readActiveProfileId();
let state = readState();

// Oude opslag (van vóór de naamswijziging) direct kopiëren naar de nieuwe sleutel.
if (migratedFromLegacy) persist();

function persist() {
  writeStateToKey(activeProfileId, state);
}

/* ------------------------------ optionele profielen ------------------------------
   Profielen leven bewust op dit apparaat. Zo blijven voortgang en eigen projecten
   gescheiden per gebruiker, zonder dat er een account op een server nodig is.
   Met de back-up kun je alles naar een ander apparaat verplaatsen. */

export function getProfiles() {
  return profiles
    .map(safeProfile)
    .sort((a, b) => (b.lastLoginAt || b.createdAt) - (a.lastLoginAt || a.createdAt));
}

export function getActiveProfile() {
  return safeProfile(profiles.find((profile) => profile.id === activeProfileId));
}

/* Alle namen die als gebruikersnaam kunnen voorkomen: elk lokaal profiel en
   het eigenaarsaccount. Zo herkent de app een naam die per ongeluk in het
   zoekveld of de URL belandde, ook als er niemand is ingelogd. */
export function getKnownNames() {
  const names = new Set([OWNER_NAME]);
  for (const profile of profiles) names.add(profile.name);
  return [...names]
    .map((name) => String(name || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim().toLowerCase())
    .filter(Boolean);
}

export function registerProfile(name, password, options = {}) {
  let email = options.email;
  let phone = options.phone;
  // Oude aanroepen met alleen een contactveld blijven werken.
  if (!email && !phone && options.contact) {
    const legacy = String(options.contact).trim();
    if (legacy.includes("@")) email = legacy;
    else phone = legacy;
  }
  const check = validateRegistration({ name, password, email, phone });
  if (!check.ok) return { ok: false, error: check.error, field: check.field };

  const cleanName = check.name;
  const cleanPassword = String(password || "").trim();

  if (profiles.some((profile) => profile.name.toLowerCase() === cleanName.toLowerCase())) {
    return { ok: false, error: "Er bestaat al een account met deze naam." };
  }
  if (cleanName.toLowerCase() === OWNER_NAME.toLowerCase() && !isOwnerCredentials(cleanName, cleanPassword)) {
    return { ok: false, error: "Deze naam is voorbehouden voor de eigenaar van EasyCodey." };
  }

  const guestData = options.copyGuest === false ? clone(DEFAULT_STATE) : readStateFromKey(STORAGE_KEY);
  const profile = {
    id: `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    password: hashSecret(cleanPassword),
    passwordSalt: "local-v1",
    contact: contactLabel(check.email, check.phone),
    email: check.email,
    phone: check.phone,
    online: false,
    verified: false,
    remoteId: "",
    createdAt: Date.now(),
    lastLoginAt: Date.now()
  };

  profiles = [profile, ...profiles];
  saveProfiles();
  writeStateToKey(profile.id, guestData);
  activeProfileId = profile.id;
  try {
    localStorage.setItem(ACTIVE_PROFILE_KEY, profile.id);
  } catch {
    // Geen opslag: het profiel werkt dan alleen in deze sessie.
  }
  state = readState();
  persist();

  return { ok: true, profile: safeProfile(profile), copiedGuestData: options.copyGuest !== false };
}

/* Een online account krijgt lokaal een spiegelprofiel voor de voortgang op dit
   apparaat. Het echte wachtwoord staat alleen op de server; hier bewaren we een
   willekeurig wachtwoord dat de gebruiker nooit hoeft te weten. */
export function registerRemoteProfile({ id, name, email, phone, verified }) {
  const cleanName = normalizeName(name);
  if (!id || cleanName.length < 2) {
    return { ok: false, error: "Accountgegevens ontbreken." };
  }
  const cleanEmail = normalizeEmail(email);
  const cleanPhone = normalizePhone(phone);
  const guestData = readStateFromKey(STORAGE_KEY);
  let profile = profiles.find(
    (item) => item.remoteId === id || item.name.toLowerCase() === cleanName.toLowerCase()
  );

  if (profile) {
    profile.remoteId = id;
    profile.email = cleanEmail;
    profile.phone = cleanPhone;
    profile.contact = contactLabel(cleanEmail, cleanPhone);
    profile.online = true;
    profile.verified = Boolean(verified);
    profile.lastLoginAt = Date.now();
  } else {
    const bytes = new Uint8Array(24);
    if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    const token = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    profile = {
      id: `p-remote-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      password: hashSecret(token),
      passwordSalt: "local-v1",
      contact: contactLabel(cleanEmail, cleanPhone),
      email: cleanEmail,
      phone: cleanPhone,
      online: true,
      verified: Boolean(verified),
      remoteId: id,
      createdAt: Date.now(),
      lastLoginAt: Date.now()
    };
    profiles = [profile, ...profiles];
    writeStateToKey(profile.id, guestData);
  }

  saveProfiles();
  activeProfileId = profile.id;
  try {
    localStorage.setItem(ACTIVE_PROFILE_KEY, profile.id);
  } catch {
    // Zonder opslag werkt het profiel alleen in deze sessie.
  }
  state = readState();
  persist();
  return { ok: true, profile: safeProfile(profile) };
}

export function loginProfile(id, password) {
  const profile = profiles.find((item) => item.id === id);
  if (!profile) {
    return { ok: false, error: "Account niet gevonden." };
  }
  if (!passwordMatches(profile, password)) {
    return { ok: false, error: "Dat wachtwoord klopt niet. Probeer opnieuw." };
  }

  activeProfileId = profile.id;
  profile.lastLoginAt = Date.now();
  saveProfiles();
  try {
    localStorage.setItem(ACTIVE_PROFILE_KEY, profile.id);
  } catch {
    // Zonder opslag blijft het profiel actief tot je de pagina sluit.
  }
  state = readState();

  return { ok: true, profile: safeProfile(profile) };
}

export function loginProfileByName(name, password) {
  const cleanName = String(name || "").trim().toLowerCase();
  if (!cleanName) {
    return { ok: false, error: "Vul je naam in." };
  }

  // Het eigenaarsaccount werkt op elk toestel, ook als het hier nog niet bestaat.
  if (isOwnerCredentials(name, password)) {
    let profile = profiles.find((item) => item.name.toLowerCase() === cleanName);
    if (!profile) {
      profile = {
        id: `p-owner-${Date.now().toString(36)}`,
        name: OWNER_NAME,
        password: OWNER_PASSWORD_HASH,
        passwordSalt: OWNER_SALT,
        contact: "yousefabujarad2014@gmail.com",
        email: "yousefabujarad2014@gmail.com",
        phone: "+32 466 47 66 52",
        createdAt: Date.now(),
        lastLoginAt: 0
      };
      profiles = [profile, ...profiles];
    } else {
      // De eigenaar bewijst met het juiste wachtwoord toegang; herstel het account.
      profile.name = OWNER_NAME;
      profile.password = OWNER_PASSWORD_HASH;
      profile.passwordSalt = OWNER_SALT;
    }
    profile.lastLoginAt = Date.now();
    saveProfiles();
    activeProfileId = profile.id;
    try {
      localStorage.setItem(ACTIVE_PROFILE_KEY, profile.id);
    } catch {
      // Zonder opslag blijft het profiel actief tot je de pagina sluit.
    }
    state = readState();
    return { ok: true, profile: safeProfile(profile), owner: true };
  }

  const profile = profiles.find((item) => item.name.toLowerCase() === cleanName);
  if (!profile) {
    return { ok: false, error: "Geen account met deze naam. Maak er eerst een aan." };
  }
  return loginProfile(profile.id, password);
}

export function logoutProfile() {
  activeProfileId = "";
  try {
    localStorage.removeItem(ACTIVE_PROFILE_KEY);
  } catch {
    // Negeer: er is dan niets om op te ruimen.
  }
  state = readState();
  return { ok: true };
}

export function deleteProfile(id, password) {
  const profile = profiles.find((item) => item.id === id);
  if (!profile) {
    return { ok: false, error: "Account niet gevonden." };
  }
  if (!passwordMatches(profile, password)) {
    return { ok: false, error: "Dat wachtwoord klopt niet." };
  }

  profiles = profiles.filter((item) => item.id !== id);
  saveProfiles();
  try {
    localStorage.removeItem(stateKey(id));
  } catch {
    // Negeer: het profiel is al uit de lijst verwijderd.
  }

  if (activeProfileId === id) {
    activeProfileId = "";
    try {
      localStorage.removeItem(ACTIVE_PROFILE_KEY);
    } catch {
      // Negeer.
    }
  }
  state = readState();
  return { ok: true };
}

export function exportBackup() {
  const profile = getActiveProfile();
  return {
    app: "EasyCodey",
    version: 1,
    exportedAt: new Date().toISOString(),
    profile: profile?.name || "Gast",
    data: clone(state)
  };
}

export function importBackup(value) {
  const source = value && typeof value === "object" && value.data && typeof value.data === "object" ? value.data : value;
  if (!source || typeof source !== "object") {
    return { ok: false, error: "Dit bestand lijkt geen EasyCodey-back-up." };
  }

  const normalized = normalizeState(source);
  state = {
    ...state,
    progress: normalized.progress,
    customIdeas: normalized.customIdeas,
    lastProject: normalized.lastProject,
    editor: normalized.editor,
    practice: normalized.practice
  };
  persist();

  return {
    ok: true,
    progress: Object.keys(state.progress).length,
    ideas: state.customIdeas.length
  };
}

export function getTheme() {
  return state.theme;
}

export function setTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  persist();
}

export function getSettings() {
  return { ...state.settings };
}

const TEXT_SIZES = ["normaal", "groot", "extra"];

export function saveSettings(settings) {
  state.settings = {
    apiKey: String(settings.apiKey || "").trim(),
    model: String(settings.model || "").trim(),
    baseUrl: String(settings.baseUrl || "").trim(),
    accessCode: String(settings.accessCode || "").trim(),
    useOnlineAI: settings.useOnlineAI !== false,
    textSize: TEXT_SIZES.includes(settings.textSize) ? settings.textSize : "normaal"
  };
  persist();
}

/* ------------------------------ Pro, quiz en bug-jacht ------------------------------ */

export function getPro() {
  return { ...state.pro };
}

export function savePro(patch) {
  state.pro = normalizePro({ ...state.pro, ...patch });
  persist();
  return getPro();
}

export function clearPro() {
  state.pro = clone(DEFAULT_STATE.pro);
  persist();
}

/* Gebruikte Pro-codes worden op het toestel bewaard, niet in het profiel.
   Zo blijft zichtbaar dat een code al gebruikt is, ook als iemand van profiel
   wisselt of zijn eigen voortgang wist. Eén code is geldig voor maximaal drie
   profielen op dit toestel (zoals bij "voor 3 personen"). */
function cleanProCode(code) {
  const raw = String(code || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  if (raw.length !== 15) return "";
  return `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7, 11)}-${raw.slice(11)}`;
}

export function getUsedProCodes() {
  try {
    const list = JSON.parse(localStorage.getItem(USED_PRO_CODES_KEY) || "[]");
    if (!Array.isArray(list)) return [];
    return list.filter((entry) => entry && cleanProCode(entry.code));
  } catch {
    return [];
  }
}

function saveUsedProCodes(list) {
  try {
    localStorage.setItem(USED_PRO_CODES_KEY, JSON.stringify(list.slice(-USED_PRO_CODES_LIMIT)));
  } catch {
    // Zonder opslag blijft Pro gewoon werken; alleen het gebruiksspoor ontbreekt.
  }
}

export function getProCodeUsage(code) {
  const clean = cleanProCode(code);
  if (!clean) return null;
  return getUsedProCodes().find((entry) => entry.code === clean) || null;
}

export function markProCodeUsed(code, plan) {
  const clean = cleanProCode(code);
  if (!clean) return null;
  const active = getActiveProfile();
  const profileId = active?.id || "gast";
  const profileName = active?.name || "Deze speler";
  const list = getUsedProCodes();
  let entry = list.find((item) => item.code === clean);
  if (!entry) {
    entry = { code: clean, plan: plan || "", firstUsedAt: Date.now(), profiles: [] };
    list.push(entry);
  }
  if (!Array.isArray(entry.profiles)) entry.profiles = [];
  if (!entry.profiles.some((profile) => profile.id === profileId)) {
    entry.profiles.push({ id: profileId, name: profileName, at: Date.now() });
  }
  saveUsedProCodes(list);
  return entry;
}

export function getQuizState() {
  return { passed: [...state.quiz.passed], lastResultAt: state.quiz.lastResultAt };
}

export function markQuizPassed(milestone) {
  const value = Number(milestone);
  if (!Number.isInteger(value) || value < 5) return getQuizState();
  if (!state.quiz.passed.includes(value)) state.quiz.passed.push(value);
  state.quiz.passed.sort((a, b) => a - b);
  state.quiz.lastResultAt = Date.now();
  persist();
  return getQuizState();
}

export function markQuizAttempt() {
  state.quiz.lastResultAt = Date.now();
  persist();
}

export function getSolvedBugs() {
  return [...state.bugHunt.solved];
}

export function markBugSolved(id) {
  const value = String(id || "").trim();
  if (!value) return getSolvedBugs();
  if (!state.bugHunt.solved.includes(value)) state.bugHunt.solved.push(value);
  persist();
  return getSolvedBugs();
}

/* ------------------------------ dagelijkse uitdaging ------------------------------ */

export function getDailyResult(day) {
  const key = String(day || "");
  const entry = state.daily.done[key];
  return entry ? { day: key, ...entry } : null;
}

export function saveDailyResult(day, result = {}) {
  const key = String(day || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const entry = {
    correct: result.correct === true,
    choice: Number.isInteger(Number(result.choice)) ? Number(result.choice) : -1,
    at: Date.now()
  };
  state.daily.done[key] = entry;
  touchStreak();
  persist();
  return { day: key, ...entry };
}

export function getDailyHistory() {
  return Object.entries(state.daily.done)
    .map(([day, entry]) => ({ day, ...entry }))
    .sort((a, b) => (a.day < b.day ? 1 : a.day > b.day ? -1 : 0));
}

export function getDailyStats() {
  const history = getDailyHistory();
  return {
    days: history.length,
    correct: history.filter((entry) => entry.correct).length,
    history
  };
}

/* ------------------------------ privacy ------------------------------ */

const EASYCODEY_PREFIXES = ["easycodey.", "easycode."];

function isEasyCodeyKey(key) {
  return EASYCODEY_PREFIXES.some((prefix) => key.startsWith(prefix));
}

/* Een simpel, eerlijk overzicht van wat er lokaal bewaard is. Er wordt niets
   verstuurd: alles komt uit localStorage en de bestaande store. */
export function getLocalDataSummary() {
  const profiles = readProfiles();
  let bytes = 0;
  let keys = 0;
  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key || !isEasyCodeyKey(key)) continue;
      keys += 1;
      bytes += key.length + String(localStorage.getItem(key) || "").length;
    }
  } catch {
    // Zonder opslag tonen we alleen de tellingen die we al kennen.
  }

  const chat = getChatHistory();
  const editor = getEditorDraft();

  return {
    profiles: profiles.length,
    projectsWithProgress: Object.keys(state.progress || {}).length,
    customIdeas: Array.isArray(state.customIdeas) ? state.customIdeas.length : 0,
    chatMessages: chat.length,
    editorChars: String(editor.code || "").length,
    storageKeys: keys,
    bytes
  };
}

/* Wist alle EasyCodey-gegevens op dit toestel: profielen, voortgang, editor,
   chat, instellingen, teller-vlaggen en de eigenaarssessie. De app-bestanden
   in de offline-cache blijven staan, zodat de app blijft werken. */
export function clearAllLocalData() {
  try {
    const keys = [];
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key && isEasyCodeyKey(key)) keys.push(key);
    }
    keys.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Negeer: zonder opslag is er niets te wissen.
  }
  try {
    sessionStorage.clear();
  } catch {
    // Negeer.
  }
  state = clone(DEFAULT_STATE);
  profiles = [];
  activeProfileId = "";
  migratedFromLegacy = false;
}

export function getProgress(ideaId) {
  const entry = state.progress[ideaId];
  return {
    steps: Array.isArray(entry?.steps) ? [...new Set(entry.steps.filter(Number.isInteger))].sort((a, b) => a - b) : [],
    updatedAt: Number(entry?.updatedAt) || 0
  };
}

/* Het laatst geopende project. Zo kan de homepagina met één knop verdergaan
   waar de leerling gebleven is. Het blijft per profiel op dit toestel. */
export function getLastProject() {
  return {
    ideaId: typeof state.lastProject?.ideaId === "string" ? state.lastProject.ideaId : "",
    at: Number(state.lastProject?.at) || 0
  };
}

export function setLastProject(ideaId) {
  const id = String(ideaId || "");
  if (!id) return getLastProject();
  const current = getLastProject();
  // Niet bij elke hertekening opnieuw schrijven: hetzelfde project blijft
  // gewoon bovenaan staan.
  if (current.ideaId === id) return current;
  state.lastProject = { ideaId: id, at: Date.now() };
  persist();
  return getLastProject();
}

export function clearLastProject() {
  state.lastProject = { ideaId: "", at: 0 };
  persist();
}

export function toggleStep(ideaId, index) {
  const current = getProgress(ideaId);
  const steps = current.steps.includes(index)
    ? current.steps.filter((step) => step !== index)
    : [...current.steps, index].sort((a, b) => a - b);

  state.progress[ideaId] = { steps, updatedAt: Date.now() };
  persist();
  return state.progress[ideaId];
}

export function clearProgress(ideaId) {
  delete state.progress[ideaId];
  persist();
}

export function markAllSteps(ideaId, totalSteps) {
  state.progress[ideaId] = {
    steps: Array.from({ length: totalSteps }, (_, index) => index),
    updatedAt: Date.now()
  };
  persist();
}

export function getStats(ideas) {
  let completed = 0;
  let stepsDone = 0;
  let stepsTotal = 0;

  for (const idea of ideas) {
    const total = idea.steps?.length || 0;
    const done = getProgress(idea.id).steps.filter((index) => index < total).length;
    stepsDone += done;
    stepsTotal += total;
    if (total > 0 && done === total) completed += 1;
  }

  return {
    total: ideas.length,
    completed,
    stepsDone,
    stepsTotal,
    percent: stepsTotal ? Math.round((stepsDone / stepsTotal) * 100) : 0
  };
}

/* ------------------------------ slimme herhaling ------------------------------ */

/* Alle lastige stappen, gesorteerd op wanneer ze weer terugkomen. */
export function getDifficultSteps(ideaId = "") {
  const id = String(ideaId || "");
  return Object.values(state.practice?.difficult || {})
    .filter((entry) => !id || entry.ideaId === id)
    .map((entry) => ({ ...entry }))
    .sort((a, b) => a.dueAt - b.dueAt || b.misses - a.misses || a.stepIndex - b.stepIndex);
}

/* De stappen die nu weer geoefend mogen worden. */
export function getDueDifficultSteps(limit = 0, now = Date.now()) {
  const due = getDifficultSteps().filter((entry) => entry.dueAt <= now);
  return limit > 0 ? due.slice(0, limit) : due;
}

export function isStepDifficult(ideaId, stepIndex) {
  const key = difficultKey(String(ideaId || ""), Number(stepIndex));
  return Boolean(state.practice?.difficult?.[key]);
}

/* Markeer een stap als lastig. Een nieuwe fout zet de herhaalstand opnieuw
   op nul: de stap komt dan meteen weer terug. */
export function markStepDifficult(ideaId, stepIndex) {
  const id = String(ideaId || "");
  const index = Number(stepIndex);
  if (!id || !Number.isInteger(index) || index < 0) return null;

  const key = difficultKey(id, index);
  const previous = state.practice.difficult[key];
  const now = Date.now();
  const entry = {
    ideaId: id,
    stepIndex: index,
    misses: (Number(previous?.misses) || 0) + 1,
    successes: 0,
    dueAt: now,
    lastAt: now,
    createdAt: Number(previous?.createdAt) || now
  };
  state.practice.difficult[key] = entry;
  touchStreak();
  persist();
  return { ...entry };
}

/* Een goede herhaling schuift de volgende datum op. Na drie goede keren is
   de stap niet meer lastig en verdwijnt hij uit de lijst. */
export function markStepSuccess(ideaId, stepIndex) {
  const key = difficultKey(String(ideaId || ""), Number(stepIndex));
  const entry = state.practice.difficult[key];
  if (!entry) return null;

  const successes = Number(entry.successes) || 0;
  const now = Date.now();
  if (successes + 1 >= DIFFICULT_INTERVALS.length) {
    delete state.practice.difficult[key];
    touchStreak();
    persist();
    return { ideaId: entry.ideaId, stepIndex: entry.stepIndex, mastered: true };
  }

  entry.successes = successes + 1;
  entry.dueAt = now + DIFFICULT_INTERVALS[successes];
  entry.lastAt = now;
  touchStreak();
  persist();
  return { ...entry, mastered: false };
}

export function clearDifficultStep(ideaId, stepIndex) {
  const key = difficultKey(String(ideaId || ""), Number(stepIndex));
  if (!state.practice.difficult[key]) return false;
  delete state.practice.difficult[key];
  persist();
  return true;
}

export function clearAllDifficultSteps() {
  state.practice.difficult = {};
  persist();
}

/* Onthoud het laatste oefenbereik, zoals VERBUM het laatste caput onthoudt. */
export function savePracticeSelection(selection) {
  const ideaId = String(selection?.ideaId || "");
  const from = Math.max(1, Number(selection?.from) || 1);
  const to = Math.max(from, Number(selection?.to) || from);
  const mode = ["project", "alle", "herhaling"].includes(selection?.mode) ? selection.mode : "project";
  state.practice.last = { ideaId, from, to, mode, updatedAt: Date.now() };
  persist();
  return { ...state.practice.last };
}

export function getPracticeSelection() {
  return state.practice.last ? { ...state.practice.last } : null;
}

export function clearPracticeSelection() {
  state.practice.last = null;
  persist();
}

/* ------------------------------ dagelijkse leerserie ------------------------------ */

/* Lokale dag, bijvoorbeeld 2026-11-16. Bewust niet toISOString(), want dat
   rekent in UTC en zou in België rond middernacht de verkeerde dag geven. */
function dayStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getStreak() {
  const saved = state.streak || {};
  const today = dayStamp();
  return {
    current: Math.max(0, Number(saved.current) || 0),
    best: Math.max(0, Number(saved.best) || 0),
    totalDays: Math.max(0, Number(saved.totalDays) || 0),
    lastDay: typeof saved.lastDay === "string" ? saved.lastDay : "",
    activeToday: saved.lastDay === today,
    today
  };
}

/* Eén keer per dag bijwerken. De serie loopt door als de vorige dag gisteren
   was; anders begint hij opnieuw bij 1. Zo telt elke geoefende dag precies
   één keer, ook als de app meerdere keren op een dag opent. */
export function touchStreak() {
  const today = dayStamp();
  const streak = getStreak();
  if (streak.lastDay === today) return streak;

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = dayStamp(yesterdayDate);
  const continues = streak.lastDay === yesterday;
  const current = continues ? streak.current + 1 : 1;

  state.streak = {
    current,
    best: Math.max(current, streak.best),
    totalDays: streak.totalDays + 1,
    lastDay: today
  };
  persist();
  return getStreak();
}

export function getEditorDraft() {
  return {
    code: typeof state.editor?.code === "string" ? state.editor.code : "",
    projectId: typeof state.editor?.projectId === "string" ? state.editor.projectId : "",
    updatedAt: Number(state.editor?.updatedAt) || 0
  };
}

export function saveEditorDraft(code, projectId) {
  state.editor = {
    code: String(code ?? ""),
    projectId: projectId === undefined ? getEditorDraft().projectId : String(projectId || ""),
    updatedAt: Date.now()
  };
  persist();
  return getEditorDraft();
}

export function clearEditorDraft() {
  state.editor = { code: "", projectId: "", updatedAt: 0 };
  persist();
}

/* Het AI-gesprek blijft lokaal op dit toestel en per profiel bewaard.
   Zo hoef je na het verversen van de pagina niet opnieuw te beginnen. */
export function getChatHistory() {
  return state.chat.messages.map((message) => ({ ...message }));
}

export function saveChatHistory(messages) {
  state.chat = normalizeChat({ messages, updatedAt: Date.now() });
  persist();
  return getChatHistory();
}

export function clearChatHistory() {
  state.chat = { messages: [], updatedAt: 0 };
  persist();
}

export function getCustomIdeas() {
  return state.customIdeas.map((idea) => ({ ...idea }));
}

export function addCustomIdea(idea) {
  state.customIdeas = [idea, ...state.customIdeas.filter((item) => item.id !== idea.id)];
  persist();
}

export function removeCustomIdea(ideaId) {
  state.customIdeas = state.customIdeas.filter((idea) => idea.id !== ideaId);
  delete state.progress[ideaId];
  if (state.lastProject?.ideaId === ideaId) {
    state.lastProject = { ideaId: "", at: 0 };
  }
  persist();
}

export function importCustomIdeas(ideas) {
  const incoming = normalizeCustomIdeas(ideas).filter((idea) => idea.steps.length >= 3);
  const existing = new Set(state.customIdeas.map((idea) => idea.id));
  let added = 0;

  for (const idea of incoming) {
    let id = idea.id;
    while (existing.has(id)) id = `${id}-kopie`;
    existing.add(id);

    state.customIdeas.unshift({ ...idea, id });
    added += 1;
  }

  if (added) persist();
  return added;
}

export function exportCustomIdeas() {
  return {
    app: "EasyCodey",
    version: 1,
    exportedAt: new Date().toISOString(),
    ideas: getCustomIdeas()
  };
}

/* ------------------------------ eigenaar / beheer ------------------------------
   Deze functies werken alleen op dit apparaat. Er is geen server: de eigenaar
   ziet dus uitsluitend de lokale profielen van deze browser. */

export function getProfileCount() {
  return profiles.length;
}

export function getOwnerProfiles() {
  return profiles
    .map((profile) => {
      const data = readStateFromKey(stateKey(profile.id));
      const progress = data.progress && typeof data.progress === "object" ? data.progress : {};
      let stepsDone = 0;
      let completed = 0;
      for (const entry of Object.values(progress)) {
        const steps = Array.isArray(entry?.steps) ? entry.steps.length : 0;
        stepsDone += steps;
        if (steps > 0) completed += 1;
      }
      return {
        ...ownerProfile(profile),
        projectsStarted: Object.keys(progress).length,
        projectsCompleted: completed,
        stepsDone,
        customIdeas: Array.isArray(data.customIdeas) ? data.customIdeas.length : 0,
        editorUpdatedAt: Number(data.editor?.updatedAt) || 0
      };
    })
    .sort((a, b) => (b.lastLoginAt || b.createdAt) - (a.lastLoginAt || a.createdAt));
}

export function resetProfileProgress(id) {
  const profile = profiles.find((item) => item.id === id);
  if (!profile) return { ok: false, error: "Profiel niet gevonden." };
  const data = readStateFromKey(stateKey(id));
  data.progress = {};
  data.editor = { code: "", projectId: "", updatedAt: 0 };
  writeStateToKey(id, data);
  if (id === activeProfileId) state = readState();
  return { ok: true };
}

export function deleteProfileAsOwner(id) {
  const profile = profiles.find((item) => item.id === id);
  if (!profile) return { ok: false, error: "Profiel niet gevonden." };
  if (isOwnerAccount(profile)) {
    return { ok: false, error: "Het eigenaarsaccount kan niet verwijderd worden." };
  }

  profiles = profiles.filter((item) => item.id !== id);
  saveProfiles();
  try {
    localStorage.removeItem(stateKey(id));
  } catch {
    // Negeer: het profiel is al uit de lijst verwijderd.
  }
  if (activeProfileId === id) {
    activeProfileId = "";
    try {
      localStorage.removeItem(ACTIVE_PROFILE_KEY);
    } catch {
      // Negeer.
    }
  }
  state = readState();
  return { ok: true };
}

export function exportAllLocalData() {
  return {
    app: "EasyCodey",
    version: 1,
    exportedAt: new Date().toISOString(),
    scope: "local-device",
    profiles: profiles.map((profile) => ({
      ...ownerProfile(profile),
      data: readStateFromKey(stateKey(profile.id))
    }))
  };
}

const NOTICE_KEY = "easycodey.owner.notice.v1";

export function getOwnerNotice() {
  try {
    const raw = localStorage.getItem(NOTICE_KEY);
    if (!raw) return { text: "", updatedAt: 0 };
    const parsed = JSON.parse(raw);
    return {
      text: typeof parsed.text === "string" ? parsed.text.slice(0, 280) : "",
      updatedAt: Number(parsed.updatedAt) || 0
    };
  } catch {
    return { text: "", updatedAt: 0 };
  }
}

export function setOwnerNotice(text) {
  const value = { text: String(text || "").slice(0, 280), updatedAt: Date.now() };
  try {
    if (value.text.trim()) localStorage.setItem(NOTICE_KEY, JSON.stringify(value));
    else localStorage.removeItem(NOTICE_KEY);
  } catch {
    // Negeer: zonder opslag werkt de rest gewoon.
  }
  return value;
}
