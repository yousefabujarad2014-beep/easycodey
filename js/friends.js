/* Vrienden en snelheidsduels.
   Vrienden bewaar je per profiel op dit toestel. Je deelt een korte vriendcode
   of een uitnodigingslink; de ander voegt jou toe met die code. Een duel gebruikt
   dezelfde drie bugs voor iedereen die dezelfde link opent, zodat de uitslag
   eerlijk te vergelijken is. Er is geen server: de app bewaart alleen jouw eigen
   uitslag en vergelijkt die met de code of link die je van je vriend krijgt. */

import { BUG_HUNT } from "./bug-hunt.js";
import * as store from "./store.js";

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const FRIEND_PREFIX = "ECYF";
const FRIEND_LENGTH = 12; // ECYF + 7 tekens + 1 controlegetal
const DUEL_PREFIX = "ECYD";
const STORAGE_PREFIX = "easycodey.friends.v1.";
const MAX_FRIENDS = 50;

function activeKey() {
  const active = store.getActiveProfile();
  return `${STORAGE_PREFIX}${active?.id || "gast"}`;
}

function emptyState() {
  return { code: "", friends: [], duels: {} };
}

function readState() {
  try {
    const raw = localStorage.getItem(activeKey());
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return emptyState();
    return {
      code: typeof parsed.code === "string" ? parsed.code : "",
      friends: Array.isArray(parsed.friends)
        ? parsed.friends
            .filter((friend) => friend && validateFriendCode(friend.code))
            .map((friend) => ({
              code: normalizeFriendCode(friend.code),
              name: String(friend.name || "Vriend").slice(0, 40),
              addedAt: Number(friend.addedAt) || Date.now()
            }))
        : [],
      duels: parsed.duels && typeof parsed.duels === "object" ? parsed.duels : {}
    };
  } catch {
    return emptyState();
  }
}

function writeState(state) {
  try {
    localStorage.setItem(activeKey(), JSON.stringify(state));
  } catch {
    // Zonder opslag werkt het duel nog steeds; de vriendenlijst is dan tijdelijk.
  }
}

function randomBody(length) {
  const values = new Uint32Array(length);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(values);
  else for (let index = 0; index < length; index += 1) values[index] = Math.floor(Math.random() * 0xffffffff);
  let body = "";
  for (let index = 0; index < length; index += 1) body += ALPHABET[values[index] % ALPHABET.length];
  return body;
}

function checksum(body) {
  const sum = [...body].reduce((total, character) => total + ALPHABET.indexOf(character), 0);
  return ALPHABET[sum % ALPHABET.length];
}

export function normalizeFriendCode(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

export function formatFriendCode(value) {
  const raw = normalizeFriendCode(value);
  if (raw.length !== FRIEND_LENGTH) return String(value || "").trim().toUpperCase();
  return `${FRIEND_PREFIX}-${raw.slice(4, 8)}-${raw.slice(8)}`;
}

export function validateFriendCode(value) {
  const raw = normalizeFriendCode(value);
  if (!raw.startsWith(FRIEND_PREFIX) || raw.length !== FRIEND_LENGTH) return "";
  const body = raw.slice(4, 11);
  if (![...raw].every((character) => ALPHABET.includes(character))) return "";
  if (checksum(body) !== raw[11]) return "";
  return formatFriendCode(raw);
}

export function generateFriendCode() {
  const body = randomBody(7);
  return formatFriendCode(`${FRIEND_PREFIX}${body}${checksum(body)}`);
}

export function getMyCode() {
  const state = readState();
  if (validateFriendCode(state.code)) return state.code;
  state.code = generateFriendCode();
  writeState(state);
  return state.code;
}

export function getMyName() {
  return store.getActiveProfile()?.name || "";
}

export function getFriends() {
  return readState().friends.sort((a, b) => a.addedAt - b.addedAt);
}

export function addFriend(input, name = "") {
  if (!store.getActiveProfile()) {
    return { ok: false, error: "Maak eerst een account. Vrienden horen bij je profiel." };
  }
  const code = validateFriendCode(input);
  if (!code) {
    return { ok: false, error: "Die vriendcode klopt niet. Hij begint met ECY-F." };
  }
  if (code === getMyCode()) {
    return { ok: false, error: "Dat is je eigen vriendcode." };
  }

  const state = readState();
  const cleanName = String(name || "").trim().replace(/\s+/g, " ").slice(0, 40);
  const existing = state.friends.find((friend) => friend.code === code);
  if (existing) {
    if (cleanName && existing.name === "Vriend") existing.name = cleanName;
    writeState(state);
    return { ok: true, friend: existing, already: true };
  }
  if (state.friends.length >= MAX_FRIENDS) {
    return { ok: false, error: "Je vriendenlijst is vol." };
  }

  const friend = {
    code,
    name: cleanName || "Vriend",
    addedAt: Date.now()
  };
  state.friends.push(friend);
  writeState(state);
  return { ok: true, friend, already: false };
}

export function removeFriend(code) {
  const wanted = validateFriendCode(code);
  const state = readState();
  const before = state.friends.length;
  state.friends = state.friends.filter((friend) => friend.code !== wanted);
  if (state.friends.length !== before) writeState(state);
  return state.friends.length !== before;
}

export function friendCount() {
  return readState().friends.length;
}

/* ------------------------------ duels ------------------------------ */

function hashSeed(seed) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let result = Math.imul(value ^ (value >>> 15), 1 | value);
    result = (result + Math.imul(result ^ (result >>> 7), 61 | result)) ^ result;
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, random) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

export function makeDuelSeed() {
  return randomBody(6);
}

export function normalizeDuelSeed(value) {
  const raw = String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return /^[A-Z0-9]{6}$/.test(raw) ? raw : "";
}

export function buildDuel(seed, count = 3) {
  const cleanSeed = normalizeDuelSeed(seed);
  if (!cleanSeed) return [];
  const random = mulberry32(hashSeed(`easycodey-duel-${cleanSeed}`));
  const pool = BUG_HUNT.filter((bug) => bug.duel?.options?.length);
  const chosen = shuffle(pool, random).slice(0, Math.max(1, Math.min(count, pool.length)));
  return chosen.map((bug) => {
    const options = bug.duel.options.map((text, index) => ({ text, index }));
    const mixed = shuffle(options, random);
    return {
      bug,
      question: bug.duel.question || "Wat is de fout?",
      options: mixed.map((option) => option.text),
      correctIndex: mixed.findIndex((option) => option.index === 0)
    };
  });
}

export function recordDuel(seed, result) {
  const cleanSeed = normalizeDuelSeed(seed);
  if (!cleanSeed) return null;
  const state = readState();
  const stored = {
    score: Math.max(0, Math.round(Number(result.score) || 0)),
    ms: Math.max(0, Math.round(Number(result.ms) || 0)),
    correct: Math.max(0, Math.round(Number(result.correct) || 0)),
    total: Math.max(0, Math.round(Number(result.total) || 0)),
    at: Date.now()
  };
  state.duels[cleanSeed] = stored;
  writeState(state);
  return stored;
}

export function getDuel(seed) {
  const cleanSeed = normalizeDuelSeed(seed);
  return cleanSeed ? readState().duels[cleanSeed] || null : null;
}

export function recentDuels(limit = 5) {
  return Object.entries(readState().duels)
    .map(([seed, result]) => ({ seed, ...result }))
    .sort((a, b) => b.at - a.at)
    .slice(0, limit);
}

/* Uitslag: ECY-D-ABC123-450-38210 (seed, punten, milliseconden). */
export function resultCode(seed, result) {
  const cleanSeed = normalizeDuelSeed(seed);
  if (!cleanSeed) return "";
  return `${DUEL_PREFIX}-${cleanSeed}-${Math.round(result.score)}-${Math.round(result.ms)}`;
}

export function parseResult(value) {
  const text = String(value || "").trim();
  if (!text) return null;

  const urlMatch = text.match(/#\/duel\/([A-Za-z0-9]{6})(?:\?[^\s#]*\br=(\d{1,4})-(\d{1,8}))?/);
  if (urlMatch) {
    const seed = normalizeDuelSeed(urlMatch[1]);
    if (!seed) return null;
    return {
      seed,
      score: Number(urlMatch[2]) || 0,
      ms: Number(urlMatch[3]) || 0
    };
  }

  /* Een score is hoogstens 600 (drie vragen van 200 punten). Daardoor zijn de
     eerste drie cijfers na de seed altijd de score en de rest de tijd. */
  const raw = text.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const match = raw.match(/^ECYD([A-Z0-9]{6})(\d{1,3})(\d{1,8})$/);
  if (!match) return null;
  return { seed: match[1], score: Number(match[2]), ms: Number(match[3]) };
}

/* -1 = eerste wint, 1 = tweede wint, 0 = gelijk. */
export function compareResults(first, second) {
  if (!first || !second) return 0;
  if (first.score !== second.score) return first.score > second.score ? -1 : 1;
  if (first.ms !== second.ms) return first.ms < second.ms ? -1 : 1;
  return 0;
}

export function formatDuration(ms) {
  const seconds = Math.max(0, Number(ms) || 0) / 1000;
  if (seconds < 60) return `${seconds.toFixed(1).replace(".", ",")} s`;
  const minutes = Math.floor(seconds / 60);
  const rest = Math.round(seconds % 60);
  return `${minutes} min ${String(rest).padStart(2, "0")} s`;
}
