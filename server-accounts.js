/* Optionele serveraccounts voor EASYCODEY.
   Alleen actief als ACCOUNTS_ENABLED aan staat. Wachtwoorden worden met scrypt
   gehasht; er staat geen leesbaar wachtwoord in de opslag. */

import crypto from "node:crypto";
import { mkdir, rename, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  normalizeEmail,
  normalizeName,
  normalizePhone,
  phoneKey,
  validateRegistration
} from "./js/validation.js";

const COOKIE_NAME = "easycodey_account";
const SESSION_MAX_AGE = 7 * 24 * 60 * 60 * 1000;
const VERIFY_MAX_AGE = 10 * 60 * 1000;
const MAX_VERIFY_ATTEMPTS = 5;

export function envFlag(value) {
  return /^(1|true|yes|on)$/i.test(String(value ?? "").trim());
}

function hashWithSalt(value, salt) {
  return crypto.scryptSync(String(value), salt, 64).toString("hex");
}

function safeEqualHex(a, b) {
  const left = String(a || "");
  const right = String(b || "");
  if (!/^[0-9a-f]+$/i.test(left) || !/^[0-9a-f]+$/i.test(right)) return false;
  const leftBuffer = Buffer.from(left, "hex");
  const rightBuffer = Buffer.from(right, "hex");
  return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function randomToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString("hex");
}

function publicUser(account) {
  return {
    id: account.id,
    name: account.name,
    email: account.email || "",
    phone: account.phone || "",
    verified: account.verified === true,
    createdAt: account.createdAt || 0
  };
}

export function createAccountStore(options = {}) {
  const dataFile = options.dataFile;
  const webhookUrl = String(options.webhookUrl || "").trim();
  const secureCookies = options.secureCookies === true;
  const logCodes = options.logCodes !== false;
  const accounts = [];
  const sessions = new Map();
  const attempts = new Map();

  try {
    const parsed = JSON.parse(readFileSync(dataFile, "utf8"));
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (!item || typeof item.id !== "string" || typeof item.name !== "string") continue;
        accounts.push({
          id: item.id,
          name: normalizeName(item.name),
          email: normalizeEmail(item.email),
          phone: normalizePhone(item.phone),
          passwordHash: String(item.passwordHash || ""),
          salt: String(item.salt || ""),
          verified: item.verified === true,
          verification:
            item.verification && typeof item.verification === "object"
              ? {
                  codeHash: String(item.verification.codeHash || ""),
                  expiresAt: Number(item.verification.expiresAt) || 0,
                  attempts: Number(item.verification.attempts) || 0
                }
              : null,
          createdAt: Number(item.createdAt) || Date.now(),
          lastLoginAt: Number(item.lastLoginAt) || 0
        });
      }
    }
  } catch {
    // Nog geen accountbestand: een lege server is heel normaal.
  }

  function persist() {
    if (!dataFile) return;
    const directory = path.dirname(dataFile);
    const temporary = `${dataFile}.${process.pid}.tmp`;
    return (async () => {
      await mkdir(directory, { recursive: true });
      await writeFile(temporary, JSON.stringify(accounts, null, 2), { mode: 0o600 });
      await rename(temporary, dataFile);
    })();
  }

  function limited(key, max, windowMs) {
    const now = Date.now();
    const recent = (attempts.get(key) || []).filter((entry) => now - entry < windowMs);
    if (recent.length >= max) {
      attempts.set(key, recent);
      return true;
    }
    recent.push(now);
    attempts.set(key, recent);
    return false;
  }

  function findAccount(payload) {
    const name = normalizeName(payload.name).toLowerCase();
    const email = normalizeEmail(payload.email);
    const phone = phoneKey(payload.phone);
    return accounts.find((account) => {
      if (name && account.name.toLowerCase() === name) return true;
      if (email && account.email && account.email === email) return true;
      if (phone && account.phone && phoneKey(account.phone) === phone) return true;
      return false;
    });
  }

  function sessionAccount(req) {
    const cookies = String(req?.headers?.cookie || "")
      .split(";")
      .map((part) => part.trim().split("="))
      .filter(([key, value]) => key === COOKIE_NAME && value);
    const token = cookies[0]?.[1];
    if (!token) return null;
    const id = sessions.get(token);
    if (!id) return null;
    const account = accounts.find((item) => item.id === id);
    if (!account) {
      sessions.delete(token);
      return null;
    }
    return { token, account };
  }

  function setCookie(res, token, maxAge = SESSION_MAX_AGE) {
    const parts = [
      `${COOKIE_NAME}=${token}`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      `Max-Age=${Math.floor(maxAge / 1000)}`
    ];
    if (secureCookies) parts.push("Secure");
    res?.setHeader?.("Set-Cookie", parts.join("; "));
  }

  function clearCookie(res) {
    const parts = [`${COOKIE_NAME}=`, "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=0"];
    if (secureCookies) parts.push("Secure");
    res?.setHeader?.("Set-Cookie", parts.join("; "));
  }

  async function notifyVerification(account, code) {
    if (!webhookUrl) return;
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "easycodey.verification",
          name: account.name,
          email: account.email,
          phone: account.phone,
          code
        }),
        signal: AbortSignal.timeout(3000)
      });
      if (!response.ok) console.warn("Verificatie-webhook antwoordde met", response.status);
    } catch (error) {
      console.warn("Verificatie-webhook niet bereikbaar:", error.message);
    }
  }

  async function register(payload, res, ip = "unknown") {
    const check = validateRegistration(payload || {});
    if (!check.ok) return { status: 400, body: { error: check.error, field: check.field } };
    if (limited(`register:${ip}`, 10, 10 * 60 * 1000)) {
      return { status: 429, body: { error: "Te veel registraties. Probeer het later opnieuw." } };
    }
    const existing = findAccount(check);
    if (existing && existing.verified) {
      return {
        status: 409,
        body: { error: "Die naam, dat e-mailadres of dat nummer is al geregistreerd." }
      };
    }
    if (existing) {
      // Een niet-bevestigd account mag opnieuw een code aanvragen.
      const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
      existing.verification = {
        codeHash: crypto.createHash("sha256").update(`${code}:${existing.salt}`).digest("hex"),
        expiresAt: Date.now() + VERIFY_MAX_AGE,
        attempts: 0
      };
      await persist();
      const resendToken = randomToken();
      sessions.set(resendToken, existing.id);
      setCookie(res, resendToken, VERIFY_MAX_AGE);
      if (logCodes) console.log(`  Verificatiecode voor ${existing.name}: ${code}`);
      await notifyVerification(existing, code);
      return {
        status: 201,
        body: { ok: true, user: publicUser(existing), needsVerification: true, resent: true }
      };
    }

    const salt = randomToken(16);
    const account = {
      id: `u-${Date.now().toString(36)}-${randomToken(4)}`,
      name: check.name,
      email: check.email,
      phone: check.phone,
      passwordHash: hashWithSalt(String(payload.password || "").trim(), salt),
      salt,
      verified: false,
      verification: null,
      createdAt: Date.now(),
      lastLoginAt: 0
    };
    const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
    account.verification = {
      codeHash: crypto.createHash("sha256").update(`${code}:${salt}`).digest("hex"),
      expiresAt: Date.now() + VERIFY_MAX_AGE,
      attempts: 0
    };
    accounts.push(account);
    await persist();

    const token = randomToken();
    sessions.set(token, account.id);
    setCookie(res, token, VERIFY_MAX_AGE);
    if (logCodes) console.log(`  Verificatiecode voor ${account.name}: ${code}`);
    await notifyVerification(account, code);

    return {
      status: 201,
      body: { ok: true, user: publicUser(account), needsVerification: true }
    };
  }

  async function verify(payload, req, res, ip = "unknown") {
    const session = sessionAccount(req);
    if (!session) {
      return {
        status: 401,
        body: { error: "Log eerst in of maak een account om te bevestigen." }
      };
    }
    const account = session.account;
    if (account.verified) return { status: 200, body: { ok: true, user: publicUser(account) } };
    if (!account.verification || account.verification.expiresAt < Date.now()) {
      return {
        status: 400,
        body: { error: "De code is verlopen. Maak opnieuw een account aan." }
      };
    }
    if (limited(`verify:${ip}`, 20, 10 * 60 * 1000)) {
      return { status: 429, body: { error: "Te veel pogingen. Probeer het later opnieuw." } };
    }

    const code = String(payload?.code ?? "").replace(/\D/g, "").slice(0, 6);
    const expected = crypto
      .createHash("sha256")
      .update(`${code}:${account.salt}`)
      .digest("hex");
    if (code.length !== 6 || !safeEqualHex(expected, account.verification.codeHash)) {
      account.verification.attempts += 1;
      if (account.verification.attempts >= MAX_VERIFY_ATTEMPTS) {
        account.verification.expiresAt = 0;
      }
      await persist();
      return {
        status: 400,
        body: { error: "Klopt deze code? Je hebt nog " + Math.max(0, MAX_VERIFY_ATTEMPTS - account.verification.attempts) + " pogingen." }
      };
    }

    account.verified = true;
    account.verification = null;
    account.lastLoginAt = Date.now();
    await persist();
    setCookie(res, session.token);
    return { status: 200, body: { ok: true, user: publicUser(account) } };
  }

  async function login(payload, req, res, ip = "unknown") {
    const name = normalizeName(payload?.name);
    const password = String(payload?.password ?? "");
    if (!name || !password) {
      return { status: 400, body: { error: "Vul je naam en wachtwoord in." } };
    }
    if (limited(`login:${ip}`, 20, 10 * 60 * 1000)) {
      return { status: 429, body: { error: "Te veel inlogpogingen. Probeer het later opnieuw." } };
    }
    const account = findAccount({ name });
    if (!account || !safeEqualHex(hashWithSalt(password.trim(), account.salt), account.passwordHash)) {
      return { status: 401, body: { error: "Die naam of dat wachtwoord klopt niet." } };
    }
    if (!account.verified) {
      return {
        status: 403,
        body: { error: "Bevestig eerst je account met de verificatiecode.", needsVerification: true }
      };
    }
    account.lastLoginAt = Date.now();
    await persist();
    const token = randomToken();
    sessions.set(token, account.id);
    setCookie(res, token);
    return { status: 200, body: { ok: true, user: publicUser(account) } };
  }

  function logout(req, res) {
    const session = sessionAccount(req);
    if (session) sessions.delete(session.token);
    clearCookie(res);
    return { status: 200, body: { ok: true } };
  }

  function me(req) {
    const session = sessionAccount(req);
    return {
      status: 200,
      body: { ok: true, user: session ? publicUser(session.account) : null }
    };
  }

  return { register, verify, login, logout, me, getAccountCount: () => accounts.length };
}
