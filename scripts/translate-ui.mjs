/* Vertaalt de vaste app-teksten uit data/ui-sources.json naar Engels en Frans
   en schrijft data/ui-i18n.js. Alleen handmatig draaien:
   node scripts/translate-ui.mjs
   Daarna npm run build en het resultaat committen. */

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const SOURCES = path.join(root, "data", "ui-sources.json");
const CACHE = path.join(process.env.TEMP || process.env.TMP || root, "easycodey-ui-translations-cache.json");
const LANGS = ["en", "fr"];

/* Handmatige verbeteringen voor zinnen die machinaal niet goed uitvallen.
   Deze gaan vóór de automatische vertaling en worden nooit opnieuw vertaald. */
const OVERRIDES = {
  "Je eigen sleutel wordt alleen in deze browser bewaard. Zet de online coach uit als je liever\n        volledig offline werkt. Op een gedeelde computer kun je de sleutel beter via een": {
    en: "Your own key is stored only in this browser. Turn off the online coach if you prefer to\n        work fully offline. On a shared computer, it is better to enter the key via a",
    fr: "Votre propre clé est stockée uniquement dans ce navigateur. Désactivez le coach en ligne si vous préférez\n        travailler entièrement hors ligne. Sur un ordinateur partagé, il vaut mieux saisir la clé via un"
  },
  "in het\n            startmenu of in Spotlight en open de app daar.": {
    en: "in the\n            Start menu or in Spotlight and open the app there.",
    fr: "dans le\n            menu Démarrer ou dans Spotlight et ouvrez-y l'application."
  },
  ". Je hebt geen account\n        en geen sleutel nodig. Alleen je vraag en de context van het project worden verstuurd, nooit je\n        voortgang of je account.": {
    en: ". You do not need an account\n        or a key. Only your question and the project context are sent, never your\n        progress or your account.",
    fr: ". Vous n'avez besoin ni d'un compte\n        ni d'une clé. Seuls votre question et le contexte du projet sont envoyés, jamais votre\n        progression ni votre compte."
  },
  "De APK is alleen voor Android.\n            Op Windows of macOS gebruik je de webapp via de knop hierboven; je hoeft niets te installeren.": {
    en: "The APK is for Android only.\n            On Windows or macOS, use the web app via the button above; you do not need to install anything.",
    fr: "L'APK est réservée à Android.\n            Sous Windows ou macOS, utilisez l'application web via le bouton ci-dessus ; vous n'avez rien à installer."
  },
  "Download de APK": {
    en: "Download the APK",
    fr: "Téléchargez l'APK"
  },
  "Android blokkeert de APK met Play Protect.": {
    en: "Android blocks the APK with Play Protect.",
    fr: "Android bloque l'APK avec Play Protect."
  },
  "Je hebt de APK op de computer gedownload.": {
    en: "You downloaded the APK on the computer.",
    fr: "Vous avez téléchargé l'APK sur l'ordinateur."
  },
  "HTTPS-versleuteling, geen advertenties of trackers. Je voortgang en account blijven op dit apparaat. Dit blokkeert de installatie niet.": {
    en: "HTTPS encryption, no ads or trackers. Your progress and account stay on this device. This does not block the installation.",
    fr: "Chiffrement HTTPS, sans publicité ni traceur. Votre progression et votre compte restent sur cet appareil. Cela n'empêche pas l'installation."
  },
  "Dat is juist goed: de verbinding\n            is veilig. Het blokkeert de installatie niet.": {
    en: "That is actually good: the connection\n            is safe. It does not block the installation.",
    fr: "C'est même bon signe : la connexion\n            est sécurisée. Cela n'empêche pas l'installation."
  },
  "Zet EasyCodey op je computer of telefoon. De app krijgt een eigen icoon, opent in een eigen venster\n        en werkt na de eerste keer ook offline. Je voortgang blijft gewoon bewaard.": {
    en: "Install EasyCodey on your computer or phone. The app gets its own icon and opens in its own window\n        and also works offline after the first time. Your progress is simply saved.",
    fr: "Installez EasyCodey sur votre ordinateur ou votre téléphone. L'application obtient sa propre icône et s'ouvre dans sa propre fenêtre\n        et fonctionne également hors ligne après la première fois. Votre progression est simplement enregistrée."
  },
  "Je naam komt van je profiel. Zonder account staat er": {
    en: "Your name comes from your profile. Without an account it says",
    fr: "Votre nom provient de votre profil. Sans compte, il indique"
  },
  "Een klaspakket voor je hele klas: alle 161 projecten, de AI-coach en het Pro-certificaat. Geen automatische verlenging.": {
    en: "A class package for your entire class: all 161 projects, the AI coach and the Pro certificate. No automatic renewal.",
    fr: "Un forfait classe pour toute votre classe : les 161 projets, le coach IA et le certificat Pro. Pas de renouvellement automatique."
  },
  "Tot 30 leerlingen": {
    en: "Up to 30 students",
    fr: "Jusqu'à 30 élèves"
  },
  "Pro-certificaat voor elke leerling": {
    en: "Pro certificate for every student",
    fr: "Certificat Pro pour chaque élève"
  },
  "Vraag een klaspakket aan": {
    en: "Request a class package",
    fr: "Demander un forfait classe"
  }
};

const PROTECT = [
  "EasyCodey",
  "EasyCoach",
  "Pyodide",
  "WebAssembly",
  "Google Play",
  "Play Protect",
  "Spotlight",
  "WhatsApp",
  "Instagram",
  "Facebook",
  "Chrome",
  "Firefox",
  "Safari",
  "Edge",
  "Android",
  "iPhone",
  "iPad",
  "Windows",
  "macOS",
  "Ko-fi",
  "Belfius",
  "GKCCBEBB",
  "BE69 0638 3621 2278",
  "Python",
  "Tkinter",
  "tkinter",
  "Flask",
  "pygame",
  "localStorage",
  "README",
  "APK",
  "IBAN"
];

const TOKEN = (index) => `ZXQ${index}QZX`;

function protect(text) {
  const parts = [];
  let value = String(text);
  for (const term of PROTECT) {
    value = value.split(term).join(TOKEN(parts.length));
    parts.push(term);
  }
  value = value.replace(/https?:\/\/[^\s)]+/gi, (match) => {
    parts.push(match);
    return TOKEN(parts.length - 1);
  });
  value = value.replace(/\{[^{}\n]{1,80}\}/g, (match) => {
    parts.push(match);
    return TOKEN(parts.length - 1);
  });
  value = value.replace(/\b[A-Za-z_][\w.]*\(\)/g, (match) => {
    parts.push(match);
    return TOKEN(parts.length - 1);
  });
  value = value.replace(/"[^"\n]{1,80}"/g, (match) => {
    parts.push(match);
    return TOKEN(parts.length - 1);
  });
  return {
    value,
    restore(translated) {
      let out = String(translated);
      parts.forEach((part, index) => {
        out = out.split(TOKEN(index)).join(part);
      });
      return out;
    }
  };
}

function loadCache() {
  try {
    return JSON.parse(readFileSync(CACHE, "utf8"));
  } catch {
    return { en: {}, fr: {} };
  }
}

function saveCache(cache) {
  writeFileSync(CACHE, JSON.stringify(cache, null, 2));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestBatch(lang, texts) {
  const params = texts.map((text) => `q=${encodeURIComponent(protect(text).value)}`).join("&");
  const url = `https://translate.googleapis.com/translate_a/t?client=gtx&sl=nl&tl=${lang}&ie=UTF-8&oe=UTF-8&${params}`;
  const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Onverwacht antwoord");
  if (data.length !== texts.length) throw new Error(`Lengte ${data.length} != ${texts.length}`);
  return data.map((item) => (typeof item === "string" ? item : String(item?.translation ?? item?.[0] ?? "")));
}

async function translateAll(lang, sources, cache) {
  const todo = sources.filter((text) => !cache[lang][text]);
  console.log(`${lang}: ${todo.length} van ${sources.length} nog te vertalen`);
  let index = 0;
  let batchNr = 0;
  while (index < todo.length) {
    const batch = [];
    let length = 0;
    while (index + batch.length < todo.length && batch.length < 40) {
      const candidate = todo[index + batch.length];
      const encoded = encodeURIComponent(protect(candidate).value).length + 3;
      if (batch.length && length + encoded > 6200) break;
      length += encoded;
      batch.push(candidate);
    }
    const start = index;
    let attempt = 0;
    for (;;) {
      try {
        const translated = await requestBatch(lang, batch);
        batch.forEach((source, offset) => {
          const clean = protect(source).restore(translated[offset]).trim();
          if (clean) cache[lang][source] = clean;
        });
        break;
      } catch (error) {
        attempt += 1;
        if (attempt >= 6) throw new Error(`Batch ${start} mislukt: ${error.message}`);
        await sleep(1500 * attempt);
      }
    }
    index += batch.length;
    batchNr += 1;
    saveCache(cache);
    if (batchNr % 5 === 0 || index >= todo.length) {
      console.log(`${lang}: ${index}/${todo.length} klaar (${batchNr} batches)`);
    }
    await sleep(180);
  }
}

const sources = JSON.parse(readFileSync(SOURCES, "utf8"));
const cache = loadCache();
cache.en ||= {};
cache.fr ||= {};
for (const [source, values] of Object.entries(OVERRIDES)) {
  if (!sources.includes(source)) continue;
  cache.en[source] = values.en;
  cache.fr[source] = values.fr;
}
for (const lang of LANGS) await translateAll(lang, sources, cache);

const lines = [];
for (const source of sources) {
  const en = cache.en[source];
  const fr = cache.fr[source];
  if (!en || !fr) continue;
  if (en === source && fr === source) continue;
  lines.push(`  ${JSON.stringify(source)}: [${JSON.stringify(en)}, ${JSON.stringify(fr)}]`);
}
const header = `/* Automatisch gegenereerd door scripts/translate-ui.mjs.\n   Niet handmatig aanpassen: draai het script opnieuw voor wijzigingen. */\n\nexport const UI_PAIRS = {\n`;
writeFileSync(path.join(root, "data", "ui-i18n.js"), header + lines.join(",\n") + "\n};\n");
console.log(`${lines.length} UI-vertalingen weggeschreven`);
