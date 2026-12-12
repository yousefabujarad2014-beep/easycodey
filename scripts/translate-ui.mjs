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
  },
  "De eerste 50 projecten zijn gratis.": {
    en: "The first 50 projects are free.",
    fr: "Les 50 premiers projets sont gratuits."
  },
  "Vanaf € 14,99 per jaar": {
    en: "From € 14.99 per year",
    fr: "À partir de 14,99 € par an"
  },
  "De eerste 50 projecten zijn gratis. Met Pro ontgrendel je alle 161 projecten met volledige uitleg, code en stappenplannen.": {
    en: "The first 50 projects are free. With Pro you unlock all 161 projects with full explanations, code and step-by-step plans.",
    fr: "Les 50 premiers projets sont gratuits. Avec Pro, vous débloquez les 161 projets avec des explications complètes, du code et des plans étape par étape."
  },
  "Alle 161 projecten, ook na de eerste 50": {
    en: "All 161 projects, even after the first 50",
    fr: "Les 161 projets, même après les 50 premiers"
  },
  "Je gebruikt nu de gratis versie met de eerste 50 projecten.": {
    en: "You are now using the free version with the first 50 projects.",
    fr: "Vous utilisez désormais la version gratuite avec les 50 premiers projets."
  },
  "De eerste 50 projecten en de offline editor blijven gratis. Pro ontgrendelt de rest en geeft je meer ruimte om te vragen, te proberen en te bouwen.": {
    en: "The first 50 projects and the offline editor remain free. Pro unlocks the rest and gives you more room to ask, try and build.",
    fr: "Les 50 premiers projets et l'éditeur hors ligne restent gratuits. Pro débloque le reste et vous donne plus de place pour poser des questions, essayer et construire."
  },
  "Ook de projecten na de eerste 50, met alle uitleg, code en stappen.": {
    en: "Also the projects after the first 50, with all explanations, code and steps.",
    fr: "Aussi les projets après les 50 premiers, avec toutes les explications, le code et les étapes."
  },
  "Voor 3 personen": {
    en: "For 3 people",
    fr: "Pour 3 personnes"
  },
  "Gebruik dezelfde toegangscode op maximaal 3 toestellen.": {
    en: "Use the same access code on up to 3 devices.",
    fr: "Utilisez le même code d'accès sur 3 appareils maximum."
  },
  "Alle 161 projecten, 1 jaar lang, voor 3 personen.": {
    en: "All 161 projects, for 1 year, for 3 people.",
    fr: "Les 161 projets, pendant 1 an, pour 3 personnes."
  },
  "Alle 161 projecten, voor altijd, voor 3 personen.": {
    en: "All 161 projects, forever, for 3 people.",
    fr: "Les 161 projets, pour toujours, pour 3 personnes."
  },
  "Scan de QR of mail ons voor een code.": {
    en: "Scan the QR code or email us for a code.",
    fr: "Scannez le QR code ou envoyez-nous un email pour un code."
  },
  "De online betaalknop wordt binnenkort toegevoegd. Scan de QR of mail ons voor een persoonlijke toegangscode.": {
    en: "The online payment button will be added soon. Scan the QR code or email us for a personal access code.",
    fr: "Le bouton de paiement en ligne sera bientôt ajouté. Scannez le QR code ou envoyez-nous un email pour un code d'accès personnel."
  },
  "Betaal met je bankapp": {
    en: "Pay with your banking app",
    fr: "Payez avec votre app bancaire"
  },
  "Scan de QR met je bankapp. Bedrag en mededeling staan al klaar.": {
    en: "Scan the QR code with your banking app. The amount and payment reference are already filled in.",
    fr: "Scannez le QR code avec votre app bancaire. Le montant et la communication sont déjà remplis."
  },
  "Betaal-QR voor EasyCodey Pro": {
    en: "Payment QR for EasyCodey Pro",
    fr: "QR de paiement pour EasyCodey Pro"
  },
  "De QR kon niet geladen worden. Mail ons voor een code.": {
    en: "The QR code could not be loaded. Email us for a code.",
    fr: "Le QR code n'a pas pu être chargé. Envoyez-nous un email pour un code."
  },
  "IBAN": {
    en: "IBAN",
    fr: "IBAN"
  },
  "Bedrag": {
    en: "Amount",
    fr: "Montant"
  },
  "Mededeling": {
    en: "Payment reference",
    fr: "Communication"
  },
  "EasyCodey Pro jaar": {
    en: "EasyCodey Pro year",
    fr: "EasyCodey Pro année"
  },
  "EasyCodey Pro levenslang": {
    en: "EasyCodey Pro lifetime",
    fr: "EasyCodey Pro à vie"
  },
  "Na je betaling: mail ons je naam en de mededeling. Je krijgt je toegangscode per e-mail.": {
    en: "After your payment: email us your name and the payment reference. You will receive your access code by email.",
    fr: "Après votre paiement : envoyez-nous votre nom et la communication. Vous recevrez votre code d'accès par email."
  },
  "Een schoolpakket voor je hele school: alle 161 projecten, de AI-coach en het Pro-certificaat. Twee schooljaren lang.": {
    en: "A school package for your entire school: all 161 projects, the AI coach and the Pro certificate. For two school years.",
    fr: "Un forfait scolaire pour toute votre école : les 161 projets, le coach IA et le certificat Pro. Pour deux années scolaires."
  },
  "Onbeperkt aantal leerlingen": {
    en: "Unlimited number of students",
    fr: "Nombre illimité d'élèves"
  },
  "voor 2 schooljaren": {
    en: "for 2 school years",
    fr: "pour 2 années scolaires"
  },
  "Vraag een schoolpakket aan": {
    en: "Request a school package",
    fr: "Demander un forfait scolaire"
  },
  "Ja. Voor scholen is er een schoolpakket van € 199,99 voor 2 schooljaren en een onbeperkt aantal leerlingen. Mail ons voor een offerte op maat.": {
    en: "Yes. For schools there is a school package of € 199.99 for 2 school years and an unlimited number of students. Email us for a custom quote.",
    fr: "Oui. Pour les écoles, il existe un forfait scolaire de 199,99 € pour 2 années scolaires et un nombre illimité d'élèves. Envoyez-nous un email pour un devis sur mesure."
  },
  "Met hoeveel personen kan ik Pro gebruiken?": {
    en: "How many people can use Pro?",
    fr: "Combien de personnes peuvent utiliser Pro ?"
  },
  "Met maximaal 3 personen. Je gebruikt dezelfde toegangscode op maximaal 3 toestellen.": {
    en: "Up to 3 people. You use the same access code on up to 3 devices.",
    fr: "Jusqu'à 3 personnes. Vous utilisez le même code d'accès sur 3 appareils maximum."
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
