import {
  IDEAS,
  CATEGORIES,
  CATEGORY_META,
  LEVELS,
  DURATION_FILTERS,
  durationBucket,
  minutesOf,
  haystackOf,
  uniqueSkills,
  coverFor
} from "./data/index.js";

import * as store from "./js/store.js";
import * as analytics from "./js/analytics.js";
import * as counter from "./js/counter.js";
import {
  escapeHtml as e,
  renderMarkdown,
  cleanCoachReply,
  speechText,
  fetchConfig,
  isAIConfigured,
  aiMode,
  aiModeLabel,
  streamChat,
  offlineReply,
  buildProjectRequest,
  offlineGenerateIdea,
  parseGeneratedIdea,
  guessCategory
} from "./js/ai.js";
import { formatPythonError, explainPythonError } from "./js/python-errors.js";
import * as pro from "./js/pro.js";
import { checkPythonCode } from "./js/code-check.js";
import { BUG_HUNT, findBug, normalizeOutput, outputMatches } from "./js/bug-hunt.js";
import { renderBugBlocks, runBugBlocks } from "./js/bug-runner.js";
import * as friends from "./js/friends.js";
import * as daily from "./js/daily.js";
import * as xp from "./js/xp.js";
import { explainLocally, buildExplainPrompt } from "./js/explain.js";
import { buildQuiz, quizResult, QUIZ_PASS_SCORE } from "./js/quiz.js";
import {
  initI18n,
  getLocale,
  setLocale,
  t,
  tFull,
  LOCALES,
  LOCALE_NAMES
} from "./js/i18n.js";
import { loadContentTranslations, ct, ctSkill, ctCode } from "./js/content-i18n.js";
import { mountBlockEditor } from "./js/block-editor.js";

/* De preview-module is groot. We laden hem pas wanneer iemand een project opent,
   zodat een trage of mislukte download nooit de hele site kan blokkeren. */
let previewsPromise = null;
let bugBlockEditor = null;

function loadPreviews() {
  if (!previewsPromise) {
    previewsPromise = import("./js/previews.js").catch((error) => {
      console.warn("Preview-module niet geladen, code-weergave blijft werken.", error);
      previewsPromise = null;
      return null;
    });
  }
  return previewsPromise;
}

function applyProjectView(view, mode) {
  const isCode = mode === "code";
  view.classList.toggle("is-app", !isCode);
  view.classList.toggle("is-code", isCode);
  view.querySelectorAll("[data-view-tab]").forEach((tab) => {
    const active = tab.dataset.viewTab === mode;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
}

function showCodeFallback(root) {
  const view = root.querySelector?.("[data-project-view]");
  if (!view) return;
  applyProjectView(view, "code");
  const hint = view.querySelector("[data-view-hint]");
  if (hint) hint.textContent = "De demo kon niet laden. Je ziet nu de volledige code.";
  // De previews-module regelt normaal de tabs. Zonder die module blijven de
  // knoppen toch bruikbaar, zodat de code altijd bereikbaar is.
  if (view.dataset.fallbackTabs !== "1") {
    view.dataset.fallbackTabs = "1";
    view.addEventListener("click", (event) => {
      const tab = event.target.closest?.("[data-view-tab]");
      if (!tab) return;
      applyProjectView(view, tab.dataset.viewTab === "code" ? "code" : "app");
    });
  }
}

const LIVE_URL = "https://easycodey.com/";
const APP_VERSION = "v51";
const VOICE_KEY = "easycodey.ai.voice.v1";
const OWNER_CODE_HASH = "j0qwup";
const OWNER_SESSION_KEY = "easycodey.owner.unlocked.v1";
const INSTALL_CONFIRMED_KEY = "easycodey.install.confirmed.v1";
const COUNTER_SNAPSHOT_KEY = "easycodey.counter.snapshots.v2";
const COUNTER_SNAPSHOT_LIMIT = 240;
const COUNTER_SNAPSHOT_GAP = 2 * 60 * 1000;

const app = document.querySelector("#app");
const aiPanel = document.querySelector("#ai-panel");
const aiBackdrop = document.querySelector(".ai-backdrop");
const aiMessagesEl = document.querySelector("#ai-messages");
const aiForm = document.querySelector("#ai-form");
const aiInput = document.querySelector("#ai-input");
const aiSend = document.querySelector("#ai-send");
const aiContextEl = document.querySelector("#ai-context");
const aiVoiceToggle = document.querySelector("#ai-voice-toggle");
const aiMic = document.querySelector("#ai-mic");
const aiSetupEl = document.querySelector("#ai-setup");
const aiStatusEl = document.querySelector("#ai-status");
const settingsModal = document.querySelector("#settings-modal");
const generatorModal = document.querySelector("#generator-modal");
const donateModal = document.querySelector("#donate-modal");
const playgroundModal = document.querySelector("#playground-modal");
const playgroundCode = document.querySelector("#playground-code");
const playgroundOutput = document.querySelector("#playground-output");
const playgroundStatus = document.querySelector("#playground-status");
const playgroundRun = document.querySelector("#playground-run");
const installModal = document.querySelector("#install-modal");
const installHeader = document.querySelector("#install-header");
const installFooter = document.querySelector("#install-footer");
const installNowBtn = document.querySelector("#install-now");
let settingsReturnHash = "#/";

/* Een link in Instellingen brengt je naar een andere pagina. Sluit het paneel
   meteen, ook als de hash toevallig al gelijk was. */
settingsModal?.addEventListener("click", (event) => {
  if (event.target.closest?.('a[href^="#/"]')) closeSettings();
});
const toastEl = document.querySelector("#toast");
const networkBadge = document.querySelector("#network-badge");

let serverConfig = {
  hasServerKey: false,
  model: "",
  accessCodeRequired: false,
  accountsEnabled: false,
  donateUrl: "",
  donateLabel: "",
  donateNote: "",
  donateIban: "",
  donateName: "",
  donateBank: "",
  proMonthCheckoutUrl: "",
  proCheckoutUrl: "",
  proLifetimeCheckoutUrl: "",
  proContactEmail: "yousefabujarad2014@gmail.com",
  proConfirmEndpoint: "",
  paypalClientId: "",
  paypalMonthButtonId: "",
  paypalYearButtonId: "",
  paypalLifetimeButtonId: "",
  paypalDonateButtonId: ""
};
let aiMessages = [];
let aiStreaming = false;
let deferredInstallPrompt = null;
let greetingShown = false;
let currentContext = null;
let voiceReplies = false;
let listening = false;
let speechRecognition = null;
const speakTargets = new WeakMap();
let homeBound = false;
let searchTyped = false;
let searchFeedback = { scores: new Map(), fuzzy: [], suggestions: [] };
let toastTimer = null;
let donateAmount = 5;
let roadCategory = "Alle";
let lastPythonError = null;
let pendingRunContext = null;
let practiceSession = null;
let practiceTimerId = null;
let quizSession = null;
let bugHuntResult = null;
let duelSession = null;
let duelTimerId = null;
/* Python in de browser wordt pas bij gebruik geladen; daarna werkt hij offline. */
let pythonOfflineReady = false;
let lastFocusedElement = null;
let networkTimer = null;
const performanceStats = { domReady: 0, load: 0, lcp: 0 };

const homeState = {
  q: "",
  category: "Alle",
  level: "Alle",
  duration: "alle",
  skills: new Set(),
  hideDone: false,
  sort: "aanbevolen",
  visible: 30
};

const DEFAULT_SORT = ["aanbevolen", "kort", "moeilijk", "az"];

/* ------------------------------ hulpjes ------------------------------ */

function allIdeas() {
  return [...IDEAS, ...store.getCustomIdeas()];
}

function findIdea(id) {
  return allIdeas().find((idea) => idea.id === id) || null;
}

function ideaProgress(idea) {
  const total = idea.steps?.length || 0;
  const progress = store.getProgress(idea.id);
  const done = progress.steps.filter((index) => index < total);
  return {
    total,
    done: done.length,
    pct: total ? Math.round((done.length / total) * 100) : 0,
    isDone: total > 0 && done.length === total,
    updatedAt: progress.updatedAt
  };
}

/* De laatste vijf afgeronde projecten, nieuwste eerst. De mini-quiz wordt
   hieruit opgebouwd, zodat hij echt bij de leerling past. */
function recentCompletedIdeas(limit = 5) {
  return allIdeas()
    .filter((idea) => ideaProgress(idea).isDone)
    .sort((a, b) => (ideaProgress(b).updatedAt || 0) - (ideaProgress(a).updatedAt || 0))
    .slice(0, limit);
}

function currentQuizMilestone(stats = store.getStats(allIdeas())) {
  if (stats.completed < 5) return 0;
  return Math.floor(stats.completed / 5) * 5;
}

function pendingQuizMilestone(stats = store.getStats(allIdeas())) {
  const milestone = currentQuizMilestone(stats);
  if (!milestone) return 0;
  return store.getQuizState().passed.includes(milestone) ? 0 : milestone;
}

function renderQuizBanner(stats = store.getStats(allIdeas())) {
  const milestone = pendingQuizMilestone(stats);
  if (!milestone) return "";
  return `<section class="quiz-banner">
    <span class="quiz-banner-icon" aria-hidden="true">🧠</span>
    <div>
      <strong>${t("Je hebt een mini-quiz verdiend!")}</strong>
      <p>${t("Drie korte vragen over je laatste vijf projecten.")} · ${milestone} ${t("projecten afgerond")}</p>
    </div>
    <a class="btn brand" href="#/quiz?mijlpaal=${milestone}">${t("Start de quiz")} →</a>
  </section>`;
}

function renderProBanner() {
  const status = pro.proStatus();
  if (status.active) return "";
  return `<section class="pro-banner">
    <div class="pro-banner-copy">
      <span class="pro-badge">✦ EasyCodey Pro</span>
      <strong>${t("De eerste 50 projecten zijn gratis.")}</strong>
      <p>${t("Ontgrendel alle 161 projecten, een hogere AI-limiet en een Pro-certificaat.")}</p>
    </div>
    <div class="pro-banner-actions">
      <a class="btn brand" href="#/pro">${t("Bekijk Pro")} →</a>
      <span class="pro-banner-price">${t("Vanaf € 14,99 per jaar")}</span>
    </div>
  </section>`;
}

function codeBlock(code, language = "scratch", meta = {}) {
  const attributes = [
    Number.isInteger(meta.stepIndex) ? `data-step-index="${meta.stepIndex}"` : "",
    meta.ideaId ? `data-idea-id="${e(meta.ideaId)}"` : ""
  ].filter(Boolean).join(" ");
  return `<div class="code-block project-code-only"${attributes ? ` ${attributes}` : ""}>
    <div class="code-head">
      <span class="code-lang">${e(language)}</span>
      <div class="code-tools">
        <button class="code-play" type="button" data-action="play-code">🚀 Voer uit</button>
        <button class="code-copy" type="button" data-action="copy-code">Kopieer</button>
      </div>
    </div>
    <pre><code>${e(ctCode(code))}</code></pre>
  </div>`;
}

function combinedIdeaCode(idea) {
  if (!idea) return "";
  const header = [
    `# ${ct(idea.title)} — EasyCodey`,
    `# ${ct(idea.summary)}`,
    `# ${idea.steps.length} ${t("stappen")} · ${ct(idea.level)} · ${ct(idea.time)}`,
    ""
  ].join("\n");

  const steps = idea.steps.map((step, index) => {
    const title = `# --- ${t("Stap")} ${index + 1}: ${ct(step.title)} ---`;
    return `${title}\n${ctCode(step.code || `# (${t("geen code bij deze stap")})`).trim()}`;
  });

  return `${header}\n${steps.join("\n\n")}\n`;
}

function downloadText(filename, text, type = "text/plain") {
  const blob = new Blob([text], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }
}

/* Delen via de deelknop van de telefoon of computer. Kan dat niet, dan komt
   de tekst op het klembord. Er wordt pas iets verstuurd als de bezoeker zelf
   op "Delen" klikt; de app verstuurt nooit iets vanzelf. */
async function shareMessage({ title, text, url }) {
  const shareUrl = url || LIVE_URL;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: title || "EasyCodey", text, url: shareUrl });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
      // Delen lukte niet (bijvoorbeeld geen app gevonden): val terug op kopiëren.
    }
  }
  const copied = await writeClipboard(`${text}\n\n${shareUrl}`);
  toast(
    copied
      ? "Deeltekst gekopieerd. Plak hem in WhatsApp, e-mail of een bericht."
      : "Delen lukt hier niet. Kopieer de link uit de adresbalk."
  );
}

/* Alleen het aantal projecten, stappen en de serie. Geen naam, geen profiel. */
function shareProgress() {
  const stats = store.getStats(allIdeas());
  const streak = store.getStreak();
  const lines = [
    `Mijn EasyCodey-voortgang: ${stats.completed} van ${stats.total} projecten afgerond (${stats.percent}% van alle stappen).`
  ];
  if (streak.current > 1) lines.push(`Ik ben al ${streak.current} dagen op rij aan het oefenen.`);
  lines.push("Leer gratis Scratch met 161 blokprojecten op EasyCodey.");
  return shareMessage({
    title: "Mijn EasyCodey-voortgang",
    text: lines.join(" "),
    url: `${LIVE_URL}#/voortgang`
  });
}

/* Een diploma delen mag alleen als het echt verdiend is. De naam komt van het
   lokale profiel; zonder account staat er "Scratch-bouwer". */
function shareDiploma(button) {
  const title = button?.dataset.diplomaTitle || "EasyCodey-diploma";
  const id = button?.dataset.diplomaId || "";
  const kind = button?.dataset.diplomaKind || "";
  const active = store.getActiveProfile();
  const name = active?.name?.trim() || "Scratch-bouwer";
  const label = `het diploma "${title}"${id ? ` (${id})` : ""}`;
  const text =
    kind === "owner"
      ? `${name} heeft ${label} ontvangen en is daarmee de oprichter en eigenaar van EasyCodey.`
      : `${name} heeft ${label} van EasyCodey gehaald! Rond zelf 10 Scratch-projecten af en verdien ook een diploma.`;
  return shareMessage({
    title: `EasyCodey-diploma: ${title}`,
    text,
    url: `${LIVE_URL}#/diploma`
  });
}

function toast(message) {
  toastEl.textContent = t(message);
  toastEl.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ------------------------------ netwerk ------------------------------ */

function renderNetworkBadge(online, { announce = false } = {}) {
  if (!networkBadge) return;
  window.clearTimeout(networkTimer);
  if (!online) {
    networkBadge.hidden = false;
    networkBadge.className = "network-badge offline";
    networkBadge.innerHTML =
      '<span aria-hidden="true">⚠</span> Je bent offline. Je werk blijft bewaard en de app blijft werken.';
    return;
  }
  if (!announce) {
    networkBadge.hidden = true;
    return;
  }
  networkBadge.hidden = false;
  networkBadge.className = "network-badge online";
  networkBadge.innerHTML = '<span aria-hidden="true">✅</span> Weer online. Alles werkt weer.';
  networkTimer = window.setTimeout(() => {
    networkBadge.hidden = true;
  }, 4000);
}

function initNetworkStatus() {
  renderNetworkBadge(navigator.onLine !== false);
  window.addEventListener("offline", () => {
    renderNetworkBadge(false);
    updateAIStatus();
  });
  window.addEventListener("online", () => {
    renderNetworkBadge(true, { announce: true });
    toast("Je bent weer online.");
    updateAIStatus();
  });
}

/* ------------------------------ snelheid ------------------------------ */

function measurePerformance() {
  try {
    const navigation = performance.getEntriesByType("navigation")[0];
    if (navigation) {
      performanceStats.domReady = navigation.domContentLoadedEventEnd || 0;
      performanceStats.load = navigation.loadEventEnd || 0;
    }
  } catch {
    // Oudere browsers hebben geen Navigation Timing.
  }
  try {
    if (typeof PerformanceObserver === "function") {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          performanceStats.lcp = Math.max(performanceStats.lcp, entry.startTime || 0);
        }
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
    }
  } catch {
    // LCP is een extraatje, geen voorwaarde.
  }
}

function rememberFocus() {
  lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
}

function restoreFocus() {
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
  lastFocusedElement = null;
}

function visibleModal() {
  return (
    [...document.querySelectorAll(".modal-backdrop")].find(
      (element) => !element.hidden && element.getClientRects().length > 0
    ) || null
  );
}

function trapModalFocus(event) {
  if (event.key !== "Tab") return;
  const modal = visibleModal();
  if (!modal) return;
  const focusable = [
    ...modal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ].filter((element) => !element.hidden && element.getClientRects().length > 0);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function progressRing(percent, size = 62) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.max(0, Math.min(100, percent)) / 100);
  const center = size / 2;
  return `<svg class="progress-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
    <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="var(--line)" stroke-width="6" />
    <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="var(--green)" stroke-width="6"
      stroke-linecap="round" stroke-dasharray="${circumference.toFixed(2)}"
      stroke-dashoffset="${offset.toFixed(2)}"
      transform="rotate(-90 ${center} ${center})" />
  </svg>`;
}

function celebrate() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#1f5eff", "#ff6b4a", "#ffd43b", "#0f9d58", "#a21caf", "#0ea5a4"];
  for (let index = 0; index < 30; index += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.left = `${45 + Math.random() * 10}%`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 460}px`);
    piece.style.setProperty("--dy", `${-80 - Math.random() * 260}px`);
    piece.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
    piece.style.animationDelay = `${Math.random() * 0.12}s`;
    document.body.append(piece);
    window.setTimeout(() => piece.remove(), 1900);
  }
}

function slugify(value) {
  return String(value || "project")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "project";
}

function uniqueIdeaId(title) {
  const base = `eigen-${slugify(title)}`;
  const used = new Set(allIdeas().map((idea) => idea.id));
  if (!used.has(base)) return base;
  let counter = 2;
  while (used.has(`${base}-${counter}`)) counter += 1;
  return `${base}-${counter}`;
}

function nextIdeasFor(idea, limit = 3) {
  const all = allIdeas();
  const valid = (idea.next || [])
    .map((id) => all.find((item) => item.id === id))
    .filter((item) => item && item.id !== idea.id);
  if (valid.length >= limit) return valid.slice(0, limit);

  const sameCategory = all.filter(
    (item) => item.id !== idea.id && item.category === idea.category && !valid.some((v) => v.id === item.id)
  );
  return [...valid, ...sameCategory].slice(0, limit);
}

function emptyState(title, text, actions = "", level = 3) {
  // De 404-route is een volledige pagina en heeft daarom een h1 nodig.
  // Op plekken waar de pagina al een h1 heeft, blijft het een h3.
  const tag = level === 1 ? "h1" : "h3";
  return `<div class="empty-state">
    <div class="big">🐍</div>
    <${tag}>${e(t(title))}</${tag}>
    <p>${e(t(text))}</p>
    ${actions}
  </div>`;
}

function setNav(routeName) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const active = link.dataset.nav === routeName;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function applyTheme(theme) {
  const finalTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = finalTheme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    finalTheme === "dark" ? "#12110f" : "#f7f5ef"
  );
}

function initTheme() {
  const stored = store.getTheme();
  const preferred = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(stored || preferred);
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  store.setTheme(next);
}

/* ------------------------------ talen ------------------------------ */

/* Locale voor datums en getallen: de app blijft Belgisch voor Nederlands. */
function localeTag() {
  const current = getLocale();
  return current === "en" ? "en-US" : current === "fr" ? "fr-FR" : "nl-BE";
}

function syncLanguageUI() {
  const current = getLocale();
  const select = document.querySelector("#cfg-locale");
  if (select) select.value = current;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  const title = document.querySelector('[data-i18n-title]');
  if (title) title.title = t(title.dataset.i18nTitle);
  syncVoiceUI();
}

/* ------------------------------ router ------------------------------ */

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [pathPart, queryPart = ""] = raw.split("?");
  return {
    segments: pathPart.split("/").filter(Boolean),
    params: new URLSearchParams(queryPart)
  };
}

function navigate(hash) {
  if (location.hash === hash) return;
  location.hash = hash;
}

function route() {
  try {
    renderRoute();
  } finally {
    // Na het renderen meten we de paginaweergave. De titel staat dan al klaar.
    window.setTimeout(trackCurrentView, 0);
  }
}

function trackCurrentView() {
  const { segments } = parseRoute();
  let path = "home";
  if (segments[0] === "idee" && segments[1]) path = `idee/${segments[1]}`;
  else if (segments[0] === "leerpad") path = "leerpad";
  else if (segments[0] === "programmeren") path = "programmeren";
  else if (segments[0] === "mijn-ideeen") path = "mijn-ideeen";
  else if (segments[0] === "profiel") path = "profiel";
  else if (segments[0] === "instellingen") path = "instellingen";
  else if (segments[0] === "eigenaar") path = "eigenaar";
  else if (segments[0] === "voortgang") path = "voortgang";
  else if (segments[0] === "oefen") path = "oefen";
  else if (segments[0] === "diploma") path = "diploma";
  else if (segments[0] === "pro") path = "pro";
  else if (segments[0] === "quiz") path = "quiz";
  else if (segments[0] === "bugjacht") path = "bugjacht";
  else if (segments[0] === "vrienden") path = "vrienden";
  else if (segments[0] === "duel") path = "duel";
  else if (segments.length) path = "404";
  analytics.trackView(path, document.title);
}

function renderRoute() {
  if (bugBlockEditor) {
    bugBlockEditor.destroy();
    bugBlockEditor = null;
  }
  syncProfileChatUI();
  syncSecurityBadge();
  showOwnerNotice();
  const { segments, params } = parseRoute();
  // Een lopende dueltimer hoort bij het duelscherm. Bij een andere route stopt hij.
  if (duelTimerId) stopDuelTimer();
  // De AI-coach onthoudt het project waar je naar kijkt. Zo hoef je niet
  // steeds opnieuw uit te leggen waar je mee bezig bent.
  const routeIdeaId = segments[0] === "idee" && segments[1] ? decodeURIComponent(segments[1]) : "";
  currentContext = routeIdeaId ? { ideaId: routeIdeaId } : null;
  renderAIContext();
  window.scrollTo({ top: 0 });

  if (!segments.length) {
    setNav("home");
    renderHome(params);
    return;
  }

  if (segments[0] === "idee" && segments[1]) {
    const ideaId = routeIdeaId;
    setNav("home");
    renderDetail(ideaId);
    if (params.get("play") === "1" && pro.isIdeaUnlocked(findIdea(ideaId))) {
      window.setTimeout(() => playIdea(ideaId), 0);
    }
    return;
  }

  if (segments[0] === "leerpad") {
    setNav("leerpad");
    renderRoadmap(params);
    return;
  }

  if (segments[0] === "programmeren") {
    setNav("programmeren");
    renderEditor(params);
    return;
  }

  if (segments[0] === "mijn-ideeen") {
    setNav("mijn-ideeen");
    renderMyIdeas();
    return;
  }

  if (segments[0] === "profiel") {
    setNav("");
    renderProfile();
    return;
  }

  if (segments[0] === "voortgang") {
    setNav("voortgang");
    renderProgressOverview();
    return;
  }

  if (segments[0] === "oefen") {
    setNav("voortgang");
    renderPractice(params);
    return;
  }

  if (segments[0] === "diploma") {
    setNav("voortgang");
    renderDiploma(params);
    return;
  }

  if (segments[0] === "pro") {
    setNav("pro");
    renderPro(params);
    return;
  }

  if (segments[0] === "quiz") {
    setNav("voortgang");
    renderQuiz(params);
    return;
  }

  if (segments[0] === "bugjacht") {
    setNav("bugjacht");
    renderBugHunt(params);
    return;
  }

  if (segments[0] === "vrienden") {
    setNav("vrienden");
    renderFriends(params);
    return;
  }

  if (segments[0] === "duel") {
    setNav("bugjacht");
    renderDuel(params);
    return;
  }

  if (segments[0] === "instellingen") {
    setNav("");
    renderHome(new URLSearchParams());
    openSettings();
    document.title = t("Instellingen — EasyCodey");
    return;
  }
  if (segments[0] === "eigenaar") {
    setNav("");
    renderOwner();
    return;
  }

  setNav("");
  app.innerHTML = emptyState(
    "Deze pagina bestaat niet",
    "Ga terug naar de projectbibliotheek en kies een project.",
    '<a class="btn" href="#/">Naar alle projecten</a>',
    1
  );
  document.title = t("Niet gevonden — EasyCodey");
}

/* ------------------------------ profiel ------------------------------ */

function profileDate(value) {
  try {
    return new Date(value).toLocaleDateString(localeTag(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  } catch {
    return "";
  }
}

function renderProfile() {
  const active = store.getActiveProfile();
  const profiles = store.getProfiles();
  const stats = store.getStats(allIdeas());
  const initial = active ? active.name.trim().charAt(0).toUpperCase() : "?";

  const profileOptions = profiles
    .map((profile) => `<option value="${e(profile.name)}"></option>`)
    .join("");

  const profileChips = profiles.length
    ? `<div class="profile-quick" aria-label="Kies je account">
        ${profiles
          .map((profile) => {
            const letter = profile.name.trim().charAt(0).toUpperCase();
            return `<button class="profile-chip" type="button" data-action="profile-pick" data-profile-name="${e(profile.name)}">
              <span class="profile-chip-avatar" aria-hidden="true">${e(letter)}</span>
              <span>${e(profile.name)}</span>
            </button>`;
          })
          .join("")}
      </div>`
    : "";

  const activePanel = active
    ? `<section class="panel profile-card profile-player">
        <div class="profile-identity">
          <span class="profile-avatar" aria-hidden="true">${e(initial)}</span>
          <div>
            <p class="profile-kicker">Ingelogd op dit apparaat</p>
            <h2>${e(active.name)}${
              active.isOwner ? ' <span class="owner-badge">Eigenaar</span>' : ""
            }</h2>
            <p class="muted">Account gemaakt op ${e(profileDate(active.createdAt))}</p>
          </div>
        </div>
        <div class="profile-stats">
          <div class="stat"><strong>${stats.completed}</strong><span>projecten afgerond</span></div>
          <div class="stat"><strong>${stats.percent}%</strong><span>totale voortgang</span></div>
        </div>
        <div class="profile-actions">
          ${active.isOwner ? '<a class="btn brand" href="#/eigenaar">⚙ Eigenaarspaneel</a>' : ""}
          ${active.isOwner ? '<a class="btn ghost" href="#/diploma">🎓 Eigenaarsdiploma</a>' : ""}
          <button class="btn ghost" type="button" data-action="profile-logout">Uitloggen</button>
          <button class="btn ghost" type="button" data-action="profile-delete">Account verwijderen</button>
        </div>
        <p class="static-note">
          Je account staat op dit apparaat. Gebruik hieronder een back-up om je voortgang
          naar een ander apparaat te verplaatsen.
        </p>
      </section>
      <section class="panel profile-card profile-chat-card">
        <div class="profile-chat-head">
          <span class="profile-chat-avatar" aria-hidden="true">✦</span>
          <div>
            <p class="profile-kicker">Jouw coach</p>
            <h2>Chat met EasyCoach</h2>
          </div>
        </div>
        <p class="profile-text">
          Stel een vraag over Scratch, je project of een blok dat niet werkt. Je kunt chatten op je
          laptop en op je telefoon, gewoon vanuit de app.
        </p>
        <button class="btn brand profile-chat-button" type="button" data-action="open-ai">
          <span aria-hidden="true">💬</span> Chat met EasyCoach
        </button>
        <p class="profile-chat-hint">Je vindt de chat ook rechtsboven in de app.</p>
      </section>
      <section class="panel profile-card profile-friends-card">
        <div class="profile-chat-head">
          <span class="profile-chat-avatar" aria-hidden="true">⚔️</span>
          <div>
            <p class="profile-kicker">Samen leren</p>
            <h2>Vrienden en duels</h2>
          </div>
        </div>
        <p class="profile-text">
          Voeg vrienden toe met een korte code en daag ze uit voor een duel om de beurt.
          Jullie krijgen dezelfde drie bugs; wie vindt de fout het eerst?
        </p>
        <p class="profile-friends-meta">
          <strong>${friends.friendCount()}</strong> ${t("vrienden")} · ${t("jouw code:")} <code>${e(friends.getMyCode())}</code>
        </p>
        <a class="btn brand profile-chat-button" href="#/vrienden">⚔️ ${t("Naar vrienden")}</a>
      </section>
      ${renderXpCard()}`
    : `<section class="panel profile-card profile-join">
        <div class="profile-card-head">
          <span class="profile-step" aria-hidden="true">1</span>
          <div>
            <h2>Doe mee</h2>
            <p class="profile-text">Al een account? Log snel in.</p>
          </div>
        </div>
        ${profileChips}
        <form class="profile-form" id="profile-login-form">
          <label class="field">
            <span>Naam</span>
            <input id="profile-login-name" type="text" maxlength="40" autocomplete="username" list="profile-names" placeholder="Jouw naam" />
            <datalist id="profile-names">${profileOptions}</datalist>
          </label>
          <label class="field">
            <span>Wachtwoord</span>
            <span class="password-field">
              <input id="profile-login-password" type="password" autocomplete="current-password" placeholder="Jouw wachtwoord" />
              <button class="password-toggle" type="button" data-action="toggle-password" data-target="profile-login-password" aria-label="Toon wachtwoord">Toon</button>
            </span>
          </label>
          <label class="profile-check" id="profile-login-online-wrap" ${serverConfig.accountsEnabled ? "" : "hidden"}>
            <input id="profile-login-online" type="checkbox" />
            <span>Online account op de server</span>
          </label>
          <p class="form-error" id="profile-login-error" role="alert" hidden></p>
          <button class="btn brand btn-block" type="submit">Doe mee →</button>
        </form>
      </section>
      <section class="panel profile-card profile-join profile-join-new">
        <div class="profile-card-head">
          <span class="profile-step gold" aria-hidden="true">2</span>
          <div>
            <h2>Nieuw account</h2>
            <p class="profile-text">Naam, wachtwoord en e-mail of telefoon. Klaar.</p>
          </div>
        </div>
        <form class="profile-form" id="profile-register-form">
          <label class="field">
            <span>Naam</span>
            <input id="profile-register-name" type="text" maxlength="40" autocomplete="nickname" placeholder="Bijv. Yousef" />
          </label>
          <label class="field">
            <span>Wachtwoord</span>
            <span class="password-field">
              <input id="profile-register-password" type="password" autocomplete="new-password" placeholder="Minstens 8 tekens, letters en cijfers" />
              <button class="password-toggle" type="button" data-action="toggle-password" data-target="profile-register-password" aria-label="Toon wachtwoord">Toon</button>
            </span>
          </label>
          <label class="field">
            <span>E-mailadres <span class="field-optional">of telefoon</span></span>
            <input id="profile-register-email" type="email" maxlength="160" autocomplete="email" placeholder="naam@voorbeeld.be" />
          </label>
          <label class="field">
            <span>Telefoonnummer <span class="field-optional">of e-mail</span></span>
            <input id="profile-register-phone" type="tel" maxlength="40" autocomplete="tel" placeholder="+32 466 47 66 52" />
          </label>
          <p class="field-hint">Minstens 8 tekens met letters en cijfers. Vul een e-mailadres óf een telefoonnummer in — bij voorkeur beide.</p>
          <label class="profile-check" id="profile-register-online-wrap" ${serverConfig.accountsEnabled ? "" : "hidden"}>
            <input id="profile-register-online" type="checkbox" />
            <span>Online account op de server (met verificatiecode)</span>
          </label>
          <label class="profile-check">
            <input id="profile-register-copy" type="checkbox" checked />
            <span>Neem mijn huidige voortgang mee</span>
          </label>
          <p class="form-error" id="profile-register-error" role="alert" hidden></p>
          <button class="btn brand btn-block" type="submit">Maak mijn account</button>
        </form>
        <form class="profile-form" id="profile-verify-form" hidden>
          <label class="field">
            <span>Verificatiecode</span>
            <input id="profile-verify-code" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="6 cijfers" />
          </label>
          <p class="field-hint">Je ziet de code zodra je account klaar is. Daarna kun je meteen verder.</p>
          <p class="form-error" id="profile-verify-error" role="alert" hidden></p>
          <button class="btn brand btn-block" type="submit">Bevestig mijn account</button>
        </form>
      </section>`;

  app.innerHTML = `
    <section class="profile-hero ${active ? "profile-hero-in" : ""}">
      <div class="profile-hero-copy">
        <p class="eyebrow">${active ? "Welkom terug" : "Doe mee"}</p>
        <h1>${active ? `Hoi, ${e(active.name)}.` : "Doe mee met EasyCodey."}</h1>
        <p class="static-lead">
          ${
            active
              ? "Je voortgang, eigen projecten en editor-code staan klaar. Je coach is één tik weg."
              : "Kies een naam, een sterk wachtwoord en een e-mailadres of telefoonnummer. Je voortgang blijft op dit apparaat."
          }
        </p>
        <div class="profile-hero-points">
          <span>✓ E-mail of telefoon nodig</span>
          <span>✓ Eigen voortgang</span>
          <span>✓ Chat met je coach</span>
        </div>
      </div>
      <div class="profile-hero-badge" aria-hidden="true">
        <span class="profile-hero-avatar">${active ? e(initial) : "E"}</span>
        <span class="profile-hero-spark">✦</span>
      </div>
    </section>

    <div class="profile-grid">
      ${activePanel}
    </div>

    <section class="panel profile-backup">
      <h2>Back-up en verhuizen</h2>
      <p class="profile-text">
        Download je voortgang als bestand en zet hem op een ander apparaat weer terug.
        Zo verhuis je je lokale profiel en voortgang naar een ander apparaat.
      </p>
      <div class="profile-actions">
        <button class="btn ghost" type="button" data-action="profile-backup">⤓ Back-up downloaden</button>
        <button class="btn ghost" type="button" data-action="profile-restore">⤒ Back-up herstellen</button>
        <input id="profile-restore-file" type="file" accept="application/json,.json" hidden />
      </div>
      <p class="static-note">
        Je gegevens worden alleen in deze browser opgeslagen. Je wachtwoord houdt accounts uit elkaar,
        maar is geen sterke beveiliging tegen iemand die toegang heeft tot dit apparaat.
      </p>
    </section>

    <section class="panel profile-privacy">
      <h2>Privacy en statistieken</h2>
      <p class="profile-text">
        EasyCodey bewaart je voortgang lokaal. Alleen anonieme getallen worden geteld: bezoeken,
        unieke bezoekers, installaties, actieve apps en APK-downloads. Geen cookies, geen namen
        en geen profielgegevens in de tellers.
      </p>
      <label class="profile-check">
        <input id="profile-analytics-toggle" type="checkbox" ${analytics.isAnalyticsOptOut() ? "" : "checked"} />
        <span>Deel anonieme cijfers vanaf dit toestel</span>
      </label>
      <p class="static-note">
        De keuze geldt alleen voor dit toestel en je kunt hem altijd wijzigen.
      </p>
    </section>
  `;

  document.title = t("Mijn profiel — EasyCodey");
}

/* ------------------------------ eigenaar / beheer ------------------------------ */

function ownerHash(value) {
  const text = `easycodey-owner:${value}`;
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function isOwnerUnlocked() {
  try {
    const flag = sessionStorage.getItem(OWNER_SESSION_KEY);
    if (flag === "1") return true;
    if (flag === "0") return false;
  } catch {
    // Zonder sessieopslag valt de app terug op het actieve account.
  }
  return store.isActiveProfileOwner();
}

function setOwnerUnlocked(value) {
  try {
    // "0" betekent: bewust vergrendeld in deze sessie, ook al ben je de eigenaar.
    sessionStorage.setItem(OWNER_SESSION_KEY, value ? "1" : "0");
  } catch {
    // Zonder sessieopslag blijft het paneel tot de volgende klik ontgrendeld.
  }
  // Dit toestel is van de eigenaar. Bezoeken hiervan tellen niet mee.
  if (value) counter.markOwnerDevice();
}

function ownerDate(value) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString(localeTag(), {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "—";
  }
}

function renderOwner() {
  if (!isOwnerUnlocked()) {
    app.innerHTML = `
      <section class="owner-gate">
        <p class="eyebrow">Beheer</p>
        <h1>Alleen voor de eigenaar</h1>
        <p class="static-lead">
          Vul je <strong>eigenaarscode</strong> of je <strong>eigenaars-wachtwoord</strong> in om het
          beheer te openen.
        </p>
        <form class="owner-unlock" id="owner-unlock-form">
          <label class="field">
            <span>Eigenaarscode of wachtwoord</span>
            <input id="owner-code" type="password" autocomplete="off" placeholder="Code of wachtwoord" />
          </label>
          <p class="form-error" id="owner-unlock-error" role="alert" hidden></p>
          <button class="btn brand btn-block" type="submit">Ontgrendel beheer</button>
        </form>
        <p class="static-note">
          Let op: dit is een lokale toegangspoort, geen serverbeveiliging. Deel je code niet.
        </p>
        <p class="static-note">
          Ben je de eigenaar? Log dan in met je account op <a href="#/profiel">👤 Mijn profiel</a>
          (naam <strong>Yousef Abujarad</strong> + je wachtwoord). Daarna opent dit paneel automatisch,
          zonder code.
        </p>
      </section>
    `;
    document.title = t("Beheer — EasyCodey");
    return;
  }

  const profiles = store.getOwnerProfiles();
  const notice = store.getOwnerNotice();
  const totals = profiles.reduce(
    (sum, profile) => ({
      started: sum.started + profile.projectsStarted,
      completed: sum.completed + profile.projectsCompleted,
      steps: sum.steps + profile.stepsDone,
      ideas: sum.ideas + profile.customIdeas
    }),
    { started: 0, completed: 0, steps: 0, ideas: 0 }
  );

  const rows = profiles.length
    ? profiles
        .map(
          (profile) => `<tr>
            <td>
              <strong>${e(profile.name)}</strong>${profile.isOwner ? ' <span class="owner-badge">Eigenaar</span>' : ""}
              <span class="owner-sub">${profile.contact ? e(profile.contact) : "Geen contact opgegeven"}</span>
            </td>
            <td>${e(ownerDate(profile.createdAt))}</td>
            <td>${e(ownerDate(profile.lastLoginAt))}</td>
            <td>${profile.projectsStarted} gestart · ${profile.projectsCompleted} af</td>
            <td class="owner-row-actions">
              <button class="btn ghost tiny" type="button" data-action="owner-reset" data-profile-id="${e(profile.id)}">Voortgang wissen</button>
              <button class="btn ghost tiny owner-danger" type="button" data-action="owner-delete" data-profile-id="${e(profile.id)}">Verwijderen</button>
            </td>
          </tr>`
        )
        .join("")
    : `<tr><td colspan="5" class="owner-empty">Nog geen profielen op dit apparaat.</td></tr>`;

  app.innerHTML = `
    <section class="owner-hero">
      <div>
        <p class="eyebrow">Beheer</p>
        <h1>Eigenaarsoverzicht</h1>
        <p class="static-lead">
          Je ziet hier de profielen die op <strong>dit apparaat</strong> zijn gemaakt. ${
            serverConfig.accountsEnabled
              ? "Online accounts staan op de server; dit overzicht toont hun lokale spiegelprofielen."
              : "Er is geen server: andere telefoons en computers hebben hun eigen lokale opslag."
          }
        </p>
      </div>
      <div class="profile-actions">
        <a class="btn brand" href="#/diploma">🎓 Eigenaarsdiploma</a>
        <button class="btn ghost" type="button" data-action="owner-lock">Vergrendelen</button>
      </div>
    </section>

    <div class="owner-stats">
      <div class="owner-stat"><strong>${profiles.length}</strong><span>profielen op dit apparaat</span></div>
      <div class="owner-stat"><strong>${totals.started}</strong><span>projecten gestart</span></div>
      <div class="owner-stat"><strong>${totals.completed}</strong><span>projecten afgerond</span></div>
      <div class="owner-stat"><strong>${totals.steps}</strong><span>stappen gedaan</span></div>
      <div class="owner-stat"><strong>${totals.ideas}</strong><span>eigen ideeën</span></div>
    </div>

    <section class="panel owner-panel">
      <h2>Profielen</h2>
      <div class="owner-table-wrap">
        <table class="owner-table">
          <thead>
            <tr><th>Naam en contact</th><th>Gemaakt</th><th>Laatst actief</th><th>Voortgang</th><th>Acties</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="static-note">
        Wachtwoorden zijn nooit zichtbaar. Contactgegevens worden alleen lokaal bewaard en niet verstuurd.
      </p>
    </section>

    <section class="panel owner-panel">
      <h2>Mededeling voor gebruikers</h2>
      <p class="profile-text">
        Deze tekst verschijnt bovenaan de app op dit apparaat. Handig voor een korte uitleg, een
        pauzemelding of een mededeling over onderhoud.
      </p>
      <form class="owner-notice-form" id="owner-notice-form">
        <label class="field">
          <span>Bericht</span>
          <textarea id="owner-notice-text" rows="3" maxlength="280" placeholder="Bijv. Vandaag werken we aan de nieuwe projecten.">${e(notice.text)}</textarea>
        </label>
        <div class="profile-actions">
          <button class="btn brand" type="submit">Mededeling opslaan</button>
          <button class="btn ghost" type="button" data-action="owner-notice-clear">Wissen</button>
        </div>
      </form>
    </section>

    <section class="panel owner-panel owner-insights">
      <h2>Inzicht en updates</h2>
      <p class="profile-text">
        Bezoekcijfers, populairste projecten en de versie die mensen gebruiken. De meting is
        cookieloos en anoniem: geen namen, geen e-mail, geen profielen.
      </p>
      <div class="owner-stats owner-status" data-owner-status>
        <div class="owner-stat"><strong data-status="version">${e(APP_VERSION)}</strong><span>app-versie</span></div>
        <div class="owner-stat"><strong data-status="sw">…</strong><span>service worker</span></div>
        <div class="owner-stat"><strong data-status="cache">…</strong><span>offline bestanden</span></div>
        <div class="owner-stat"><strong data-status="storage">…</strong><span>opslag gebruikt</span></div>
        <div class="owner-stat"><strong data-status="speed">…</strong><span>starttijd</span></div>
        <div class="owner-stat"><strong data-status="update">…</strong><span>laatste update</span></div>
      </div>
      <div class="owner-counter">
        <h3>Bezoekcijfers</h3>
        <p class="profile-text">
          Deze cijfers komen van de ingebouwde, anonieme teller. Geen cookies, geen namen en geen
          account nodig.
        </p>
        <div class="owner-stats owner-counter-grid" data-counter-totals>
          <div class="owner-stat"><strong data-counter="active">…</strong><span>actieve apps vandaag</span></div>
          <div class="owner-stat"><strong data-counter="unique">…</strong><span>unieke bezoekers</span></div>
          <div class="owner-stat"><strong data-counter="visits">…</strong><span>bezoeken</span></div>
          <div class="owner-stat"><strong data-counter="installs">…</strong><span>unieke installaties</span></div>
          <div class="owner-stat"><strong data-counter="downloads">…</strong><span>APK-downloads</span></div>
        </div>
        <div class="profile-actions">
          <button class="btn ghost" type="button" data-action="owner-counter-refresh">Cijfers verversen</button>
        </div>
        <div class="owner-trends" data-counter-trends hidden>
          <h4>Verloop</h4>
          <div class="owner-trend-list">
            <div><span>Vandaag</span><strong data-trend="today">—</strong></div>
            <div><span>Sinds 7 dagen</span><strong data-trend="week">—</strong></div>
            <div><span>Sinds je vorige bezoek</span><strong data-trend="previous">—</strong></div>
          </div>
          <p class="static-note" data-trend-note></p>
        </div>
        <p class="static-note" data-counter-note>
          Actieve apps = toestellen die EasyCodey vandaag gebruikten. Unieke bezoekers =
          één per toestel/browser, geen echte personen. Bezoeken = nieuwe sessies. Unieke installaties
          = toestellen waarop de app als app start, ook zonder account. APK-downloads = klikken op de
          downloadknop. Jouw eigen toestel telt niet mee.
        </p>
      </div>

      <div class="owner-analytics">
        <h3>Meting</h3>
        <p class="profile-text" data-analytics-state>Meting wordt gecontroleerd…</p>
        <label class="profile-check">
          <input id="owner-analytics-toggle" type="checkbox" />
          <span>Deel anonieme cijfers vanaf dit toestel</span>
        </label>
        <p class="static-note">
          EasyCodey gebruikt alleen de ingebouwde, anonieme teller. Er is geen account, sitecode of
          externe meetdienst nodig. Jouw eigen toestel telt nooit mee.
        </p>
      </div>
    </section>

    <section class="panel owner-panel">
      <h2>Pro-codes</h2>
      <p class="profile-text">
        Genereer toegangscodes voor EasyCodey Pro. Deze codes werken in de app (formaat + controle).
        Er is nog geen server die bijhoudt of een code al gebruikt is, dus bewaar ze zelf veilig.
      </p>
      <div class="profile-actions">
        <button class="btn brand" type="button" data-action="owner-codes-month">Maak 10 maandcodes</button>
        <button class="btn ghost" type="button" data-action="owner-codes-year">Maak 10 jaarcodes</button>
        <button class="btn ghost" type="button" data-action="owner-codes-life">Maak 10 levenslangcodes</button>
        <button class="btn ghost" type="button" data-action="owner-codes-copy">Kopieer codes</button>
      </div>
      <label class="field" style="margin-top:14px;">
        <span>Gegenereerde codes</span>
        <textarea id="owner-codes-output" rows="8" readonly placeholder="Klik op een knop om codes te maken."></textarea>
      </label>
      <p class="static-note">Tip: geef elke klant een andere code en noteer aan wie je hem gaf.</p>
    </section>

    <section class="panel owner-panel">
      <h2>Gegevens van dit apparaat</h2>
      <p class="profile-text">
        Download een bestand met alle lokale profielen en hun voortgang. Bewaar het veilig; het bevat
        dezelfde gegevens als de back-up per profiel.
      </p>
      <div class="profile-actions">
        <button class="btn ghost" type="button" data-action="owner-export">⤓ Alles downloaden</button>
      </div>
      <p class="static-note">
        Wil je álle klanten van álle toestellen zien? Dat kan alleen met een echte server en database.
        EasyCodey bewaart alles lokaal. Alleen de anonieme cijfers — unieke bezoekers, bezoeken,
        unieke installaties, actieve apps en APK-downloads — gaan naar de ingebouwde teller.
      </p>
    </section>
  `;

  document.title = t("Beheer — EasyCodey");
  loadOwnerStatus();
  loadOwnerCounter();
}

function readCounterSnapshots() {
  try {
    const list = JSON.parse(localStorage.getItem(COUNTER_SNAPSHOT_KEY) || "[]");
    return Array.isArray(list)
      ? list.filter((item) => item && Number.isFinite(item.t))
      : [];
  } catch {
    return [];
  }
}

function writeCounterSnapshots(list) {
  try {
    localStorage.setItem(
      COUNTER_SNAPSHOT_KEY,
      JSON.stringify(list.slice(-COUNTER_SNAPSHOT_LIMIT))
    );
  } catch {
    // Zonder opslag blijven de totalen gewoon werken.
  }
}

function snapshotValue(snapshot, key) {
  const value = snapshot?.[key];
  return Number.isFinite(value) ? value : null;
}

function trendDelta(current, base) {
  if (!Number.isFinite(current) || !Number.isFinite(base)) return null;
  const diff = current - base;
  return diff >= 0 ? diff : null;
}

function trendText(totals, base) {
  if (!base) return "—";
  const parts = [];
  const add = (key, singular, plural) => {
    const diff = trendDelta(totals[key], snapshotValue(base, key));
    if (diff === null) return;
    parts.push(`+${new Intl.NumberFormat(localeTag()).format(diff)} ${diff === 1 ? singular : plural}`);
  };
  add("unique", "unieke bezoeker", "unieke bezoekers");
  add("visits", "bezoek", "bezoeken");
  add("installs", "installatie", "installaties");
  add("downloads", "download", "downloads");
  return parts.length ? parts.join(" · ") : "—";
}

function renderCounterTrends(totals, snapshots, now) {
  const wrap = document.querySelector("[data-counter-trends]");
  if (!wrap) return;

  const previous = snapshots.length ? snapshots[snapshots.length - 1] : null;
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const todayBase = snapshots.find((item) => item.t >= startOfToday.getTime()) || null;
  const weekBase = snapshots.find((item) => item.t >= now - 7 * 24 * 60 * 60 * 1000) || null;

  const put = (name, base) => {
    const el = wrap.querySelector(`[data-trend="${name}"]`);
    if (el) el.textContent = trendText(totals, base);
  };
  put("today", todayBase);
  put("week", weekBase);
  put("previous", previous);
  wrap.hidden = false;

  const note = wrap.querySelector("[data-trend-note]");
  if (note) {
    note.textContent = snapshots.length
      ? "De vergelijking groeit terwijl je het paneel vaker opent. Alleen op dit toestel bewaard."
      : "Nog geen vergelijking. Open het paneel later opnieuw om het verschil te zien.";
  }
}

async function loadOwnerCounter() {
  const grid = document.querySelector("[data-counter-totals]");
  if (!grid) return;
  const note = document.querySelector("[data-counter-note]");

  const put = (name, value) => {
    const el = grid.querySelector(`[data-counter="${name}"]`);
    if (!el) return;
    el.textContent =
      value === null ? "—" : new Intl.NumberFormat(localeTag()).format(value);
  };
  const paint = (values) => {
    put("active", values.active);
    put("visits", values.visits);
    put("unique", values.unique);
    put("installs", values.installs);
    put("downloads", values.downloads);
  };

  // Eerst de cijfers van de vorige keer. Zo staat er meteen een echt getal en
  // nooit een leeg streepje terwijl de teller antwoordt.
  const cached = counter.getCachedTotals();
  if (cached.available) paint(cached);

  const totals = await counter.getTotals();
  const now = Date.now();
  const snapshots = readCounterSnapshots();
  renderCounterTrends(totals, snapshots, now);
  paint(totals);

  // Bewaar af en toe een momentopname. Zo zie je later het verschil zonder
  // extra gegevens naar buiten te sturen.
  const previous = snapshots.length ? snapshots[snapshots.length - 1] : null;
  if (totals.available && (!previous || now - previous.t >= COUNTER_SNAPSHOT_GAP)) {
    snapshots.push({
      t: now,
      unique: totals.unique,
      visits: totals.visits,
      installs: totals.installs,
      downloads: totals.downloads
    });
    writeCounterSnapshots(snapshots);
  }

  if (note) {
    if (totals.live) {
      const checked = new Date(now).toLocaleTimeString(localeTag(), {
        hour: "2-digit",
        minute: "2-digit"
      });
      const allZero = ["active", "visits", "unique", "installs", "downloads"].every(
        (name) => !Number.isFinite(totals[name]) || totals[name] === 0
      );
      note.textContent = allZero
        ? `De teller antwoordt correct (gecontroleerd om ${checked}). Alle cijfers staan op 0 omdat er nog geen bezoek is dat meetelt. Jouw eigen toestel, tests en ontwikkelcomputer worden nooit meegeteld. Echte bezoekers van andere toestellen verschijnen hier automatisch.`
        : `Actieve apps = toestellen die de app vandaag gebruikten. Unieke bezoekers = één per toestel/browser, geen echte personen. Bezoeken = nieuwe sessies. Unieke installaties = toestellen waarop de app als app start, ook zonder account. APK-downloads = klikken op de downloadknop. Jouw eigen toestel telt niet mee. Laatst gecontroleerd om ${checked}.`;
    } else if (totals.answered > 0) {
      // Vier van de vijf tellers antwoordden wel. Dat is geen storing: laat
      // zien wat er net is opgehaald en probeer het bij de volgende ronde weer.
      const checked = new Date(now).toLocaleTimeString(localeTag(), {
        hour: "2-digit",
        minute: "2-digit"
      });
      const allZero = ["active", "visits", "unique", "installs", "downloads"].every(
        (name) => !Number.isFinite(totals[name]) || totals[name] === 0
      );
      note.textContent = allZero
        ? `De teller antwoordt (gecontroleerd om ${checked}). Alle cijfers staan op 0 omdat er nog geen bezoek is dat meetelt. Jouw eigen toestel, tests en ontwikkelcomputer worden nooit meegeteld. Eén losse teller kon net niet antwoorden; bij de volgende verversing probeert de app het opnieuw.`
        : `De teller antwoordt, maar niet alle vijf cijfers kwamen net binnen. De getallen hierboven zijn deels vers en deels het laatst bekende cijfer. Probeer het zo opnieuw met de knop hierboven.`;
    } else if (totals.available) {
      const when = totals.at
        ? new Date(totals.at).toLocaleString(localeTag(), {
            day: "2-digit",
            month: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
          })
        : "";
      note.textContent = `De teller antwoordt even niet. Dit zijn de laatst bekende cijfers${
        when ? ` van ${when}` : ""
      }. Probeer het zo opnieuw met de knop hierboven.`;
    } else {
      note.textContent =
        "De teller is nu niet bereikbaar. Probeer het later opnieuw met de knop hierboven.";
    }
  }
}

function updateOwnerAnalyticsUI() {
  const info = analytics.analyticsInfo();
  const stateEl = document.querySelector("[data-analytics-state]");
  const toggle = document.querySelector("#owner-analytics-toggle");

  if (toggle) toggle.checked = !info.optOut;
  if (stateEl) {
    if (info.optOut) {
      stateEl.innerHTML =
        "De anonieme teller staat <strong>uit</strong> op dit toestel. Zet het vinkje aan om weer mee te tellen.";
    } else {
      stateEl.innerHTML =
        "De anonieme teller staat <strong>aan</strong>. Er gaan alleen getallen heen en weer: geen namen, geen e-mail en geen profielen.";
    }
  }
}

async function loadOwnerStatus() {
  const grid = document.querySelector("[data-owner-status]");
  if (!grid) return;
  const set = (name, text) => {
    const el = grid.querySelector(`[data-status="${name}"]`);
    if (el) el.textContent = text;
  };

  const hasSW = "serviceWorker" in navigator;
  const controlled = hasSW && Boolean(navigator.serviceWorker.controller);
  set("sw", !hasSW ? "niet" : controlled ? "actief" : "start…");

  let cached = 0;
  if ("caches" in window) {
    try {
      for (const key of await caches.keys()) {
        const cache = await caches.open(key);
        cached += (await cache.keys()).length;
      }
    } catch {
      cached = 0;
    }
  }
  set("cache", String(cached));

  if (navigator.storage?.estimate) {
    try {
      const { usage } = await navigator.storage.estimate();
      const mb = Number(usage) / (1024 * 1024);
      set("storage", mb >= 0.1 ? `${mb.toFixed(1)} MB` : "0 MB");
    } catch {
      set("storage", "—");
    }
  } else {
    set("storage", "—");
  }

  const last = analytics.getLastUpdate();
  set(
    "update",
    last.at
      ? new Date(last.at).toLocaleDateString(localeTag(), { day: "2-digit", month: "2-digit" })
      : "—"
  );

  const speed = performanceStats.lcp || performanceStats.load || performanceStats.domReady;
  set("speed", speed > 0 ? `${Math.round(speed)} ms` : "—");

  updateOwnerAnalyticsUI();
}

function handleOwnerUnlock() {
  const code = document.querySelector("#owner-code")?.value || "";
  // De eigenaarscode én het eigenaars-wachtwoord openen het beheer. Zo werkt
  // het ook als iemand het paneel vergrendelt en daarna zijn wachtwoord intypt.
  const valid = ownerHash(code) === OWNER_CODE_HASH || store.isOwnerPassword(code);
  if (!valid) {
    showProfileError(
      "owner-unlock-error",
      "Die code of dat wachtwoord klopt niet. Probeer opnieuw."
    );
    return;
  }
  setOwnerUnlocked(true);
  renderOwner();
}

function showOwnerNotice() {
  const notice = store.getOwnerNotice();
  const existing = document.querySelector("#owner-notice-banner");
  if (existing) existing.remove();
  if (!notice.text.trim()) return;

  let dismissed = "";
  try {
    dismissed = localStorage.getItem("easycodey.owner.notice.dismissed.v1") || "";
  } catch {
    dismissed = "";
  }
  if (dismissed === String(notice.updatedAt)) return;

  const banner = document.createElement("div");
  banner.id = "owner-notice-banner";
  banner.className = "owner-notice-banner";
  banner.setAttribute("role", "status");
  banner.innerHTML = `<span>${e(notice.text)}</span><button type="button" aria-label="Mededeling sluiten" data-action="owner-notice-dismiss">✕</button>`;
  app.before(banner);
}

function ownerExportAll() {
  const payload = store.exportAllLocalData();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `easycodey-lokaal-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast("Lokale gegevens gedownload.");
}

function showProfileError(id, message) {
  const element = document.getElementById(id);
  if (!element) return;
  element.textContent = message;
  element.hidden = false;
  element.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
  const form = element.closest("form");
  const input = form?.querySelector("input:not([type=checkbox])");
  input?.focus?.({ preventScroll: true });
}

function syncAccountOptions() {
  const visible = serverConfig.accountsEnabled === true;
  for (const id of ["profile-login-online-wrap", "profile-register-online-wrap"]) {
    const element = document.querySelector(`#${id}`);
    if (element) element.hidden = !visible;
  }
}

function syncProfileChatUI() {
  const active = store.getActiveProfile();
  const name = active ? active.name : "";
  const show = Boolean(active);
  const fab = document.querySelector("#chat-fab");
  const footerChat = document.querySelector("#chat-footer");
  const footerSep = document.querySelector("#chat-footer-sep");
  const dot = document.querySelector("#profile-dot");

  [fab, footerChat, footerSep, dot].forEach((element) => {
    if (element) element.hidden = !show;
  });

  if (fab) {
    fab.setAttribute("aria-label", show ? `Chat met EasyCoach — ${name}` : "Chat met EasyCoach");
  }

  const profileLink = document.querySelector('.header-tools a[href$="#/profiel"]');
  if (profileLink) {
    profileLink.setAttribute("title", show ? `Mijn profiel — ${name}` : "Mijn profiel");
  }
}

function syncSecurityBadge() {
  const secure = window.location.protocol === "https:";
  document.body.dataset.secure = secure ? "true" : "false";

  const footer = document.querySelector("#footer-security");
  if (footer) {
    footer.textContent = secure ? "Beveiligde HTTPS-verbinding" : "Lokale ontwikkelversie";
    footer.title = secure
      ? "Je verbinding met EasyCodey is versleuteld."
      : "Je bekijkt de lokale versie. De live app gebruikt HTTPS.";
  }
}

async function accountRequest(path, payload) {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload || {})
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return { ok: false, error: data.error || "De server is nu niet bereikbaar." };
    }
    return { ok: true, ...data };
  } catch {
    return { ok: false, error: "De server is nu niet bereikbaar." };
  }
}

function mirrorOnlineUser(user) {
  return store.registerRemoteProfile({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    verified: user.verified
  });
}

async function handleProfileLogin() {
  const name = document.querySelector("#profile-login-name")?.value || "";
  const password = document.querySelector("#profile-login-password")?.value || "";
  if (document.querySelector("#profile-login-online")?.checked) {
    const result = await accountRequest("/api/accounts/login", { name, password });
    if (!result.ok) {
      showProfileError("profile-login-error", result.error);
      return;
    }
    const mirror = mirrorOnlineUser(result.user);
    if (!mirror.ok) {
      showProfileError("profile-login-error", mirror.error);
      return;
    }
    location.reload();
    return;
  }
  const result = store.loginProfileByName(name, password);
  if (!result.ok) {
    showProfileError("profile-login-error", result.error);
    return;
  }
  if (result.owner) counter.markOwnerDevice();
  try {
    sessionStorage.removeItem(OWNER_SESSION_KEY);
  } catch {
    // Negeer: de login zelf is al gelukt.
  }
  location.reload();
}

async function handleProfileRegister() {
  const name = document.querySelector("#profile-register-name")?.value || "";
  const password = document.querySelector("#profile-register-password")?.value || "";
  const email = document.querySelector("#profile-register-email")?.value || "";
  const phone = document.querySelector("#profile-register-phone")?.value || "";
  const copyGuest = Boolean(document.querySelector("#profile-register-copy")?.checked);
  const online = Boolean(document.querySelector("#profile-register-online")?.checked);

  if (online) {
    const result = await accountRequest("/api/accounts/register", { name, password, email, phone });
    if (!result.ok) {
      showProfileError("profile-register-error", result.error);
      return;
    }
    const registerForm = document.querySelector("#profile-register-form");
    if (registerForm) registerForm.hidden = true;
    const verifyForm = document.querySelector("#profile-verify-form");
    if (verifyForm) verifyForm.hidden = false;
    document.querySelector("#profile-verify-code")?.focus();
    toast("Account aangemaakt. Vul nu de verificatiecode in.");
    return;
  }

  const result = store.registerProfile(name, password, { copyGuest, email, phone });
  if (!result.ok) {
    showProfileError("profile-register-error", result.error);
    return;
  }
  if (result.owner) counter.markOwnerDevice();
  location.reload();
}

async function handleProfileVerify() {
  const code = document.querySelector("#profile-verify-code")?.value || "";
  const result = await accountRequest("/api/accounts/verify", { code });
  if (!result.ok) {
    showProfileError("profile-verify-error", result.error);
    return;
  }
  const mirror = mirrorOnlineUser(result.user);
  if (!mirror.ok) {
    showProfileError("profile-verify-error", mirror.error);
    return;
  }
  location.reload();
}

function downloadBackup() {
  const backup = store.exportBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `easycodey-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast("Back-up gedownload.");
}

function restoreBackupFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const result = store.importBackup(JSON.parse(String(reader.result)));
      if (!result.ok) {
        toast(result.error);
        return;
      }
      toast(`Back-up hersteld: ${result.progress} projecten en ${result.ideas} eigen ideeën.`);
      renderProfile();
    } catch {
      toast("Dit bestand is geen geldige JSON.");
    }
  };
  reader.readAsText(file);
}

/* ------------------------------ home ------------------------------ */

function isProfileName(value) {
  const clean = String(value || "")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
  if (!clean) return false;
  return store.getKnownNames().includes(clean);
}

/* Haalt een gebruikersnaam ook uit het echte adres (vóór de #) en uit de
   query achter de #. Zo blijft een naam nooit in de adresbalk staan. */
function isAutofillJunk(value) {
  try {
    const clean = String(value || "").replace(/\u00a0/g, " ").trim();
    if (!clean) return false;
    if (/@/.test(clean)) return true;
    if (isProfileName(clean)) return true;
    const active = typeof store?.getActiveProfile === "function" ? store.getActiveProfile() : null;
    const email = String(active?.email || "").trim().toLowerCase();
    if (email && clean.toLowerCase() === email) return true;
  } catch {}
  return false;
}

function cleanUsernameFromAddress() {
  const keys = ["q", "zoek", "search", "naam", "name", "username", "gebruiker"];
  try {
    const url = new URL(location.href);
    let changed = false;
    for (const key of keys) {
      if (isAutofillJunk(url.searchParams.get(key))) {
        url.searchParams.delete(key);
        changed = true;
      }
    }
    if (changed) {
      const next = `${url.pathname}${url.search}${url.hash}`;
      if (next !== `${location.pathname}${location.search}${location.hash}`) {
        history.replaceState(null, "", next);
      }
    }

    const hash = location.hash;
    const mark = hash.indexOf("?");
    if (mark === -1) return;
    const routePart = hash.slice(0, mark);
    const params = new URLSearchParams(hash.slice(mark + 1));
    let hashChanged = false;
    for (const key of keys) {
      if (isProfileName(params.get(key))) {
        params.delete(key);
        hashChanged = true;
      }
    }
    if (hashChanged) {
      const query = params.toString();
      history.replaceState(null, "", `${routePart}${query ? `?${query}` : ""}`);
    }
  } catch {
    // Zonder history-API laten we het adres zoals het is.
  }
}

function resetHomeState(params) {
  const query = params.get("q") || "";
  // Sommige browsers vullen het zoekveld met de opgeslagen gebruikersnaam.
  // Dat is geen echte zoekopdracht: laat hem dan weg.
  homeState.q = isAutofillJunk(query) ? "" : query;
  homeState.category = CATEGORIES.includes(params.get("categorie")) ? params.get("categorie") : "Alle";
  homeState.level = LEVELS.includes(params.get("niveau")) ? params.get("niveau") : "Alle";
  homeState.duration = DURATION_FILTERS.some((item) => item.id === params.get("duur"))
    ? params.get("duur")
    : "alle";
  homeState.skills = new Set(params.getAll("skill").filter(Boolean));
  homeState.hideDone = params.get("verberg") === "1";
  homeState.sort = DEFAULT_SORT.includes(params.get("sort")) ? params.get("sort") : "aanbevolen";
  homeState.visible = 30;
}

/* Kleine badge met de dagelijkse leerserie. Verschijnt pas als er echt een
   serie is, zodat de homepagina rustig blijft. */
function renderStreakChip() {
  const streak = store.getStreak();
  if (streak.current < 1) return "";
  const label = streak.current === 1 ? "dag" : "dagen";
  return `<p class="streak-chip" title="Je leerserie: dagen op rij geoefend">
    <span aria-hidden="true">🔥</span>
    <strong>${streak.current}</strong> ${label} op rij${
      streak.best > streak.current ? ` <span class="streak-chip-best">beste: ${streak.best}</span>` : ""
    }
  </p>`;
}

/* Grotere kaart op de voortgangspagina, met de beste serie en het totaal. */
function renderStreakPanel() {
  const streak = store.getStreak();
  const message =
    streak.current <= 1
      ? "Vandaag is de eerste dag van je serie. Kom morgen terug om hem te verlengen."
      : streak.activeToday
        ? "Je hebt vandaag al geoefend. Mooi bezig — je serie blijft groeien!"
        : "Oefen vandaag om je serie te verlengen.";
  return `<section class="panel streak-panel" aria-label="Dagelijkse leerserie">
    <div class="streak-head">
      <span class="streak-flame" aria-hidden="true">${streak.activeToday ? "🔥" : "✨"}</span>
      <div>
        <h2>${streak.current} ${streak.current === 1 ? "dag" : "dagen"} op rij</h2>
        <p class="panel-lead">${message}</p>
      </div>
    </div>
    <div class="streak-meta">
      <div class="stat"><strong>${streak.best}</strong><span>beste serie</span></div>
      <div class="stat"><strong>${streak.totalDays}</strong><span>dagen geoefend</span></div>
    </div>
  </section>`;
}

/* ------------------------------ dagelijkse uitdaging ------------------------------ */

function answerDaily(index) {
  const puzzle = daily.dailyPuzzle();
  const previous = store.getDailyResult(puzzle.day);
  if (previous) return;
  const value = Number(index);
  if (!Number.isInteger(value) || value < 0) return;
  const correct = value === puzzle.correctIndex;
  store.saveDailyResult(puzzle.day, { correct, choice: value });
  const card = document.querySelector("#daily-card");
  if (card) card.outerHTML = renderDailyCard();
  if (correct) {
    toast(t("Goed! Je reeks groeit."));
    celebrate();
  } else {
    toast(t("Bijna! Lees de uitleg. Morgen staat er een nieuwe puzzel klaar."));
  }
}

function renderDailyCard() {
  const puzzle = daily.dailyPuzzle();
  const result = store.getDailyResult(puzzle.day);
  const streak = store.getStreak();
  const answered = Boolean(result);
  const label = streak.current === 1 ? t("dag") : t("dagen");
  const options = puzzle.options
    .map((option, index) => {
      const className = answered
        ? index === puzzle.correctIndex
          ? "is-correct"
          : index === result.choice
            ? "is-wrong"
            : ""
        : "";
      return `<button class="daily-option ${className}" type="button" data-action="daily-answer" data-index="${index}"${
        answered ? " disabled" : ""
      }>${e(t(option))}</button>`;
    })
    .join("");

  return `<section class="panel daily-card" id="daily-card" aria-label="${t("Dagelijkse Scratch-uitdaging")}">
    <div class="daily-head">
      <span class="daily-icon" aria-hidden="true">📅</span>
      <div class="daily-head-copy">
        <p class="profile-kicker">${t("Dagelijkse Scratch-uitdaging")}</p>
        <h2>${e(t(puzzle.title))}</h2>
      </div>
      <span class="daily-streak" title="${t("Je leerserie")}">🔥 <strong>${streak.current}</strong> ${label}</span>
    </div>
    <p class="daily-lead">${t("Elke dag één kleine puzzel. Antwoord en je leerserie groeit.")}</p>
    <pre class="bug-code daily-code"><code>${e(puzzle.code)}</code></pre>
    <p class="daily-question">${e(t(puzzle.question))}</p>
    <div class="daily-options" role="group" aria-label="${t("Kies je antwoord")}">${options}</div>
    ${
      answered
        ? `<div class="daily-explain ${result.correct ? "is-ok" : "is-fail"}">
            <strong>${result.correct ? `✓ ${t("Juist!")}` : `✕ ${t("Nog niet juist.")}`}</strong>
            <span>${e(t(puzzle.explain))}</span>
          </div>`
        : ""
    }
    <p class="static-note">${t("Morgen krijg je hier een nieuwe puzzel. Je antwoord blijft op dit toestel bewaard.")}</p>
  </section>`;
}

/* ------------------------------ XP en badges ------------------------------ */

function xpContext() {
  const stats = store.getStats(allIdeas());
  const dailyStats = store.getDailyStats();
  const quizState = store.getQuizState();
  const duels = friends.recentDuels(10000).length;
  return {
    completedProjects: stats.completed,
    stepsDone: stats.stepsDone,
    solvedBugs: store.getSolvedBugs().length,
    quizzesPassed: quizState.passed.length,
    dailyDays: dailyStats.correct,
    duels,
    bestStreak: store.getStreak().best
  };
}

function renderXpChip() {
  const context = xpContext();
  const total = xp.xpFrom(context);
  if (total <= 0) return "";
  const info = xp.levelInfo(total);
  return `<p class="xp-chip" title="${t("XP verzamel je met projecten, bugs, quizzen, uitdagingen en duels.")}">
    <span aria-hidden="true">⭐</span>
    <strong>${t("Level")} ${info.level}</strong> · ${info.total} XP
  </p>`;
}

function renderXpCard() {
  const context = xpContext();
  const total = xp.xpFrom(context);
  const info = xp.levelInfo(total);
  const badges = xp.badgeStatus(context, total);
  const earned = badges.filter((badge) => badge.earned).length;
  const badgeHtml = badges
    .map(
      (badge) => `<span class="xp-badge ${badge.earned ? "is-earned" : "is-locked"}" title="${e(
        t(badge.description)
      )}">
        <span aria-hidden="true">${badge.earned ? badge.icon : "🔒"}</span>
        <small>${e(t(badge.title))}</small>
      </span>`
    )
    .join("");

  return `<section class="panel profile-card xp-card" aria-label="${t("XP en badges")}">
    <div class="profile-chat-head">
      <span class="profile-chat-avatar xp-avatar" aria-hidden="true">⭐</span>
      <div>
        <p class="profile-kicker">${t("Jouw XP en badges")}</p>
        <h2>${t("Level")} ${info.level} · ${e(t(info.title))}</h2>
      </div>
    </div>
    <div class="xp-level">
      <span class="xp-level-number" aria-hidden="true">${info.level}</span>
      <div class="xp-level-copy">
        <div class="xp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${info.need}" aria-valuenow="${info.current}" aria-label="${t("Voortgang naar het volgende level")}">
          <i style="width:${info.percent}%"></i>
        </div>
        <span>${info.current} / ${info.need} XP ${t("naar level")} ${info.level + 1}</span>
      </div>
      <strong class="xp-total">${total} XP</strong>
    </div>
    <div class="profile-stats">
      <div class="stat"><strong>${earned}/${badges.length}</strong><span>${t("badges")}</span></div>
      <div class="stat"><strong>${context.dailyDays}</strong><span>${t("daguitdagingen juist")}</span></div>
      <div class="stat"><strong>${context.duels}</strong><span>${t("duels gespeeld")}</span></div>
    </div>
    <div class="xp-badges">${badgeHtml}</div>
    <p class="static-note">${t("XP verzamel je met projecten, stappen, bugs, quizzen, daguitdagingen en duels. Alles blijft op dit toestel.")}</p>
  </section>`;
}

/* Een nieuwe bezoeker ziet maar één vriendelijke suggestie. Zodra er echt
   gewerkt is (of iemand op "Later" klikt) verdwijnt ze vanzelf. Geen extra
   knoppen in de kop en geen lange uitleg. */
const START_TIP_KEY = "easycodey.startTip.v1";

function renderStartCard(stats) {
  try {
    if (localStorage.getItem(START_TIP_KEY) === "1") return "";
  } catch {}
  if (stats.completed > 0 || stats.stepsDone > 0 || store.getLastProject().ideaId) return "";
  const idea = findIdea("raad-het-getal");
  if (!idea) return "";

  return `<section class="continue-card start-card" aria-label="Begin met een project">
    <span class="continue-emoji" aria-hidden="true">${e(idea.emoji)}</span>
    <div class="continue-copy">
      <p class="continue-kicker">Nieuw hier?</p>
      <h2>Begin met één klein project.</h2>
      <p>${e(ct(idea.title))}: ${idea.steps.length} korte stappen. Ik leg elke stap uit.</p>
    </div>
    <div class="start-actions">
      <a class="btn brand" href="#/idee/${encodeURIComponent(idea.id)}">▶ Begin nu</a>
      <button class="btn ghost" type="button" data-action="dismiss-start">Later</button>
    </div>
  </section>`;
}

function renderContinueCard() {
  const last = store.getLastProject();
  if (!last.ideaId) return "";
  const idea = findIdea(last.ideaId);
  if (!idea) return "";

  const progress = ideaProgress(idea);
  const when = last.at
    ? new Date(last.at).toLocaleDateString(localeTag(), { day: "numeric", month: "long" })
    : "";
  return `<section class="continue-card" aria-label="Verder waar je was">
    <span class="continue-emoji" aria-hidden="true">${e(idea.emoji)}</span>
    <div class="continue-copy">
      <p class="continue-kicker">Verder waar je was${when ? ` · ${e(when)}` : ""}</p>
      <h2>${e(ct(idea.title))}</h2>
      <p>${
        progress.isDone
          ? "Je hebt dit project al afgerond. Bekijk het nog eens of kies iets nieuws."
          : `${progress.done} van ${progress.total} stappen klaar. Ga gewoon verder.`
      }</p>
      <div class="continue-bar" aria-hidden="true"><i style="width:${progress.pct}%"></i></div>
    </div>
    <a class="btn brand continue-btn" href="#/idee/${encodeURIComponent(idea.id)}">${
      progress.isDone ? "Bekijk project" : "Ga verder"
    } →</a>
  </section>`;
}

function renderHome(params) {
  resetHomeState(params);
  const ideas = allIdeas();
  const stats = store.getStats(ideas);
  const skills = uniqueSkills(ideas).slice(0, 30);
  const counts = new Map();
  for (const idea of ideas) counts.set(idea.category, (counts.get(idea.category) || 0) + 1);

  const categoryChips = [
    `<button class="chip" type="button" data-category="Alle">${t("Alles")} <span class="count">${ideas.length}</span></button>`,
    ...CATEGORIES.map(
      (category) =>
        `<button class="chip" type="button" data-category="${e(category)}">${CATEGORY_META[category].emoji} ${e(
          ct(category)
        )} <span class="count">${counts.get(category) || 0}</span></button>`
    )
  ].join("");

  const levelChips = [
    `<button class="chip" type="button" data-level="Alle">${t("Alles")}</button>`,
    ...LEVELS.map((level) => `<button class="chip" type="button" data-level="${e(level)}">${e(ct(level))}</button>`)
  ].join("");

  const durationOptions = DURATION_FILTERS.map(
    (item) => `<option value="${item.id}">${e(ct(item.label))}</option>`
  ).join("");

  const skillChecks = skills
    .map(
      (skill) => `<label class="filter-check">
        <input type="checkbox" data-skill="${e(skill.name)}" />
        <span>${e(ctSkill(skill.name))}</span>
        <em>${skill.count}</em>
      </label>`
    )
    .join("");

  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">EasyCodey · leren door te bouwen</p>
        <h1>Kies een project.<br /><span class="grad">Bouw het echt.</span></h1>
        <p class="hero-sub">
          ${ideas.length} Scratch-projecten met uitleg, blokken en een stappenplan.
          De eerste 50 zijn gratis. Bewaar je voortgang en programmeer zelf in de browser.
        </p>
        ${renderStreakChip()}
        ${renderXpChip()}
        <div class="hero-actions">
          <button class="btn brand hero-main-action" type="button" data-action="scroll-projects">
            ${t("Kies een project")} ?
          </button>
          <label class="search-box">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>
            </svg>
            <input id="home-search" name="easycodey-project-search" type="search" placeholder="${t("Zoek op titel, vaardigheid of onderwerp?")}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="${t("Zoek een project")}" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" />
          </label>
        </div>
        <div class="hero-quick-links" aria-label="${t("Snel starten")}">
          <a class="hero-quick-link" href="#/leerpad"><span aria-hidden="true">🗺️</span><span>${t("Leerpad")}</span></a>
          <a class="hero-quick-link" href="#/voortgang"><span aria-hidden="true">📈</span><span>${t("Voortgang")}</span></a>
          <a class="hero-quick-link" href="#/mijn-ideeen"><span aria-hidden="true">💡</span><span>${t("Mijn ideeën")}</span></a>
          <a class="hero-quick-link" href="#/bugjacht"><span aria-hidden="true">🐞</span><span>${t("Bug-jacht")}</span></a>
          <a class="hero-quick-link" href="#/vrienden"><span aria-hidden="true">👥</span><span>${t("Vrienden")}</span></a>
          <button class="hero-quick-link" type="button" data-action="open-donate"><span aria-hidden="true">💛</span><span>${t("Doneren")}</span></button>
        </div>
        <p class="search-hint">Typ een titel, vaardigheid of onderwerp — kleine typfouten zijn geen probleem. Snel zoeken met <kbd>/</kbd> · kies met <kbd>↓</kbd> <kbd>↑</kbd> en open met <kbd>Enter</kbd>.</p>
        <p class="search-note" id="search-note" role="status" aria-live="polite" hidden></p>
      </div>
      <div class="hero-side">
        <div class="hero-aside">
          <div class="hero-aside-head"><i></i><i></i><i></i></div>
          <pre><span class="cm"># easycodey.py</span>
<span class="kw">def</span> <span class="fn">kies_project</span>():
    <span class="kw">return</span> <span class="st">"raad-het-getal"</span>

<span class="cm">${e(t("# Jij kiest, wij leggen uit."))}</span>
<span class="fn">print</span>(kies_project())</pre>
          <span class="hero-aside-tag">✦ AI-coach inbegrepen</span>
        </div>
        <div class="hero-stats">
          <div class="stat"><strong>${ideas.length}</strong><span>projecten</span></div>
          <div class="stat"><strong>${CATEGORIES.length}</strong><span>categorieën</span></div>
          <div class="stat"><strong>${stats.completed}</strong><span>afgerond</span></div>
          <div class="stat"><strong>${stats.percent}%</strong><span>totale voortgang</span></div>
        </div>
      </div>
    </section>

    ${renderStartCard(stats)}
    ${renderContinueCard()}
    ${renderDailyCard()}

    <section class="panel home-track-card" aria-label="${t("Kies je leerroute")}">
      <div>
        <p class="eyebrow">✨ ${t("Kies je route")}</p>
        <h2>${t("Python, JavaScript of Scratch?")}</h2>
        <p class="muted">${t("Kies de route die bij jou past. Je kan altijd wisselen.")}</p>
      </div>
      <div class="track-grid">
        <a class="track-choice is-active" href="./" >
          <strong>🐍 Python</strong>
          <span>${t("Schrijven met code. Goed voor echte programma's, games en tools.")}</span>
          <small>${t("Aparte versie — werkt nu")}</small>
        </a>
        <a class="track-choice" href="../javascript/" target="_blank" rel="noopener">
          <strong>🟨 JavaScript</strong>
          <span>${t("Code voor websites en interactieve apps.")}</span>
          <small>${t("Aparte versie — werkt nu")}</small>
        </a>
        <a class="track-choice" href="../scratch/" target="_blank" rel="noopener">
          <strong>🐱 Scratch</strong>
          <span>${t("Bouwen met blokken. Goed om logisch denken te leren zonder typen.")}</span>
          <small>${t("Aparte versie — werkt nu")}</small>
        </a>
      </div>
    </section>

    <section class="home-donate-card panel" aria-label="${t("Steun EasyCodey")}">
      <div>
        <p class="eyebrow">❤️ ${t("Steun EasyCodey")}</p>
        <h2>${t("Help EasyCodey gratis te blijven")}</h2>
        <p class="muted">${t("Met een kleine donatie help je de site online te houden en nieuwe projecten toe te voegen.")}</p>
      </div>
      <div class="home-donate-actions">
        <button class="btn brand" type="button" data-action="open-donate">${t("Doneren")}</button>
        <a class="btn ghost" href="#/pro">${t("Bekijk Pro")}</a>
      </div>
    </section>

    <section class="panel home-pro-card" aria-label="${t("Gratis en Pro")}">
      <div>
        <p class="eyebrow">💎 ${t("Gratis & Pro")}</p>
        <h2>${t("Gratis starten, upgraden wanneer jij wil")}</h2>
        <p class="muted">${t("Gratis: eerste 50 projecten + offline editor. Pro: alle 161 projecten, meer AI-hulp en Pro-certificaat.")}</p>
      </div>
      <div class="home-donate-actions">
        <a class="btn brand" href="#/pro">${t("Bekijk Pro")}</a>
        <a class="btn ghost" href="projecten/">${t("Alle projecten")}</a>
      </div>
    </section>

    <section class="projects-block" id="projecten" aria-labelledby="projects-title">
      <div class="projects-head">
        <div>
          <h2 id="projects-title">${t("Kies je project")}</h2>
          <p class="projects-sub">${ideas.length} ${t("projecten")} · ${t("van eerste regel code tot een echt spel")}</p>
        </div>
        <button class="btn ghost tiny" type="button" data-action="random-idea">🎲 ${t("Verras me")}</button>
      </div>

      <div class="toolbar">
        <div class="chips" id="category-chips">${categoryChips}</div>
        <div class="toolbar-spacer"></div>
        <span class="result-count" id="result-count" role="status" aria-live="polite"></span>
      </div>

      <details class="home-filters-advanced">
        <summary>${t("Meer filters")}</summary>
        <div class="level-row">
          <span class="filter-label">Niveau</span>
          <div class="chips" id="level-chips">${levelChips}</div>
          <span class="filter-label">Duur</span>
          <select class="filter-select" id="duration-filter" aria-label="Filter op tijdsduur">${durationOptions}</select>
          <details class="filter-menu" id="skills-menu">
            <summary>Vaardigheden <span id="skill-count"></span></summary>
            <div class="filter-menu-panel">${skillChecks || '<p class="muted">Nog geen vaardigheden.</p>'}</div>
          </details>
          <select class="filter-select" id="sort-filter" aria-label="Sorteer projecten">
            <option value="aanbevolen">Aanbevolen</option>
            <option value="kort">Kortste duur</option>
            <option value="moeilijk">Moeilijkheid</option>
            <option value="az">A-Z</option>
          </select>
          <button class="chip" type="button" data-action="toggle-hide-done">Alleen niet afgerond</button>
          <button class="chip" type="button" data-action="clear-filters">Filters wissen</button>
        </div>
      </details>

      <div class="idea-grid" id="idea-grid"></div>
      <div class="load-more-wrap" id="load-more-wrap"></div>
    </section>
  `;

  document.title = t("EasyCodey — Leer Scratch door te bouwen");
  const search = document.querySelector("#home-search");
  search.value = homeState.q;
  searchTyped = false;
  guardSearchField(search);
  homeBound = true;
  updateInstallUI();
  applyHomeFilters();
  [0, 100, 300, 700, 1200, 2000, 3500, 5000, 8000].forEach((delay) =>
    window.setTimeout(clearAutofilledSearch, delay)
  );
}

/* Houdt bij of de bezoeker echt in het zoekveld typt. Chrome en sommige
   wachtwoordmanagers vullen het veld soms met de opgeslagen gebruikersnaam,
   zelfs terwijl het veld focus heeft. Zo'n autofill mogen we nooit als
   zoekopdracht gebruiken. Een echte toetsaanslag, plakactie of spraakinvoer
   zet deze vlag wel aan. */
function guardSearchField(search) {
  if (!search || search.dataset.guarded === "1") return;
  search.dataset.guarded = "1";
  search.addEventListener("keydown", (event) => {
    // Alleen toetsen die de tekst echt veranderen tellen. Zo zet een pijltje
    // of Tab de beveiliging niet onbedoeld uit.
    if (event.key.length === 1 || event.key === "Backspace" || event.key === "Delete") {
      searchTyped = true;
    }
  });
  ["paste", "cut", "drop", "compositionstart"].forEach((type) => {
    search.addEventListener(type, () => {
      searchTyped = true;
    });
  });
  search.addEventListener("beforeinput", (event) => {
    const type = event.inputType || "";
    // Echte invoer telt. Autofill en tekstvervanging (bijvoorbeeld door een
    // wachtwoordmanager) niet.
    if (event.isTrusted && /^(insert|delete)/.test(type) && !/autofill|replacement/i.test(type)) {
      searchTyped = true;
    }
  });
  // Als de browser het veld vult op het moment dat het focus krijgt, ruim
  // dat meteen weer op.
  search.addEventListener("focus", () => {
    window.setTimeout(clearAutofilledSearch, 60);
  });
  search.addEventListener("change", () => {
    if (!searchTyped) clearAutofilledSearch();
  });
  // Blijf de eerste 30 seconden opletten: sommige wachtwoordmanagers vullen
  // het veld pas later. Stoppen zodra de bezoeker echt typt.
  let guardRuns = 0;
  const guardTimer = window.setInterval(() => {
    clearAutofilledSearch();
    guardRuns += 1;
    if (guardRuns >= 20) window.clearInterval(guardTimer);
  }, 1500);
}

/* Browsers vullen een tekstveld soms met de opgeslagen gebruikersnaam.
   Dat mag nooit als zoekopdracht blijven staan of in de URL belanden. */
function clearAutofilledSearch() {
  const search = document.querySelector("#home-search");
  if (!search) return;
  if (searchTyped) return;
  // Zet het veld altijd terug naar de echte zoekopdracht. Zo verdwijnt ook
  // een naam die pas na enkele seconden of bij focus wordt ingevuld.
  if (search.value !== homeState.q) search.value = homeState.q;
}

/* ------------------------------ slimmer zoeken ------------------------------ */

/* Kleine woorden zeggen weinig over welk project je zoekt. Als er ook een
   echt zoekwoord is, negeren we ze. Zo vindt "een spel maken" gewoon spellen. */
const SEARCH_STOPWORDS = new Set([
  "de", "het", "een", "en", "van", "voor", "met", "op", "in", "te", "om", "is",
  "dat", "die", "je", "ik", "wat", "kan", "mijn", "maak", "maakt", "maken",
  "leren", "leer", "hoe", "een", "ook", "graag", "willen", "wil"
]);

/* Alles klein, zonder accenten en zonder leestekens. Zo maakt "Café" en
   "cafe" geen verschil, en telt "e-mail" hetzelfde als "e mail". */
function normalizeSearch(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/* Korte woorden moeten bijna precies kloppen; bij langere woorden mag er
   wat meer misgaan. Twee letters verschil is bij een lang woord nog te raden. */
function searchMaxDistance(word) {
  return word.length >= 7 ? 2 : 1;
}

/* Hoeveel letters moeten veranderen om van a naar b te komen. */
function searchDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    previous = current;
  }
  return previous[b.length];
}

/* Zoekt het woord dat het dichtst bij het getypte woord ligt. Titels wegen
   zwaarder dan vaardigheden, en die weer zwaarder dan de samenvatting. */
function closestSearchWord(word, tokens, max) {
  if (word.length < 4) return null;
  let best = null;
  const groups = [
    { source: "title", words: tokens.titleWords, bonus: 3 },
    { source: "skills", words: tokens.skillWords, bonus: 2 },
    { source: "summary", words: tokens.summaryWords, bonus: 1 }
  ];
  for (const group of groups) {
    for (const token of group.words || []) {
      if (!token || token.length < 3) continue;
      if (Math.abs(token.length - word.length) > max) continue;
      const distance = searchDistance(word, token);
      if (distance > max) continue;
      if (
        !best ||
        distance < best.distance ||
        (distance === best.distance && group.bonus > best.bonus)
      ) {
        best = { word: token, distance, source: group.source };
      }
    }
  }
  return best;
}

function searchTokensOf(idea) {
  const translatedTitle = ct(idea.title);
  const translatedSummary = `${ct(idea.summary || "")} ${ct(idea.description || "")}`;
  const translatedSkills = (idea.learn || []).map((skill) => ctSkill(skill)).join(" ");
  const translatedSteps = (idea.steps || []).map((step) => `${ct(step.title)} ${ct(step.text)}`).join(" ");
  const title = normalizeSearch(`${idea.title} ${translatedTitle}`);
  const summary = normalizeSearch(`${idea.summary || ""} ${idea.description || ""} ${translatedSummary}`);
  const skills = normalizeSearch(`${(idea.learn || []).join(" ")} ${translatedSkills}`);
  return {
    title,
    titleWords: [...new Set(title.split(" "))],
    summary,
    summaryWords: [...new Set(summary.split(" "))],
    skills,
    skillWords: [...new Set(skills.split(" "))],
    meta: normalizeSearch(
      `${idea.category || ""} ${idea.level || ""} ${ct(idea.category || "")} ${ct(idea.level || "")}`
    ),
    full: normalizeSearch(
      `${haystackOf(idea)} ${translatedTitle} ${translatedSummary} ${translatedSkills} ${translatedSteps}`
    )
  };
}

function effectiveSearchWords(query) {
  const words = [...new Set(query.split(" ").filter(Boolean))];
  const meaningful = words.filter((word) => !SEARCH_STOPWORDS.has(word));
  return meaningful.length ? meaningful : words;
}

/* Zoekt eerst gewoon (een stukje van) het woord. Lukt dat niet, dan proberen
   we woorden die er bijna hetzelfde uitzien: één of twee letters verschil. */
function searchIdeas(list, query) {
  const words = effectiveSearchWords(query);
  const scored = [];
  const fuzzy = [];

  for (const idea of list) {
    const tokens = searchTokensOf(idea);
    let score =
      tokens.title === query
        ? 1000
        : tokens.title.startsWith(query)
          ? 500
          : tokens.title.includes(query)
            ? 250
            : 0;
    if (tokens.summary.includes(query)) score += 80;
    if (tokens.skills.includes(query)) score += 60;
    if (tokens.meta.includes(query)) score += 30;

    const ideaFuzzy = [];
    let matched = true;
    for (const word of words) {
      if (tokens.full.includes(word)) {
        if (tokens.title.includes(word)) score += 40;
        else if (tokens.skills.includes(word)) score += 30;
        else if (tokens.summary.includes(word)) score += 15;
        continue;
      }
      const max = searchMaxDistance(word);
      const guess = closestSearchWord(word, tokens, max);
      if (!guess) {
        matched = false;
        break;
      }
      score += guess.source === "title" ? 18 : guess.source === "skills" ? 12 : 6;
      ideaFuzzy.push({ word, guess: guess.word });
    }

    if (matched) {
      scored.push({ idea, score });
      fuzzy.push(...ideaFuzzy);
    }
  }

  scored.sort(
    (a, b) => b.score - a.score || ct(a.idea.title).localeCompare(ct(b.idea.title), getLocale())
  );
  const seen = new Set();
  const corrections = fuzzy.filter((item) => {
    const key = `${item.word}>${item.guess}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return {
    list: scored.map((item) => item.idea),
    scores: new Map(scored.map((item) => [item.idea.id, item.score])),
    fuzzy: corrections,
    suggestions: scored.length ? [] : suggestSearches(query, list)
  };
}

/* Als niets gevonden wordt: welke titels of vaardigheden lijken het meest op
   wat de bezoeker typte? Die tonen we als knoppen, zodat één klik verder helpt. */
function suggestSearches(query, ideas) {
  const words = effectiveSearchWords(query);
  const candidates = [];
  for (const idea of ideas) {
    const title = normalizeSearch(`${idea.title} ${ct(idea.title)}`);
    const titleWords = [...new Set(title.split(" "))];
    let score = 0;
    for (const word of words) {
      if (title.includes(word)) score += 6;
      else {
        const max = searchMaxDistance(word);
        if (closestSearchWord(word, { titleWords }, max)) score += 4;
      }
    }
    if (title.startsWith(query)) score += 8;
    if (words.length === 1 && query.length >= 4) {
      const distance = searchDistance(query, title);
      if (distance <= Math.max(1, Math.floor(query.length / 3))) score += 4;
    }
    if (score > 0) candidates.push({ title: ct(idea.title), score });
  }

  // Vaardigheden zijn vaak korter en daardoor makkelijker te raden.
  for (const idea of ideas) {
    for (const skill of idea.learn || []) {
      const term = normalizeSearch(`${skill} ${ctSkill(skill)}`);
      if (!term) continue;
      const termWords = [...new Set(term.split(" "))];
      let score = 0;
      for (const word of words) {
        if (term.includes(word)) score += 5;
        else {
          const max = searchMaxDistance(word);
          if (closestSearchWord(word, { titleWords: termWords }, max)) score += 3;
        }
      }
      if (score > 0) candidates.push({ title: ct(skill), score });
    }
  }

  const seen = new Set();
  return candidates
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "nl"))
    .filter((item) => {
      const key = item.title.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 4)
    .map((item) => item.title);
}

/* Vervangt de bijna-goede woorden door het gevonden woord, zodat de knop
   "Bedoelde je …?" meteen de juiste zoekopdracht uitvoert. */
function applySearchFixes(value, fixes) {
  let fixed = String(value || "");
  for (const fix of fixes) {
    fixed = fixed.replace(new RegExp(`\\b${fix.word}\\b`, "gi"), fix.guess);
  }
  return fixed;
}

function filteredIdeas() {
  const query = normalizeSearch(homeState.q);
  const selectedSkills = [...homeState.skills].map((skill) => skill.toLowerCase());
  let list = allIdeas();

  if (homeState.category !== "Alle") {
    list = list.filter((idea) => idea.category === homeState.category);
  }
  if (homeState.level !== "Alle") {
    list = list.filter((idea) => idea.level === homeState.level);
  }
  if (homeState.duration !== "alle") {
    list = list.filter((idea) => durationBucket(idea) === homeState.duration);
  }
  if (homeState.hideDone) {
    list = list.filter((idea) => !ideaProgress(idea).isDone);
  }
  if (query) {
    const found = searchIdeas(list, query);
    list = found.list;
    searchFeedback = found;
  } else {
    searchFeedback = { scores: new Map(), fuzzy: [], suggestions: [] };
  }
  if (selectedSkills.length) {
    list = list.filter((idea) =>
      selectedSkills.every((skill) => idea.learn.some((item) => item.toLowerCase() === skill))
    );
  }

  const levelOrder = new Map(LEVELS.map((level, index) => [level, index]));
  return [...list].sort((a, b) => {
    if (homeState.sort === "kort") return minutesOf(a) - minutesOf(b) || a.title.localeCompare(b.title, "nl");
    if (homeState.sort === "moeilijk") {
      return (levelOrder.get(a.level) || 0) - (levelOrder.get(b.level) || 0) || a.title.localeCompare(b.title, "nl");
    }
    if (homeState.sort === "az") return a.title.localeCompare(b.title, "nl");
    // Bij zoeken komen de beste matches eerst. Dat werkt ook bij kleine typfouten.
    if (query) {
      return (
        (searchFeedback.scores.get(b.id) || 0) - (searchFeedback.scores.get(a.id) || 0) ||
        a.title.localeCompare(b.title, "nl")
      );
    }
    return 0;
  });
}

function updateHomeURL() {
  /* Op de instellingenroute wordt renderHome() alleen als achtergrond gebruikt;
     de hash moet #/instellingen blijven zodat sluiten terug kan. */
  if (location.hash.startsWith("#/instellingen")) return;
  const params = new URLSearchParams();
  // Een gebruikersnaam is nooit een zoekopdracht: die mag niet in de URL staan.
  const searchQuery = isProfileName(homeState.q) ? "" : homeState.q.trim();
  if (searchQuery) params.set("q", searchQuery);
  if (homeState.category !== "Alle") params.set("categorie", homeState.category);
  if (homeState.level !== "Alle") params.set("niveau", homeState.level);
  if (homeState.duration !== "alle") params.set("duur", homeState.duration);
  for (const skill of homeState.skills) params.append("skill", skill);
  if (homeState.hideDone) params.set("verberg", "1");
  if (homeState.sort !== "aanbevolen") params.set("sort", homeState.sort);

  const query = params.toString();
  const hash = query ? `#/?${query}` : "#/";
  if (location.hash !== hash) history.replaceState(null, "", hash);
}

function applyHomeFilters() {
  if (!homeBound) return;
  const list = filteredIdeas();
  const shown = list.slice(0, homeState.visible);

  const grid = document.querySelector("#idea-grid");
  const suggestionButtons = searchFeedback.suggestions
    .map(
      (term) =>
        `<button class="btn ghost search-suggestion" type="button" data-action="search-suggestion" data-query="${e(
          term
        )}">${e(term)}</button>`
    )
    .join("");
  grid.innerHTML = shown.length
    ? shown.map(renderCard).join("")
    : emptyState(
        "Geen projecten gevonden",
        searchFeedback.suggestions.length
          ? "Kleine typfout? Misschien bedoelde je een van deze:"
          : "Pas je filters aan of vraag de AI om een project op maat.",
        `<div class="empty-actions">
          ${suggestionButtons}
          <button class="btn" type="button" data-action="clear-filters">Filters wissen</button>
          <button class="btn ghost" type="button" data-action="open-generator">✦ AI-idee maken</button>
        </div>`
      );

  const searchNote = document.querySelector("#search-note");
  if (searchNote) {
    if (homeState.q.trim() && searchFeedback.fuzzy.length) {
      const fixes = searchFeedback.fuzzy;
      const fixedQuery = applySearchFixes(homeState.q, fixes);
      const label =
        fixes.length === 1 ? fixes[0].guess : [...new Set(fixes.map((fix) => fix.guess))].slice(0, 2).join(", ");
      searchNote.hidden = false;
      searchNote.innerHTML = `Bedoelde je <button class="search-fix" type="button" data-action="search-suggestion" data-query="${e(
        fixedQuery
      )}">${e(label)}</button>? Ik toon ook projecten die er dicht bij komen.`;
    } else {
      searchNote.hidden = true;
      searchNote.textContent = "";
    }
  }

  document.querySelector("#result-count").textContent =
    list.length === allIdeas().length ? `${list.length} projecten` : `${list.length} van ${allIdeas().length} projecten`;

  document.querySelectorAll(".chip[data-category]").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === homeState.category);
  });
  document.querySelectorAll(".chip[data-level]").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.level === homeState.level);
  });
  document.querySelector("#duration-filter").value = homeState.duration;
  document.querySelector("#sort-filter").value = homeState.sort;
  document
    .querySelector('[data-action="toggle-hide-done"]')
    ?.classList.toggle("active", homeState.hideDone);

  const skillCount = document.querySelector("#skill-count");
  if (skillCount) skillCount.textContent = homeState.skills.size ? `(${homeState.skills.size})` : "";
  document.querySelectorAll("input[data-skill]").forEach((input) => {
    input.checked = homeState.skills.has(input.dataset.skill);
  });

  const loadWrap = document.querySelector("#load-more-wrap");
  if (list.length > homeState.visible) {
    loadWrap.innerHTML = `<button class="btn ghost" type="button" data-action="load-more">Meer laden (${Math.min(
      homeState.visible,
      list.length
    )} van ${list.length})</button>`;
  } else {
    loadWrap.innerHTML = "";
  }

  updateHomeURL();
}

function renderCard(idea) {
  const progress = ideaProgress(idea);
  const meta = CATEGORY_META[idea.category] || { color: "#1f5eff" };
  const accent = idea.custom ? "#7a3cff" : meta.color;
  const unlocked = pro.isIdeaUnlocked(idea);
  return `<a class="idea-card${progress.isDone ? " is-done" : ""}${unlocked ? "" : " is-locked"}" href="#/idee/${encodeURIComponent(
    idea.id
  )}" style="--card-accent:${accent}">
    <div class="card-cover">
      <img src="${e(coverFor(idea))}" alt="Omslagillustratie voor ${e(ct(idea.category))}" loading="lazy" width="800" height="450" />
      <span class="card-cover-emoji" aria-hidden="true">${e(idea.emoji)}</span>
      <span class="card-cover-cat">${e(ct(idea.category))}</span>
      <div class="card-badges">
        ${idea.custom ? '<span class="custom-flag">Eigen</span>' : ""}
        <span class="badge-level" data-level="${e(idea.level)}">${e(ct(idea.level))}</span>
        ${unlocked ? "" : '<span class="card-lock" aria-label="EasyCodey Pro">🔒 Pro</span>'}
      </div>
    </div>
    <div class="card-body">
      <h3>${e(ct(idea.title))}</h3>
      <p>${e(ct(idea.summary))}</p>
      <div class="tag-row">${(idea.learn || [])
        .slice(0, 4)
        .map((tag) => `<span class="tag">${e(ctSkill(tag))}</span>`)
        .join("")}</div>
      <div class="card-foot">
        <div class="card-meta">
          <span>⏱ ${e(ct(idea.time))}</span><span class="sep">·</span><span>${idea.steps.length} ${t("stappen")}</span>
        </div>
        <div class="card-progress">
          <span class="mini-bar" aria-hidden="true"><i style="width:${progress.pct}%"></i></span>
          <span class="card-arrow" aria-hidden="true">${!unlocked ? "🔒" : progress.isDone ? "✓" : "→"}</span>
        </div>
      </div>
    </div>
  </a>`;
}

/* ------------------------------ detail ------------------------------ */

function renderLockedDetail(idea) {
  document.title = `${ct(idea.title)} — EasyCodey Pro`;
  const priceCards = pro.PRO_PLANS.map(
    (plan) => `<div class="pro-price-card${plan.id === "levenslang" ? " is-featured" : ""}">
      <span class="pro-price-name">${e(t(plan.name))}</span>
      <strong class="pro-price-amount">€ ${pro.formatPrice(plan.price)}</strong>
      <span class="pro-price-period">${e(t(plan.period))}</span>
      <p>${e(t(plan.note))}</p>
    </div>`
  ).join("");

  app.innerHTML = `<div class="detail pro-gate" data-idea-id="${e(idea.id)}">
    <a class="back-link" href="#/">← ${t("Alle projecten")}</a>

    <header class="detail-hero">
      <div class="detail-cover">
        <img src="${e(coverFor(idea))}" alt="Omslagillustratie voor ${e(ct(idea.title))}" width="800" height="450" />
        <span class="detail-cover-emoji" aria-hidden="true">${e(idea.emoji)}</span>
        <span class="detail-cover-cat">${CATEGORY_META[idea.category]?.emoji || "🧰"} ${e(ct(idea.category))}</span>
      </div>
      <div class="detail-hero-body">
        <div class="detail-title-row">
          <h1>${e(ct(idea.title))}</h1>
          <span class="meta-pill meta-pill-pro">🔒 Pro</span>
        </div>
        <div class="detail-meta">
          <span class="meta-pill">${CATEGORY_META[idea.category]?.emoji || "🧰"} ${e(ct(idea.category))}</span>
          <span class="meta-pill">🎚 ${e(ct(idea.level))}</span>
          <span class="meta-pill">⏱ ${e(ct(idea.time))}</span>
          <span class="meta-pill">${idea.steps.length} ${t("stappen")}</span>
        </div>
        <p class="detail-summary">${e(ct(idea.summary))}</p>
      </div>
    </header>

    <section class="panel paywall-panel">
      <span class="paywall-lock" aria-hidden="true">🔒</span>
      <p class="eyebrow">EasyCodey Pro</p>
      <h2>${t("Dit project zit in EasyCodey Pro.")}</h2>
      <p>${t("De eerste 50 projecten zijn gratis. Met Pro ontgrendel je alle 161 projecten met volledige uitleg, code en stappenplannen.")}</p>
      <ul class="pro-feature-list">
        <li>${t("Alle 161 projecten, ook na de eerste 50")}</li>
        <li>${t("Een hogere AI-limiet: 100 vragen per dag")}</li>
        <li>${t("Een persoonlijk Pro-certificaat")}</li>
        <li>${t("De offline editor blijft altijd gratis")}</li>
      </ul>
      <div class="pro-price-row">${priceCards}</div>
      <div class="paywall-actions">
        <a class="btn brand" href="#/pro?project=${encodeURIComponent(idea.id)}">${t("Ontgrendel met Pro")} →</a>
        <a class="btn ghost" href="#/pro?code=1">${t("Ik heb al een code")}</a>
        <a class="btn ghost" href="#/">${t("Kies een gratis project")}</a>
      </div>
      <p class="paywall-note">${t("Je voortgang en eigen projecten blijven van jou. EasyCodey verkoopt je gegevens nooit.")}</p>
    </section>

    <section class="panel">
      <h2><span class="h2-num">1</span> ${t("Wat leer je?")}</h2>
      <div class="learn-grid">${(idea.learn || [])
        .map((item) => `<span class="learn-item">${e(ctSkill(item))}</span>`)
        .join("")}</div>
    </section>
  </div>`;
}

/* EasyCodey — leerroute in 3 stappen: Scratch → Python → JavaScript. */
function routeCard(ideaId) {
  return `<div class="side-card route-card">
    <h3>Leerroute in 3 stappen</h3>
    <p class="route-intro">Eerst Scratch, dan Python, daarna JavaScript. Zelfde project, andere taal.</p>
    <ol class="route-steps">
      <li class="route-step">
        <a href="/scratch/idee/${e(ideaId)}/">
          <span class="route-index">01</span>
          <span class="route-mark" style="--route-color:#ff8a4c" aria-hidden="true">S</span>
          <span class="route-name">Scratch</span>
          <span class="route-arrow" aria-hidden="true">→</span>
        </a>
      </li>
      <li class="route-step is-current">
        <a href="/python/idee/${e(ideaId)}/" aria-current="page">
          <span class="route-index">02</span>
          <span class="route-mark" style="--route-color:#ffd43b" aria-hidden="true">Py</span>
          <span class="route-name">Python</span>
          <span class="route-arrow" aria-hidden="true">•</span>
        </a>
      </li>
      <li class="route-step">
        <a href="/javascript/idee/${e(ideaId)}/">
          <span class="route-index">03</span>
          <span class="route-mark" style="--route-color:#7dd3fc" aria-hidden="true">JS</span>
          <span class="route-name">JavaScript</span>
          <span class="route-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    </ol>
  </div>`;
}

function renderDetail(id) {
  const idea = findIdea(id);
  if (!idea) {
    app.innerHTML = emptyState(
      "Project niet gevonden",
      "Dit project bestaat niet meer of de link is oud.",
      '<a class="btn" href="#/">Naar alle projecten</a>'
    );
    return;
  }

  const progress = ideaProgress(idea);
  if (!pro.isIdeaUnlocked(idea)) {
    renderLockedDetail(idea);
    return;
  }
  // Onthoud dit project, zodat de homepagina "Verder waar je was" kan tonen.
  store.setLastProject(idea.id);
  const doneSet = new Set(store.getProgress(idea.id).steps);
  document.title = `${ct(idea.title)} — EasyCodey`;
  const backHref = idea.custom ? "#/mijn-ideeen" : "#/";
  const backLabel = idea.custom ? "Mijn ideeën" : "Alle projecten";

  const stepsHtml = idea.steps
    .map((step, index) => {
      const done = doneSet.has(index);
      return `<div class="step${done ? " done" : ""}">
        <div class="step-head">
          <button class="step-check" type="button" data-action="toggle-step" data-idea-id="${e(
            idea.id
          )}" data-step-index="${index}" aria-pressed="${done}" aria-label="Stap ${index + 1} ${
        done ? "nog niet afgerond" : "afronden"
      }">✓</button>
          <div class="step-title-wrap">
            <span class="step-num">Stap ${index + 1}</span>
            <h3 class="step-title">${e(ct(step.title))}</h3>
          </div>
        </div>
        <div class="step-body">
          <p>${e(ct(step.text))}</p>
          ${step.code ? codeBlock(step.code, "scratch", { ideaId: idea.id, stepIndex: index }) : ""}
          <div class="step-actions">
            <button class="ask-ai" type="button" data-action="ask-step" data-idea-id="${e(
              idea.id
            )}" data-step-index="${index}">✦ Vraag AI over deze stap</button>
          </div>
        </div>
      </div>`;
    })
    .join("");

  const next = nextIdeasFor(idea)
    .map(
      (item) => `<a class="next-item" href="#/idee/${encodeURIComponent(item.id)}">
        <span class="next-emoji" aria-hidden="true">${e(item.emoji)}</span>
        <span>${e(item.title)}</span>
      </a>`
    )
    .join("");

  app.innerHTML = `<div class="detail" data-idea-id="${e(idea.id)}">
    <a class="back-link" href="${backHref}">← ${backLabel}</a>
    ${renderQuizBanner(store.getStats(allIdeas()))}

    <header class="detail-hero">
      <div class="detail-cover">
        <img src="${e(coverFor(idea))}" alt="Omslagillustratie voor ${e(ct(idea.title))}" width="800" height="450" />
        <span class="detail-cover-emoji" aria-hidden="true">${e(idea.emoji)}</span>
        <span class="detail-cover-cat">${CATEGORY_META[idea.category]?.emoji || "🧰"} ${e(ct(idea.category))}</span>
      </div>
      <div class="detail-hero-body">
        <div class="detail-title-row">
          <h1>${e(ct(idea.title))}</h1>
        </div>
        <div class="detail-meta">
          <span class="meta-pill">${CATEGORY_META[idea.category]?.emoji || "🧰"} ${e(ct(idea.category))}</span>
          <span class="meta-pill">🎚 ${e(ct(idea.level))}</span>
          <span class="meta-pill">⏱ ${e(ct(idea.time))}</span>
          <span class="meta-pill">${idea.steps.length} stappen</span>
          ${idea.custom ? '<span class="meta-pill">✦ Eigen project</span>' : ""}
        </div>
        <p class="detail-summary">${e(ct(idea.summary))}</p>
      </div>
    </header>

    <p class="input-help input-help-inline" role="note">
      <span class="input-help-icon" aria-hidden="true">⌨</span>
      <span><strong>Moet je iets typen?</strong> Vraagt dit project om invoer, dan verschijnt bovenaan je scherm een venster met de vraag en een tekstvak. Typ daar je antwoord en druk op <kbd>Enter</kbd>.</span>
    </p>

    <section class="project-view is-app" data-project-view data-idea-id="${e(idea.id)}">
      <div class="project-view-bar">
        <div class="view-tabs" role="tablist" aria-label="Weergave">
          <button type="button" class="view-tab is-active" role="tab" aria-selected="true" data-view-tab="app">👀 Bekijk de demo</button>
          <button type="button" class="view-tab" role="tab" aria-selected="false" tabindex="-1" data-view-tab="code">📖 Bekijk de code</button>
        </div>
        <div class="view-extras">
          <button class="btn brand" type="button" data-action="play-idea" data-idea-id="${e(
            idea.id
          )}">🚀 Gebruik de code</button>
          <button class="btn ghost" type="button" data-action="program-idea" data-idea-id="${e(
            idea.id
          )}">⌨ Programmeer zelf</button>
          <button class="btn ghost" type="button" data-action="download-idea" data-idea-id="${e(
            idea.id
          )}">⤓ Download .py</button>
          <a class="btn ghost" href="#/oefen?idee=${encodeURIComponent(idea.id)}&van=1&tot=${idea.steps.length}">🎯 Oefen dit project</a>
          <button class="btn ghost" type="button" data-action="copy-idea-code" data-idea-id="${e(
            idea.id
          )}">Kopieer alle code</button>
          <a class="link-btn" href="idee/${encodeURIComponent(idea.id)}/">Vaste projectpagina</a>
        </div>
      </div>
      <p class="view-hint" data-view-hint>De demo werkt meteen, ook offline. Wil je het echte programma? Kies <strong>🚀 Gebruik de code</strong>.</p>
      <div class="preview-panel" data-view-panel="app">
        <div class="preview-stage" data-preview-stage>
          <div class="preview-fallback">
            <span class="preview-fallback-emoji" aria-hidden="true">${e(idea.emoji)}</span>
            <strong>${e(ct(idea.title))}</strong>
            <p>${e(ct(idea.summary))}</p>
          </div>
        </div>
        <p class="preview-caption"><strong>Dit is een korte demo.</strong> Alle code en uitleg staan bij <em>📖 Bekijk de code</em>. Het echte programma start je met <em>🚀 Gebruik de code</em>.</p>
      </div>

    <div class="detail-grid">
      <div class="detail-main">
        <section class="panel">
          <h2><span class="h2-num">1</span> Waar gaat dit over?</h2>
          <p>${e(ct(idea.description))}</p>
        </section>

        <section class="panel">
          <h2><span class="h2-num">2</span> Wat leer je?</h2>
          <div class="learn-grid">${(idea.learn || [])
            .map((item) => `<span class="learn-item">${e(ctSkill(item))}</span>`)
            .join("")}</div>
        </section>

        <section class="panel">
          <h2><span class="h2-num">3</span> Stap voor stap</h2>
          <div class="steps">${stepsHtml}</div>
        </section>

        ${
          idea.tips?.length
            ? `<section class="panel">
                <h2><span class="h2-num">4</span> Tips</h2>
                <ul class="tips">${idea.tips.map((tip) => `<li>${e(ct(tip))}</li>`).join("")}</ul>
              </section>`
            : ""
        }

        <section class="panel project-challenge">
          <h2><span class="h2-num">${idea.tips?.length ? 5 : 4}</span> ${t("Uitdaging (zelf proberen)")}</h2>
          <p class="muted">${t("Geen kant-en-klare oplossing: probeer dit zelf te bouwen.")}</p>
          <ul class="tips">
            <li>${t("Voeg iets extra's toe, zoals een score, teller of nieuw level.")}</li>
            <li>${t("Verander de teksten, kleuren of regels en maak je eigen versie.")}</li>
            <li>${t("Bedenk één nieuwe functie en test stap voor stap of die werkt.")}</li>
          </ul>
        </section>
      </div>

      <aside class="detail-side">
        <div class="side-card progress-card">
          <h3>Jouw voortgang</h3>
          <div class="progress-big">
            ${progressRing(progress.pct)}
            <div class="progress-copy"><strong>${progress.pct}%</strong><span>${progress.done}/${progress.total} stappen</span></div>
          </div>
          <div class="progress-bar"><i style="width:${progress.pct}%"></i></div>
          <p class="progress-note">${progress.isDone ? "Project afgerond. Goed bezig!" : "Vink een stap af zodra je code werkt."}</p>
          <div class="side-actions">
            <button class="btn brand" type="button" data-action="complete-idea" data-idea-id="${e(
              idea.id
            )}" data-total="${idea.steps.length}" ${progress.isDone ? "disabled" : ""}>${
        progress.isDone ? "✓ Afgerond" : "Markeer als afgerond"
      }</button>
            <button class="btn ghost" type="button" data-action="ask-current" data-idea-id="${e(
              idea.id
            )}">✦ Vraag AI om hulp</button>
          </div>
          <button class="reset-link" type="button" data-action="reset-idea" data-idea-id="${e(
            idea.id
          )}">Voortgang resetten</button>
        </div>

        ${routeCard(idea.id)}

        <div class="side-card">
          <h3>Over dit project</h3>
          <div class="side-fact"><span>Categorie</span><strong>${e(ct(idea.category))}</strong></div>
          <div class="side-fact"><span>Niveau</span><strong>${e(ct(idea.level))}</strong></div>
          <div class="side-fact"><span>Tijdsduur</span><strong>${e(ct(idea.time))}</strong></div>
          <div class="side-fact"><span>Stappen</span><strong>${idea.steps.length}</strong></div>
        </div>

        ${
          next
            ? `<div class="side-card"><h3>Hierna doen</h3><div class="next-list">${next}</div></div>`
            : ""
        }

        ${
          idea.custom
            ? `<div class="side-card"><h3>Eigen project</h3><button class="btn ghost" type="button" data-action="delete-custom" data-idea-id="${e(
                idea.id
              )}">Verwijder dit project</button></div>`
            : ""
        }
      </aside>
    </div>
    </section>
  </div>`;
  loadPreviews().then((module) => {
    if (!app.isConnected) return;
    if (module && typeof module.mountProjectView === "function") {
      module.mountProjectView(app);
    } else {
      showCodeFallback(app);
    }
  });
}

/* ------------------------------ leerpad ------------------------------ */

function renderRoadmap(params = new URLSearchParams()) {
  if (params.get("categorie") && CATEGORIES.includes(params.get("categorie"))) {
    roadCategory = params.get("categorie");
  }

  const ideas = allIdeas();
  const stats = store.getStats(ideas);
  const categoryChips = [
    `<button class="chip" type="button" data-road-category="Alle">${t("Alles")}</button>`,
    ...CATEGORIES.map(
      (category) =>
        `<button class="chip" type="button" data-road-category="${e(category)}">${
          CATEGORY_META[category].emoji
        } ${e(ct(category))}</button>`
    )
  ].join("");

  const sections = LEVELS.map((level) => {
    const levelIdeas = ideas.filter(
      (idea) => idea.level === level && (roadCategory === "Alle" || idea.category === roadCategory)
    );
    if (!levelIdeas.length) return "";
    return `<section class="level-section" data-level="${e(level)}">
      <div class="level-head">
        <span class="level-dot" aria-hidden="true"></span>
        <h2>${e(ct(level))}</h2>
        <span class="badge-level" data-level="${e(level)}">${levelIdeas.length} projecten</span>
      </div>
      <p>${
        level === "Beginner"
          ? "Bouw eerst een stevige basis met invoer, keuzes en herhaling."
          : level === "Gemiddeld"
            ? "Combineer functies, bestanden en externe bibliotheken."
            : "Werk aan grotere projecten met architectuur, data en foutafhandeling."
      }</p>
      <div class="road-list">
        ${levelIdeas
          .map((idea, index) => {
            const progress = ideaProgress(idea);
            const unlocked = pro.isIdeaUnlocked(idea);
            return `<a class="road-item${progress.isDone ? " done" : ""}${
              unlocked ? "" : " is-locked"
            }" href="#/idee/${encodeURIComponent(idea.id)}" title="${e(ct(idea.title))}">
              <span class="road-num">${!unlocked ? "🔒" : progress.isDone ? "✓" : index + 1}</span>
              <span class="road-label">${e(ct(idea.title))}</span>
            </a>`;
          })
          .join("")}
      </div>
    </section>`;
  }).join("");

  app.innerHTML = `<div class="road-hero">
    <p class="eyebrow">EasyCodey · leerpad</p>
    <h1>Van eerste regel naar echt project.</h1>
    <p>Volg de niveaus op je eigen tempo. Je voortgang wordt per project bewaard.</p>
    <div class="hero-actions">
      <button class="btn ghost" type="button" data-action="random-idea">🎲 Verras me</button>
      <button class="btn" type="button" data-action="open-generator">✦ AI-idee maken</button>
    </div>
  </div>

  <div class="side-card road-progress">
    <div class="progress-big"><strong>${stats.percent}%</strong><span>${stats.stepsDone}/${stats.stepsTotal} stappen</span></div>
    <div class="progress-bar"><i style="width:${stats.percent}%"></i></div>
    <p>${stats.completed} van ${ideas.length} projecten afgerond.</p>
  </div>

  <div class="chips roadmap-chips">${categoryChips}</div>
  <div class="roadmap">${sections || emptyState("Geen projecten in deze categorie", "Kies een andere categorie.")}</div>`;

  document.querySelectorAll("[data-road-category]").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.roadCategory === roadCategory);
  });
  document.title = t("Leerpad — EasyCodey");
}

/* ------------------------------ gericht oefenen ------------------------------ */

function practiceRange(params, idea) {
  const total = idea.steps.length;
  const single = Number.parseInt(params.get("stap") || "", 10);
  const fromParam = Number.parseInt(params.get("van") || "", 10);
  const toParam = Number.parseInt(params.get("tot") || "", 10);
  let from = Number.isFinite(single) ? single : Number.isFinite(fromParam) ? fromParam : 1;
  let to = Number.isFinite(single) ? single : Number.isFinite(toParam) ? toParam : total;
  from = Math.min(Math.max(from, 1), total);
  to = Math.min(Math.max(to, from), total);
  return { from, to };
}

function practiceItems(ideaId, index) {
  const idea = findIdea(ideaId);
  const step = idea?.steps[index];
  return idea && step ? { idea, step, index } : null;
}

/* VERBUM-inspiratie: een korte sessie van vijf minuten, twee richtingen
   (code ↔ uitleg) en een samenvatting aan het einde. */
const PRACTICE_SESSION_MS = 5 * 60 * 1000;

function practiceKey(ideaId, index) {
  return `${ideaId}::${index}`;
}

function practiceHref(selection) {
  if (!selection) return "#/oefen";
  if (selection.mode === "alle") return "#/oefen?modus=alle";
  if (selection.mode === "herhaling" || !selection.ideaId) return "#/oefen";
  return `#/oefen?idee=${encodeURIComponent(selection.ideaId)}&van=${selection.from}&tot=${selection.to}`;
}

function notePracticeResult(item, kind) {
  if (!practiceSession || !item) return;
  practiceSession.results[practiceKey(item.idea.id, item.index)] = kind;
}

function resetPracticeTimer() {
  if (practiceTimerId !== null) {
    window.clearInterval(practiceTimerId);
    practiceTimerId = null;
  }
}

function startPracticeTimer() {
  resetPracticeTimer();
  practiceTimerId = window.setInterval(() => {
    if (!practiceSession || practiceSession.finished || !document.querySelector("[data-practice]")) {
      resetPracticeTimer();
      return;
    }
    const remaining = Math.max(0, practiceSession.endsAt - Date.now());
    const seconds = Math.ceil(remaining / 1000);
    const timerEl = document.querySelector("#practice-timer");
    if (timerEl) {
      timerEl.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
      timerEl.closest(".practice-timer")?.classList.toggle("is-low", seconds <= 30);
    }
    if (remaining <= 0) finishPracticeSession();
  }, 1000);
}

function finishPracticeSession({ extend = false } = {}) {
  if (!practiceSession || practiceSession.finished && !extend) return;
  if (extend) {
    practiceSession.finished = false;
    practiceSession.endsAt = Date.now() + PRACTICE_SESSION_MS;
    renderPracticeScreen();
    startPracticeTimer();
    return;
  }
  practiceSession.finished = true;
  resetPracticeTimer();
  renderPracticeSummary();
}

function renderPracticeSummary() {
  const session = practiceSession;
  if (!session) return;
  const values = Object.values(session.results || {});
  const good = values.filter((value) => value === "good").length;
  const hard = values.filter((value) => value === "hard").length;
  const minutes = Math.max(1, Math.round((Date.now() - session.startedAt) / 60000));

  app.innerHTML = `<div class="practice-page" data-practice-summary>
    <a class="back-link" href="#/voortgang">← ${t("Terug naar voortgang")}</a>
    <section class="panel practice-summary">
      <p class="eyebrow">${t("EasyCodey · sessie klaar")}</p>
      <h1>${t("Mooi gewerkt!")}</h1>
      <p>${t("Je hebt weer een paar stappen geoefend. Elke korte sessie helpt.")}</p>
      <div class="practice-summary-stats">
        <div><strong>${session.seenPositions.length}</strong><span>${t("stappen bekeken")}</span></div>
        <div><strong>${good}</strong><span>${t("goed afgerond")}</span></div>
        <div><strong>${hard}</strong><span>${t("nog lastig")}</span></div>
        <div><strong>${minutes}</strong><span>${t("minuten gewerkt")}</span></div>
      </div>
      <div class="hero-actions practice-summary-actions">
        <button class="btn brand" type="button" data-action="practice-extend">⏱ ${t("Nog vijf minuten")}</button>
        <button class="btn ghost" type="button" data-action="practice-restart">↻ ${t("Opnieuw oefenen")}</button>
        <a class="btn ghost" href="#/voortgang">${t("Naar je voortgang")}</a>
        <a class="btn ghost" href="#/oefen?modus=alle">⚠ ${t("Lastige stappen")}</a>
      </div>
    </section>
  </div>`;
  document.title = `${t("Sessie klaar")} — EasyCodey`;
}

function renderPractice(params) {
  resetPracticeTimer();
  const ideaId = String(params.get("idee") || "");
  const showAll = params.get("modus") === "alle";
  let items = [];
  let title = t("Slimme herhaling");
  let lead = t("Oefen precies de stappen die jij lastig vond. Elke goede herhaling schuift de volgende keer verder omhoog.");
  let selection = { ideaId: "", from: 1, to: 1, mode: "herhaling" };

  if (ideaId) {
    const idea = findIdea(ideaId);
    if (!idea || !idea.steps.length) {
      app.innerHTML = emptyState(
        t("Project niet gevonden"),
        t("Dit project bestaat niet meer of de link is oud."),
        '<a class="btn" href="#/">' + t("Naar alle projecten") + "</a>"
      );
      document.title = t("Niet gevonden — EasyCodey");
      return;
    }
    const { from, to } = practiceRange(params, idea);
    items = Array.from({ length: to - from + 1 }, (_, offset) =>
      practiceItems(idea.id, from - 1 + offset)
    ).filter(Boolean);
    title = t("Gericht oefenen");
    lead = `${e(idea.emoji)} ${e(ct(idea.title))} · ${t("stap")} ${from}–${to}`;
    selection = { ideaId: idea.id, from, to, mode: "project" };
  } else {
    const entries = showAll ? store.getDifficultSteps() : store.getDueDifficultSteps();
    items = entries.map((entry) => practiceItems(entry.ideaId, entry.stepIndex)).filter(Boolean);
    selection = { ideaId: "", from: 1, to: 1, mode: showAll ? "alle" : "herhaling" };
  }

  if (ideaId) store.savePracticeSelection(selection);
  practiceSession = {
    items,
    position: 0,
    ideaId,
    showAll,
    title,
    lead,
    selection,
    direction: "code",
    revealed: false,
    seenPositions: [],
    results: {},
    startedAt: Date.now(),
    endsAt: Date.now() + PRACTICE_SESSION_MS,
    finished: false
  };
  if (!items.length) {
    const hasWaiting = store.getDifficultSteps().length > 0;
    app.innerHTML = `<div class="practice-page">
      <a class="back-link" href="#/voortgang">← ${t("Terug naar voortgang")}</a>
      ${emptyState(
        t("Niets te oefenen op dit moment"),
        hasWaiting
          ? t("Je lastige stappen zijn nog even niet aan de beurt. Kom later terug of bekijk ze allemaal.")
          : t("Er zijn nog geen lastige stappen. Probeer de blokeditor; als een blok niet werkt, komt de stap hier terecht."),
        `<div class="hero-actions">
          ${
            hasWaiting
              ? `<a class="btn brand" href="#/oefen?modus=alle">${t("Bekijk alle lastige stappen")}</a>`
              : `<a class="btn brand" href="#/">${t("Kies een project")}</a>`
          }
          <a class="btn ghost" href="#/voortgang">${t("Naar je voortgang")}</a>
        </div>`
      )}
    </div>`;
    document.title = `${t("Gericht oefenen")} — EasyCodey`;
    return;
  }

  renderPracticeScreen(title, lead);
  startPracticeTimer();
}

function renderPracticeScreen(title, lead) {
  const session = practiceSession;
  if (!session?.items.length) {
    renderPractice(new URLSearchParams(location.hash.split("?")[1] || ""));
    return;
  }
  session.title = title || session.title || t("Gericht oefenen");
  session.lead = lead || session.lead || "";

  const position = Math.min(session.position, session.items.length - 1);
  session.position = position;
  const current = session.items[position];
  const done = store.getProgress(current.idea.id).steps.includes(current.index);
  const difficult = store.isStepDifficult(current.idea.id, current.index);
  const stepTitle = `${t("Stap")} ${current.index + 1}: ${e(ct(current.step.title))}`;
  if (!session.seenPositions.includes(position)) session.seenPositions.push(position);

  const hasCode = Boolean(String(current.step.code || "").trim());
  const codeFirst = hasCode && session.direction !== "uitleg";
  const prompt = !hasCode
    ? t("Lees de uitleg en probeer de stap zelf.")
    : codeFirst
      ? t("Wat doet deze code?")
      : t("Schrijf de code bij deze uitleg.");
  const codeMarkup = codeBlock(current.step.code, "scratch", {
    ideaId: current.idea.id,
    stepIndex: current.index
  });
  const textMarkup = `<p class="practice-text">${e(ct(current.step.text))}</p>`;
  const shown = codeFirst ? codeMarkup : textMarkup;
  const answer = codeFirst ? textMarkup : codeMarkup;
  const revealLabel = codeFirst ? t("Toon de uitleg") : t("Toon de code");

  const list = session.items
    .map((item, index) => {
      const itemDone = store.getProgress(item.idea.id).steps.includes(item.index);
      const itemHard = store.isStepDifficult(item.idea.id, item.index);
      const classes = ["practice-list-item", index === position ? "is-current" : "", itemDone ? "is-done" : ""]
        .filter(Boolean)
        .join(" ");
      return `<button class="${classes}" type="button" data-action="practice-jump" data-position="${index}">
        <span class="practice-list-num">${index + 1}</span>
        <span class="practice-list-copy">
          <strong>${e(ct(item.idea.title))}</strong>
          <span>${t("Stap")} ${item.index + 1}: ${e(ct(item.step.title))}</span>
        </span>
        <span class="practice-list-flags">${itemHard ? "⚠" : ""}${itemDone ? "✓" : ""}</span>
      </button>`;
    })
    .join("");

  app.innerHTML = `<div class="practice-page" data-practice>
    <a class="back-link" href="#/voortgang">← ${t("Terug naar voortgang")}</a>
    <header class="practice-hero">
      <div>
        <p class="eyebrow">${t("EasyCodey · gericht oefenen")}</p>
        <h1>${title}</h1>
        <p>${lead}</p>
      </div>
      <div class="practice-meta">
        <div class="practice-timer" aria-label="${t("Tijd over in deze sessie")}">
          <strong id="practice-timer">${String(Math.floor(Math.max(0, session.endsAt - Date.now()) / 60000)).padStart(2, "0")}:${String(Math.ceil((Math.max(0, session.endsAt - Date.now()) % 60000) / 1000)).padStart(2, "0")}</strong>
          <span>${t("minuten over")}</span>
        </div>
        <div class="practice-progress" aria-label="${t("Voortgang van deze oefensessie")}">
          <strong>${position + 1}/${session.items.length}</strong>
          <span>${t("stappen in deze sessie")}</span>
        </div>
      </div>
    </header>

    <div class="practice-layout">
      <section class="panel practice-card">
        <div class="practice-card-head">
          <span class="practice-kicker">${t("Nu aan de beurt")}</span>
          ${difficult ? `<span class="practice-hard-badge">⚠ ${t("Lastige stap")}</span>` : ""}
        </div>
        <div class="practice-directions" role="group" aria-label="${t("Kies een oefenrichting")}">
          <button class="practice-direction${codeFirst ? " is-active" : ""}" type="button" data-action="practice-direction" data-direction="code" ${hasCode ? "" : "disabled"}>💻 ${t("Code → uitleg")}</button>
          <button class="practice-direction${!codeFirst ? " is-active" : ""}" type="button" data-action="practice-direction" data-direction="uitleg" ${hasCode ? "" : "disabled"}>📖 ${t("Uitleg → code")}</button>
        </div>
        <h2>${stepTitle}</h2>
        <p class="practice-prompt">${prompt}</p>
        ${shown}
        ${hasCode ? "" : `<p class="practice-note">${t("Deze stap heeft geen apart codevoorbeeld.")}</p>`}
        ${
          session.revealed || !hasCode
            ? `<div class="practice-answer">${t("Antwoord")}${answer}</div>`
            : `<button class="btn ghost practice-reveal" type="button" data-action="practice-reveal">👀 ${revealLabel}</button>`
        }
        <div class="practice-actions">
          <a class="btn ghost" href="#/idee/${encodeURIComponent(current.idea.id)}?play=1">👀 ${t("Bekijk de demo")}</a>
          <button class="btn ghost" type="button" data-action="practice-hard">😕 ${t("Dit was lastig")}</button>
          ${
            done
              ? `<button class="btn brand" type="button" data-action="practice-next">${t("Volgende")} →</button>`
              : `<button class="btn brand" type="button" data-action="practice-done">✓ ${t("Markeer als klaar")}</button>`
          }
        </div>
        <div class="practice-nav">
          <button class="btn ghost tiny" type="button" data-action="practice-prev" ${position === 0 ? "disabled" : ""}>← ${t("Vorige")}</button>
          <button class="btn ghost tiny" type="button" data-action="practice-next" ${position === session.items.length - 1 ? "disabled" : ""}>${t("Volgende")} →</button>
          <button class="link-btn" type="button" data-action="practice-finish">✓ ${t("Sessie afsluiten")}</button>
        </div>
        <p class="practice-tip">${t("Tip")}: ${t("Voer de code uit. Gaat iets mis? Dan zet EasyCoach deze stap meteen bij je lastige stappen.")}</p>
      </section>

      <aside class="panel practice-side">
        <div class="practice-side-head">
          <h2>${t("Deze sessie")}</h2>
          <span>${session.items.length}</span>
        </div>
        <div class="practice-list">${list}</div>
      </aside>
    </div>
  </div>`;

  document.title = `${t("Gericht oefenen")} — EasyCodey`;
}

function advancePractice() {
  if (!practiceSession?.items.length) return;
  practiceSession.position = Math.min(practiceSession.position + 1, practiceSession.items.length - 1);
  practiceSession.revealed = false;
  renderPracticeScreen();
}

function exportDifficultSteps() {
  const entries = store.getDifficultSteps();
  if (!entries.length) {
    toast(t("Nog geen lastige stappen om te exporteren."));
    return;
  }
  const lines = entries.map((entry) => {
    const idea = findIdea(entry.ideaId);
    const step = idea?.steps[entry.stepIndex];
    const when = entry.dueAt > Date.now() ? t("later") : t("nu");
    return `${ct(idea?.title || entry.ideaId)} — ${t("Stap")} ${entry.stepIndex + 1}: ${ct(step?.title || "")} (${entry.misses}× ${t("lastig")} · ${when})`;
  });
  downloadText("easycodey-lastige-stappen.txt", lines.join("\n"));
  toast(t("Lastige stappen gedownload."));
}

/* ------------------------------ voortgang ------------------------------ */

function renderProgressOverview() {
  const ideas = allIdeas();
  const stats = store.getStats(ideas);
  const items = ideas.map((idea) => ({ idea, progress: ideaProgress(idea) }));
  const inProgress = items.filter(({ progress }) => progress.done > 0 && !progress.isDone);
  const almost = inProgress
    .filter(({ progress }) => progress.pct >= 70 || progress.total - progress.done <= 2)
    .sort((a, b) => b.progress.pct - a.progress.pct)
    .slice(0, 6);

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const weekStart = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const todayCount = items.filter(({ progress }) => progress.updatedAt >= todayStart.getTime()).length;
  const weekCount = items.filter(({ progress }) => progress.updatedAt >= weekStart).length;

  const concepts = new Map();
  for (const { idea, progress } of items) {
    for (const rawConcept of idea.learn || []) {
      const label = String(rawConcept || "").trim();
      if (!label) continue;
      const key = label.toLocaleLowerCase("nl-NL");
      const group = concepts.get(key) || { label, total: 0, done: 0, projects: 0 };
      group.total += progress.total;
      group.done += progress.done;
      group.projects += 1;
      concepts.set(key, group);
    }
  }
  const conceptRows = [...concepts.values()]
    .filter((group) => group.total > 0)
    .map((group) => ({ ...group, pct: Math.round((group.done / group.total) * 100) }))
    .sort((a, b) => b.pct - a.pct || b.total - a.total || a.label.localeCompare(b.label, "nl"))
    .slice(0, 12)
    .map(
      (group) => `<div class="bar-row">
        <span class="bar-label">${e(ctSkill(group.label))}</span>
        <span class="bar-track" aria-hidden="true"><i style="width:${group.pct}%"></i></span>
        <span class="bar-value">${group.done}/${group.total}</span>
      </div>`
    )
    .join("");

  const lastPractice = store.getPracticeSelection();
  const resumePractice = lastPractice
    ? (() => {
        const idea = lastPractice.ideaId ? findIdea(lastPractice.ideaId) : null;
        const label =
          lastPractice.mode === "alle"
            ? t("Alle lastige stappen")
            : lastPractice.mode === "herhaling"
              ? t("Slimme herhaling")
              : `${ct(idea?.title || lastPractice.ideaId)} · ${t("stap")} ${lastPractice.from}–${lastPractice.to}`;
        return `<a class="practice-resume" href="${practiceHref(lastPractice)}">
          <span class="practice-resume-icon" aria-hidden="true">⏱</span>
          <span class="practice-resume-copy"><strong>${t("Verder waar je bleef")}</strong><small>${e(label)}</small></span>
          <span aria-hidden="true">→</span>
        </a>`;
      })()
    : "";

  const difficult = store.getDifficultSteps();
  const dueCount = difficult.filter((entry) => entry.dueAt <= Date.now()).length;
  const difficultRows = difficult
    .slice(0, 8)
    .map((entry) => {
      const idea = findIdea(entry.ideaId);
      const step = idea?.steps[entry.stepIndex];
      const due = entry.dueAt <= Date.now();
      const days = Math.max(1, Math.ceil((entry.dueAt - Date.now()) / (24 * 60 * 60 * 1000)));
      const when = due ? t("nu te oefenen") : days === 1 ? t("morgen") : `${days} ${t("dagen")}`;
      return `<a class="difficult-item${due ? " is-due" : ""}" href="#/oefen?idee=${encodeURIComponent(
        entry.ideaId
      )}&stap=${entry.stepIndex + 1}">
        <span class="difficult-mark" aria-hidden="true">⚠</span>
        <span class="difficult-copy">
          <strong>${e(ct(idea?.title || entry.ideaId))}</strong>
          <span>${t("Stap")} ${entry.stepIndex + 1}: ${e(ct(step?.title || ""))}</span>
        </span>
        <span class="difficult-meta">${entry.misses}× ${t("lastig")} · ${when}</span>
      </a>`;
    })
    .join("");

  const categoryRows = CATEGORIES.map((category) => {
    const list = items.filter(({ idea }) => idea.category === category);
    const done = list.filter(({ progress }) => progress.isDone).length;
    const pct = list.length ? Math.round((done / list.length) * 100) : 0;
    return `<div class="bar-row">
      <span class="bar-label">${CATEGORY_META[category].emoji} ${e(ct(category))}</span>
      <span class="bar-track" aria-hidden="true"><i style="width:${pct}%"></i></span>
      <span class="bar-value">${done}/${list.length}</span>
    </div>`;
  }).join("");

  const levelRows = LEVELS.map((level) => {
    const list = items.filter(({ idea }) => idea.level === level);
    const done = list.filter(({ progress }) => progress.isDone).length;
    const pct = list.length ? Math.round((done / list.length) * 100) : 0;
    return `<div class="bar-row">
      <span class="bar-label"><span class="badge-level" data-level="${e(level)}">${e(ct(level))}</span></span>
      <span class="bar-track" aria-hidden="true"><i style="width:${pct}%"></i></span>
      <span class="bar-value">${done}/${list.length}</span>
    </div>`;
  }).join("");

  const almostRows = almost
    .map(({ idea, progress }) => {
      const left = progress.total - progress.done;
      return `<a class="almost-item" href="#/idee/${encodeURIComponent(idea.id)}">
        <span class="almost-emoji" aria-hidden="true">${e(idea.emoji)}</span>
        <span class="almost-copy">
          <strong>${e(ct(idea.title))}</strong>
          <span>${left} ${left === 1 ? "stap" : "stappen"} te gaan · ${progress.pct}%</span>
        </span>
        <span class="almost-bar" aria-hidden="true"><i style="width:${progress.pct}%"></i></span>
      </a>`;
    })
    .join("");

  const diplomaNeed = Math.max(0, 10 - stats.completed);
  const levelStatus = LEVELS.map((level) => {
    const list = items.filter(({ idea }) => idea.level === level);
    const done = list.filter(({ progress }) => progress.isDone).length;
    return { level, done, total: list.length, need: Math.max(0, 5 - done) };
  }).sort((a, b) => a.need - b.need)[0];
  const diplomaHint =
    stats.completed >= 10
      ? "Je grote diploma is klaar om te printen."
      : `Nog ${diplomaNeed} ${diplomaNeed === 1 ? "project" : "projecten"} tot je grote diploma.${
          levelStatus && levelStatus.need === 0 ? ` Je ${levelStatus.level}-diploma is al klaar!` : ""
        }`;

  app.innerHTML = `<div class="overview-page">
    <div class="overview-hero">
      <div class="overview-hero-copy">
        <p class="eyebrow">EasyCodey · jouw voortgang</p>
        <h1>Je ziet meteen hoe ver je bent.</h1>
        <p>Alles hier komt uit jouw eigen browser. Je voortgang wordt nooit verstuurd.</p>
        <div class="hero-actions">
          <a class="btn brand" href="#/oefen">🎯 Gericht oefenen</a>
          <a class="btn ghost" href="#/diploma">🎓 ${stats.completed >= 10 ? "Bekijk je diploma" : "Op weg naar je diploma"}</a>
          <button class="btn ghost" type="button" data-action="share-progress">🔗 Deel mijn voortgang</button>
          <a class="btn ghost" href="#/leerpad">Verder met het leerpad</a>
        </div>
        <p class="overview-diploma-hint">${e(diplomaHint)}</p>
      </div>
      <div class="overview-donut-wrap">
        <div class="overview-donut" style="--pct:${stats.percent}">
          <div class="overview-donut-inner"><strong>${stats.percent}%</strong><span>van alle stappen</span></div>
        </div>
        <p>${stats.stepsDone} van ${stats.stepsTotal} stappen</p>
      </div>
    </div>

    ${resumePractice}

    <div class="overview-stats">
      <div class="stat"><strong>${stats.completed}</strong><span>projecten afgerond</span></div>
      <div class="stat"><strong>${inProgress.length}</strong><span>projecten bezig</span></div>
      <div class="stat"><strong>${todayCount}</strong><span>vandaag actief</span></div>
      <div class="stat"><strong>${weekCount}</strong><span>deze week actief</span></div>
    </div>

    ${renderStreakPanel()}
    ${renderQuizBanner(stats)}

    <div class="overview-grid">
      <section class="panel overview-panel">
        <h2>Per categorie</h2>
        <p class="panel-lead">Afgeronde projecten per categorie.</p>
        <div class="bar-chart">${categoryRows}</div>
      </section>
      <section class="panel overview-panel">
        <h2>Per niveau</h2>
        <p class="panel-lead">Zo zie je hoe je groeit van Beginner naar Gevorderd.</p>
        <div class="bar-chart">${levelRows}</div>
      </section>
    </div>

    <section class="panel overview-panel">
      <div class="overview-panel-head">
        <h2>${t("Voortgang per concept")}</h2>
        <span class="overview-pill">${concepts.size}</span>
      </div>
      <p class="panel-lead">${t("Zo zie je welke onderdelen van Scratch al goed gaan en welke nog aandacht nodig hebben.")}</p>
      <div class="bar-chart">${
        conceptRows || `<p class="muted">${t("Nog geen concepten gemeten. Begin met een project en vink stappen af.")}</p>`
      }</div>
    </section>

    <section class="panel overview-panel">
      <div class="overview-panel-head">
        <h2>${t("Lastige stappen")}</h2>
        <span class="overview-pill">${difficult.length}</span>
      </div>
      <p class="panel-lead">${
        dueCount
          ? `${dueCount} ${dueCount === 1 ? t("stap staat") : t("stappen staan")} ${t("nu klaar om te herhalen")}.`
          : t("Alles wat lastig was, is nu even niet aan de beurt. Goed bezig!")
      }</p>
      ${
        difficultRows ||
        `<p class="muted">${t("Nog geen lastige stappen. Probeer de blokeditor; als een blok niet werkt, zet dat de stap hier automatisch bij.")}</p>`
      }
      ${
        difficult.length
          ? `<div class="hero-actions practice-panel-actions">
              <a class="btn brand" href="#/oefen">${t("Oefen nu")}</a>
              <button class="btn ghost" type="button" data-action="export-difficult">⤓ ${t("Exporteer lijst")}</button>
              <button class="btn ghost" type="button" data-action="clear-difficult">${t("Lijst wissen")}</button>
            </div>`
          : ""
      }
    </section>

    <section class="panel overview-panel">
      <div class="overview-panel-head">
        <h2>Bijna klaar</h2>
        <span class="overview-pill">${almost.length}</span>
      </div>
      <p class="panel-lead">Deze projecten zijn bijna afgerond. Nog even doorzetten!</p>
      ${
        almostRows ||
        `<p class="muted">Nog geen projecten bijna klaar. Begin met een project en vink onderweg je stappen af.</p>`
      }
    </section>

    <section class="panel overview-panel overview-tip">
      <h2>Volgende stap</h2>
      <p>Kies een project dat je leuk vindt. Je hoeft niet alles in één keer te doen: één stap per dag is al genoeg.</p>
      <div class="hero-actions">
        <a class="btn brand" href="#/">Kies een project</a>
        <button class="btn ghost" type="button" data-action="random-idea">🎲 Verras me</button>
      </div>
    </section>
  </div>`;

  document.title = t("Jouw voortgang — EasyCodey");
}

/* ------------------------------ diploma ------------------------------ */

function renderDiploma() {
  const ideas = allIdeas();
  const stats = store.getStats(ideas);
  const active = store.getActiveProfile();
  const name = active?.name?.trim() || "Scratch-bouwer";
  const today = new Date().toLocaleDateString(localeTag(), {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const year = new Date().getFullYear();

  const bigUnlocked = stats.completed >= 10;
  const bigNeed = Math.max(0, 10 - stats.completed);
  const bigPct = Math.min(100, Math.round((stats.completed / 10) * 100));

  const certificate = ({
    id,
    title,
    unlocked,
    text,
    done,
    total,
    need,
    lockedText,
    kind = "",
    hideProgress = false
  }) => {
    const pct = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
    return `<article class="diploma-card${unlocked ? "" : " is-locked"}${
      kind ? ` diploma-${kind}` : ""
    } diploma-print-area" data-diploma-id="${e(id)}"${
      kind ? ` data-diploma-kind="${e(kind)}"` : ""
    }>
      <div class="diploma-inner">
        <div class="diploma-top">
          <span class="diploma-brand">✦ EasyCodey</span>
          <span class="diploma-id">${e(id)}</span>
        </div>
        <p class="diploma-kicker">${kind === "owner" ? "Eigenaarsdiploma" : "Diploma"}</p>
        <h2>${e(title)}</h2>
        ${
          unlocked
            ? `<p class="diploma-lead">Uitgereikt aan</p>
              <p class="diploma-name">${e(name)}</p>
              <p class="diploma-text">${e(text)}</p>
              <div class="diploma-footer">
                <span class="diploma-seal" aria-hidden="true">★</span>
                <span class="diploma-meta">${e(today)}<br />${e(id)}</span>
              </div>
              <div class="diploma-actions no-print">
                <button class="btn ghost diploma-print" type="button" data-action="print-diploma">🖨 Print of bewaar als pdf</button>
                <button class="btn ghost diploma-print" type="button" data-action="share-diploma" data-diploma-title="${e(
                  title
                )}" data-diploma-id="${e(id)}" data-diploma-kind="${e(kind)}">🔗 Deel dit diploma</button>
              </div>`
            : `<div class="diploma-locked">
                <span class="diploma-lock" aria-hidden="true">🔒</span>
                <p>${e(lockedText)}</p>
                ${
                  hideProgress
                    ? ""
                    : `<div class="progress-bar"><i style="width:${pct}%"></i></div>
                <p class="diploma-locked-meta">${done} van ${total} klaar${
                  need > 0 ? ` · nog ${need}` : ""
                }</p>`
                }
              </div>`
        }
      </div>
    </article>`;
  };

  const bigCertificate = certificate({
    id: `EC-${year}-PRO`,
    title: "Groot EasyCodey-diploma",
    unlocked: bigUnlocked,
    text: "Je hebt 10 Scratch-projecten helemaal afgerond en laten zien dat je stap voor stap kunt bouwen, testen en verbeteren.",
    done: stats.completed,
    total: 10,
    need: bigNeed,
    lockedText: `Nog ${bigNeed} ${bigNeed === 1 ? "project" : "projecten"} tot je grote diploma.`
  });

  const proStatus = pro.proStatus();
  const proCertificate = proStatus.active
    ? certificate({
        id: `EC-${year}-PLUS`,
        title: "EasyCodey Pro-certificaat",
        unlocked: true,
        kind: "pro",
        text: "Voor een nieuwsgierige bouwer die alle projecten openstelt, blijft oefenen en EasyCodey steunt in het maken van meer lessen.",
        done: 1,
        total: 1,
        need: 0
      })
    : "";

  // Het eigenaarsdiploma hoort bij het eigenaarsaccount, niet bij het
  // beheerpaneel. Zo kan de eigenaar het gewoon bij de andere diploma's
  // bekijken, printen en delen.
  const ownerUnlocked = Boolean(active?.isOwner);
  const ownerCertificate = ownerUnlocked
    ? certificate({
        id: `EC-${year}-OWNER`,
        title: "Diploma Bedrijfseigenaar",
        unlocked: true,
        kind: "owner",
        text: "Voor de oprichter en eigenaar van EasyCodey: voor het bouwen, beheren en blijven verbeteren van een gratis leerplek voor iedereen.",
        done: 1,
        total: 1,
        need: 0
      })
    : "";

  const levelCertificates = LEVELS.map((level) => {
    const list = ideas.filter((idea) => idea.level === level);
    const done = list.filter((idea) => ideaProgress(idea).isDone).length;
    const need = Math.max(0, 5 - done);
    return certificate({
      id: `EC-${year}-${level.slice(0, 3).toUpperCase()}`,
      title: `Diploma ${level}`,
      unlocked: need === 0,
      text: `Je hebt 5 projecten in het niveau ${level} afgerond. Je mag trots zijn op je doorzettingsvermogen.`,
      done,
      total: 5,
      need,
      lockedText: `Nog ${need} ${need === 1 ? "project" : "projecten"} in ${level} tot dit diploma.`
    });
  }).join("");

  app.innerHTML = `<div class="diploma-page">
    <div class="diploma-hero">
      <p class="eyebrow">EasyCodey · diploma</p>
      <h1>Een diploma voor jouw doorzetten.</h1>
      <p>Rond projecten af en verdien een mooi diploma. Je kunt het printen of als pdf bewaren.</p>
      <div class="hero-actions">
        <a class="btn ghost" href="#/voortgang">← Terug naar je voortgang</a>
        <a class="btn" href="#/">Kies een project</a>
      </div>
    </div>

    <div class="diploma-grid diploma-grid-main">
      ${bigCertificate}
    </div>

    ${
      proCertificate
        ? `<div class="diploma-section-head">
      <h2>Als Pro-lid</h2>
      <p>Dit certificaat hoort bij je actieve EasyCodey Pro.</p>
    </div>
    <div class="diploma-grid diploma-grid-main">
      ${proCertificate}
    </div>`
        : ""
    }

    ${
      ownerCertificate
        ? `<div class="diploma-section-head">
      <h2>Als eigenaar</h2>
      <p>Dit diploma hoort bij het eigenaarsaccount en is alleen zichtbaar als je daarmee bent ingelogd.</p>
    </div>
    <div class="diploma-grid diploma-grid-main">
      ${ownerCertificate}
    </div>`
        : ""
    }

    <div class="diploma-section-head">
      <h2>Diploma per niveau</h2>
      <p>Rond 5 projecten in hetzelfde niveau af.</p>
    </div>
    <div class="diploma-grid">${levelCertificates}</div>

    <section class="panel diploma-help no-print">
      <h2>Hoe verdien je een diploma?</h2>
      <ul>
        <li><strong>Groot diploma:</strong> 10 projecten helemaal afronden.</li>
        <li><strong>Niveau-diploma:</strong> 5 projecten in hetzelfde niveau afronden.</li>
        <li>Je naam komt van je profiel. Zonder account staat er <strong>Scratch-bouwer</strong>.</li>
        <li>Je voortgang blijft op dit toestel. Er wordt niets verstuurd.</li>
        <li>Delen gaat via de deelknop van je toestel of zet de tekst op je klembord. Jij bepaalt zelf waar het naartoe gaat.</li>
      </ul>
      <p class="muted">Tip: druk op <kbd>Ctrl</kbd> + <kbd>P</kbd> en kies <strong>Bewaar als pdf</strong> als je geen printer hebt.</p>
    </section>
  </div>`;

  document.title = t("Diploma — EasyCodey");
}

function printDiploma(button) {
  const card = button.closest(".diploma-card");
  if (!card) return;
  document.querySelectorAll(".diploma-card.is-printing").forEach((item) => item.classList.remove("is-printing"));
  card.classList.add("is-printing");
  document.body.classList.add("printing-diploma");
  const cleanup = () => {
    card.classList.remove("is-printing");
    document.body.classList.remove("printing-diploma");
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  try {
    window.print();
  } finally {
    cleanup();
  }
}

/* ------------------------------ mijn ideeën ------------------------------ */

function renderMyIdeas() {
  const ideas = store.getCustomIdeas().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  app.innerHTML = `<div class="road-hero">
    <p class="eyebrow">EasyCodey · ${t("Mijn projecten")}</p>
    <h1>${t("Mijn ideeën")}</h1>
    <p>${ideas.length ? (ideas.length + " " + t("eigen projecten. Ze staan lokaal op dit toestel bewaard.")) : t("Maak je eigen project met de AI-generator. Het wordt lokaal op dit toestel bewaard.")}</p>
    <div class="hero-actions">
      <button class="btn" type="button" data-action="open-generator">✦ AI-idee maken</button>
      <button class="btn ghost" type="button" data-action="export-ideas" ${ideas.length ? "" : "disabled"}>Exporteren</button>
      <button class="btn ghost" type="button" data-action="import-ideas">Importeren</button>
      <input type="file" id="import-file" accept="application/json,.json" hidden />
    </div>
  </div>

  <div class="notice-card">
    <strong>Let op:</strong> je voortgang en eigen projecten staan in localStorage. Op een ander apparaat begin je dus leeg.
    Gebruik exporteren/importeren om ze mee te nemen.
  </div>

  <div class="idea-grid">${
    ideas.length
      ? ideas.map(renderCard).join("")
      : emptyState(
          "Nog geen eigen projecten",
          "Beschrijf je idee en laat EasyCoach er een compleet stappenplan van maken.",
          '<button class="btn" type="button" data-action="open-generator">✦ Maak mijn eerste project</button>'
        )
  }</div>`;

  document.title = t("Mijn ideeën — EasyCodey");
}

/* ------------------------------ EasyCodey Pro ------------------------------ */

function payableHref(plan, url) {
  if (url) return url;
  const contact = serverConfig.proContactEmail || "yousefabujarad2014@gmail.com";
  const subject = encodeURIComponent(`EasyCodey Pro — ${plan}`);
  const body = encodeURIComponent(
    `Hallo,\n\nIk wil graag EasyCodey Pro (${plan}) activeren. Stuur me een toegangscode.\n\nMijn naam: \n\nBedankt!`
  );
  return `mailto:${contact}?subject=${subject}&body=${body}`;
}

function schoolHref() {
  const contact = serverConfig.proContactEmail || "yousefabujarad2014@gmail.com";
  const subject = encodeURIComponent("EasyCodey schoolpakket");
  const body = encodeURIComponent(
    `Hallo,\n\nIk wil graag een schoolpakket voor EasyCodey aanvragen.\n\nSchool: \nAantal leerlingen: \nGewenste startdatum: \nMijn naam: \n\nBedankt!`
  );
  return `mailto:${contact}?subject=${subject}&body=${body}`;
}

/* PayPal hosted buttons: de knop en het bedrag worden in PayPal beheerd.
   We laden de SDK maar één keer en vangen een mislukte load netjes op, zodat
   de QR/IBAN hieronder altijd beschikbaar blijft. */
let paypalSdkPromise = null;
/* Eén gekozen plan en één gekozen betaalmethode: geen drie QR's en drie
   aanvraagknoppen meer. Standaard is jaar + PayPal (als die beschikbaar is). */
let selectedProPlan = "jaar";
let selectedPayMethod = "";

function paypalPlanButtonId(planId) {
  if (planId === "maand") return serverConfig.paypalMonthButtonId || "";
  if (planId === "levenslang") return serverConfig.paypalLifetimeButtonId || "";
  return serverConfig.paypalYearButtonId || "";
}

function paypalSlot(id, title, note) {
  return `<div class="paypal-slot" id="${e(id)}">
    <div class="paypal-slot-copy"><strong>${t(title)}</strong><p>${t(note)}</p></div>
    <div class="paypal-slot-button" id="${e(id)}-button" aria-live="polite"><span class="paypal-loading">${t(
      "PayPal wordt geladen…"
    )}</span></div>
  </div>`;
}

function paypalFallback(container) {
  if (container) {
    container.innerHTML = `<p class="paypal-fallback">${t(
      "PayPal is nu niet beschikbaar. Kies de bankapp of mail ons."
    )}</p>`;
  }
}

function loadPaypalSdk(clientId) {
  if (window.paypal?.HostedButtons) return Promise.resolve(true);
  if (!clientId) return Promise.resolve(false);
  if (paypalSdkPromise) return paypalSdkPromise;
  paypalSdkPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
      clientId
    )}&components=hosted-buttons&disable-funding=venmo&currency=EUR`;
    script.async = true;
    const finish = (ok) => {
      window.clearTimeout(timer);
      const ready = Boolean(ok && window.paypal?.HostedButtons);
      // Een mislukte load mag de knoppen niet voor de rest van de sessie
      // blokkeren: bij de volgende mount proberen we het opnieuw.
      if (!ready) paypalSdkPromise = null;
      resolve(ready);
    };
    const timer = window.setTimeout(() => finish(Boolean(window.paypal?.HostedButtons)), 10000);
    script.onload = () => finish(true);
    script.onerror = () => finish(false);
    document.head.appendChild(script);
  });
  return paypalSdkPromise;
}

async function mountPaypalButton(buttonId, container) {
  if (!container || !buttonId || container.dataset.paypalMounted === "1") return;
  container.dataset.paypalMounted = "pending";
  const ready = await loadPaypalSdk(String(serverConfig.paypalClientId || "").trim());
  if (!ready || !window.paypal?.HostedButtons) {
    paypalFallback(container);
    return;
  }
  try {
    await window.paypal.HostedButtons({ hostedButtonId: buttonId }).render(
      `#${container.id}`
    );
    container.dataset.paypalMounted = "1";
  } catch {
    paypalFallback(container);
  }
}

/* EPC-QR: een betaalverzoek dat Belgische en Europese bankapps scannen.
   Na het scannen staan IBAN, bedrag en mededeling al ingevuld. */
/* IBAN en naam op één plek, zodat elke betaal- en donatieplek dezelfde
   gegevens gebruikt. De EPC-standaard wil een IBAN zonder spaties. */
function payIban() {
  return String(serverConfig.donateIban || "BE69 0638 3621 2278")
    .replace(/\s+/g, "")
    .toUpperCase();
}

function payName() {
  return String(serverConfig.donateName || "Yousef Abujarad (EasyCodey)").slice(0, 70);
}

function epcPaymentPayload(plan) {
  const amount = Number(plan.price).toFixed(2);
  const message = plan.id === "levenslang" ? "EasyCodey Pro levenslang" : plan.id === "maand" ? "EasyCodey Pro maand" : "EasyCodey Pro jaar";
  return [
    "BCD",
    "002",
    "1",
    "SCT",
    payName(),
    payIban(),
    `EUR${amount}`,
    "",
    "",
    message,
    ""
  ].join("\n");
}

/* Na een betaling vraagt de koper een code aan. EasyCodey stuurt die aanvraag
   automatisch naar de eigenaar; de koper hoeft dus geen mailtje meer te sturen.
   De code wordt pas na controle verstuurd, zodat niemand gratis Pro krijgt. */
async function sendPaymentConfirmation({ reference, email, plan }) {
  const endpoint = String(serverConfig.proConfirmEndpoint || "").trim();
  if (!/^https:\/\//i.test(endpoint)) return { ok: false, skipped: true };
  const payload = {
    _subject: `EasyCodey Pro betaling - ${t(plan.name)}`,
    _template: "table",
    _captcha: "false",
    _replyto: email,
    reference,
    email,
    plan: t(plan.name),
    price: `EUR ${pro.formatPrice(plan.price)}`,
    date: new Date().toLocaleString(localeTag()),
    site: location.origin + location.pathname,
    message: `Nieuwe Pro-aanvraag. Referentie ${reference}. Plan ${t(plan.name)}. E-mail koper: ${email}.`
  };
  /* FormSubmit kan soms blijven hangen. Zonder timeout blijft de koper
     eeuwig op "verstuurd…" staan; met deze grens verschijnt de fallback. */
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    window.clearTimeout(timer);
    let data = null;
    try { data = await response.json(); } catch {}
    const ok = response.ok && data?.success !== "false" && data?.success !== false;
    return { ok, status: response.status, data };
  } catch (error) {
    window.clearTimeout(timer);
    return { ok: false, timedOut: Boolean(error?.name === "AbortError") };
  }
}

function mailProHref(plan, email, reference) {
  const contact = serverConfig.proContactEmail || "yousefabujarad2014@gmail.com";
  const subject = encodeURIComponent(`EasyCodey Pro - codeaanvraag ${reference}`);
  const body = encodeURIComponent(
    `Hallo,\n\nIk heb betaald voor EasyCodey Pro (${t(plan.name)}, € ${pro.formatPrice(
      plan.price
    )}).\n\nMijn e-mailadres: ${email}\nReferentie: ${reference}\nDatum: ${new Date().toLocaleString(
      localeTag()
    )}\n\nKunnen jullie mijn code sturen? Bedankt!`
  );
  return `mailto:${contact}?subject=${subject}&body=${body}`;
}

function proRequestSummary(plan, email, reference) {
  return [
    `EasyCodey Pro aanvraag`,
    `Plan: ${t(plan.name)}`,
    `Bedrag: EUR ${pro.formatPrice(plan.price)}`,
    `E-mail: ${email}`,
    `Referentie: ${reference}`,
    `Datum: ${new Date().toLocaleString(localeTag())}`
  ].join("\n");
}

function savePendingProRequest(entry) {
  try {
    const list = JSON.parse(localStorage.getItem("easycodey.proRequests.v1") || "[]");
    list.push(entry);
    localStorage.setItem("easycodey.proRequests.v1", JSON.stringify(list.slice(-20)));
  } catch {}
}

function paymentQrSvg(plan) {
  if (typeof window.qrcode !== "function") return "";
  try {
    const qr = window.qrcode(0, "M");
    qr.addData(epcPaymentPayload(plan));
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  } catch (error) {
    return "";
  }
}

/* Donatie-QR: dezelfde EPC-standaard, met een vrij te kiezen voorbeeldbedrag. */
function donationPayload(amount = 5) {
  return [
    "BCD",
    "002",
    "1",
    "SCT",
    payName(),
    payIban(),
    `EUR${Number(amount).toFixed(2)}`,
    "",
    "",
    "EasyCodey donatie",
    ""
  ].join("\n");
}

function donationQrSvg(amount = 5) {
  if (typeof window.qrcode !== "function") return "";
  try {
    const qr = window.qrcode(0, "M");
    qr.addData(donationPayload(amount));
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  } catch (error) {
    return "";
  }
}

function renderPro(params = new URLSearchParams()) {
  const status = pro.proStatus();
  const quota = pro.aiQuota();
  const stats = store.getStats(allIdeas());
  const project = params.get("project") ? findIdea(params.get("project")) : null;
  const wantsCode = params.get("code") === "1";
  const monthUrl = serverConfig.proMonthCheckoutUrl || "";
  const yearUrl = serverConfig.proCheckoutUrl || "";
  const lifeUrl = serverConfig.proLifetimeCheckoutUrl || "";
  const donateSvg = donationQrSvg(5);
  const activeUsage = status.code ? pro.proCodeUsage(status.code) : null;
  const expiry = status.expiresAt
    ? new Date(status.expiresAt).toLocaleDateString(localeTag(), {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "";

  const priceCards = pro.PRO_PLANS.map((plan) => {
    const url = plan.id === "levenslang" ? lifeUrl : plan.id === "maand" ? monthUrl : yearUrl;
    const chosen = plan.id === selectedProPlan;
    const label = status.active
      ? status.lifetime
        ? t("Al actief")
        : plan.id === status.plan
          ? t(plan.id === "maand" ? "Verleng met een maand" : "Verleng met een jaar")
          : t("Kies") + ` ${t(plan.name).toLowerCase()}`
      : t("Kies") + ` ${t(plan.name).toLowerCase()}`;
    return `<article class="pro-price-card${plan.id === "levenslang" ? " is-featured" : ""}${
      chosen ? " is-selected" : ""
    }">
      ${plan.id === "levenslang" ? `<span class="pro-popular">${t("Meest gekozen")}</span>` : ""}
      <span class="pro-price-name">${e(t(plan.name))}</span>
      <strong class="pro-price-amount">€ ${pro.formatPrice(plan.price)}</strong>
      <span class="pro-price-period">${e(t(plan.period))}</span>
      <p>${e(t(plan.note))}</p>
      ${url
        ? `<a class="btn ${plan.id === "levenslang" ? "brand" : "ghost"}" href="${e(
            payableHref(`${t(plan.name)} — € ${pro.formatPrice(plan.price)}`, url)
          )}" target="_blank" rel="noopener">${e(label)}</a>`
        : `<button class="btn ${chosen ? "brand" : "ghost"}" type="button" data-action="pro-choose-plan" data-plan="${e(
            plan.id
          )}" aria-pressed="${chosen}">${e(chosen ? `${t("Gekozen")} ✓` : label)}</button>`}
    </article>`;
  }).join("");

  const chosenPlan = pro.PRO_PLANS.find((item) => item.id === selectedProPlan) || pro.PRO_PLANS[1];
  selectedProPlan = chosenPlan.id;
  const canPaypal = Boolean(paypalPlanButtonId(chosenPlan.id));
  const method = !canPaypal ? "bank" : (["paypal","googlepay","applepay","bank"].includes(selectedPayMethod) ? selectedPayMethod : "paypal");
  const usesPaypal = method !== "bank";
  const bankQr = paymentQrSvg(chosenPlan);
  const paymentRef = chosenPlan.id === "levenslang"
    ? "EasyCodey Pro levenslang"
    : chosenPlan.id === "maand"
      ? "EasyCodey Pro maand"
      : "EasyCodey Pro jaar";
  const bankSummary = [
    "EasyCodey Pro",
    `${t("Plan")}: ${t(chosenPlan.name)}`,
    `${t("Bedrag")}: € ${pro.formatPrice(chosenPlan.price)}`,
    `${t("Naam")}: ${payName()}`,
    `${t("IBAN")}: ${formatIban(payIban())}`,
    `${t("Mededeling")}: ${t(paymentRef)}`
  ].join("\n");

  const statusCard = status.active
    ? `<section class="pro-status-card is-active">
        <span class="pro-status-icon" aria-hidden="true">✦</span>
        <div>
          <strong>${t("EasyCodey Pro is actief")}</strong>
          <p>${
            status.owner
              ? t("Je bent ingelogd als eigenaar. Je hebt onbeperkt Pro.")
              : status.lifetime
                ? t("Je hebt levenslang Pro. Alle 161 projecten zijn voor altijd open.")
                : `${t(status.plan === "maand" ? "Je maandabonnement loopt tot" : "Je jaarabonnement loopt tot")} ${e(expiry)}.`
          }</p>
          <p class="pro-status-quota">${
            quota.unlimited
              ? t("AI-coach: onbeperkt")
              : `${t("AI-coach vandaag:")} ${quota.used} / ${quota.limit}`
          }</p>
          ${!status.owner && status.code
            ? `<p class="pro-status-code">${t("Jouw code:")} <code>${e(status.code)}</code></p>
               ${
                 activeUsage?.used
                   ? `<p class="pro-status-usage">${t(
                       `Deze code is al gebruikt op ${activeUsage.uses} van ${activeUsage.maxUses} profielen op dit toestel.`
                     )}</p>`
                   : ""
               }`
            : ""}
        </div>
        <a class="btn ghost" href="#/diploma">${t("Bekijk je Pro-certificaat")} →</a>
      </section>`
    : `<section class="pro-status-card">
        <span class="pro-status-icon" aria-hidden="true">🔓</span>
        <div>
          <strong>${t("Nog geen Pro")}</strong>
          <p>${t("Je gebruikt nu de gratis versie met de eerste 50 projecten.")}</p>
          <p class="pro-status-quota">${t("AI-coach vandaag:")} ${quota.used} / ${quota.limit}</p>
        </div>
      </section>`;

  app.innerHTML = `<div class="pro-page">
    <section class="pro-hero">
      <p class="eyebrow">EasyCodey · Pro</p>
      <h1>${t("Alle 161 projecten. Een hogere AI-limiet. Jouw tempo.")}</h1>
      <p>${t("De eerste 50 projecten en de offline editor blijven gratis. Pro ontgrendelt de rest en geeft je meer ruimte om te vragen, te proberen en te bouwen.")}</p>
      ${project ? `<p class="pro-context-note">🔒 ${t("Je wilde dit project openen:")} <strong>${e(ct(project.title))}</strong></p>` : ""}
      <div class="pro-hero-actions">
        <a class="btn brand" href="#/pro?code=1">${t("Ik heb een code")}</a>
        <a class="btn ghost" href="#/diploma">${t("Bekijk diploma's")}</a>
      </div>
    </section>

    ${statusCard}

    <section class="pro-compare">
      <div class="pro-compare-head">
        <p class="eyebrow">${t("Stap 1: kies je plan")}</p>
        <h2>${t("Wat krijg je met Pro?")}</h2>
        <p>${t("Eén keer kiezen. Geen advertenties, geen verplicht abonnement en je gegevens blijven van jou.")}</p>
      </div>
      <div class="pro-feature-grid">
        <div class="pro-feature"><span>📚</span><strong>${t("Alle 161 projecten")}</strong><p>${t("Ook de projecten na de eerste 50, met alle uitleg, code en stappen.")}</p></div>
        <div class="pro-feature"><span>✦</span><strong>${t("100 AI-vragen per dag")}</strong><p>${t("Stel meer vragen aan EasyCoach. De offline coach blijft altijd gratis.")}</p></div>
        <div class="pro-feature"><span>👥</span><strong>${t("Voor 3 personen")}</strong><p>${t("Gebruik dezelfde toegangscode op maximaal 3 profielen. De app toont of je code al gebruikt is.")}</p></div>
        <div class="pro-feature"><span>🎓</span><strong>${t("Pro-certificaat")}</strong><p>${t("Een persoonlijk certificaat dat je kunt printen of delen.")}</p></div>
        <div class="pro-feature"><span>⌨</span><strong>${t("Offline editor")}</strong><p>${t("De blokeditor in je browser blijft gratis, ook zonder Pro.")}</p></div>
      </div>
      <div class="pro-price-row">${priceCards}</div>
      <p class="pro-friends-cta">
        👥 ${t("Pro is voor 3 personen.")} <a href="#/vrienden">${t("Nodig je vrienden uit")} →</a>
      </p>
    </section>

    <section class="panel pro-pay" id="betalen">
      <div class="pro-pay-head">
        <p class="eyebrow">${t("Stap 2: betalen")}</p>
        <h2>${t("Hoe wil je betalen?")}</h2>
        <p>${t("Je koos")} <strong>${e(t(chosenPlan.name))} — € ${pro.formatPrice(
          chosenPlan.price
        )}</strong>. ${t(canPaypal ? "Kies PayPal of je bankapp." : "Betaal met je bankapp.")} ${t(
          "Daarna vraag je je code aan."
        )}</p>
      </div>
      <div class="pro-pay-switch" role="group" aria-label="${t("Betaalmethode")}">
        <button type="button" class="pay-method${method === "paypal" ? " is-active" : ""}" data-action="pro-pay-method" data-method="paypal" aria-pressed="${method === "paypal"}">💙 PayPal</button>
        <button type="button" class="pay-method${method === "googlepay" ? " is-active" : ""}" data-action="pro-pay-method" data-method="googlepay" aria-pressed="${method === "googlepay"}">G Pay</button>
        <button type="button" class="pay-method${method === "applepay" ? " is-active" : ""}" data-action="pro-pay-method" data-method="applepay" aria-pressed="${method === "applepay"}">🍎 Apple Pay</button>
        <button type="button" class="pay-method${method === "bank" ? " is-active" : ""}" data-action="pro-pay-method" data-method="bank" aria-pressed="${method === "bank"}">🏦 ${t("Bankapp / QR")}</button>
      </div>
      <div class="pro-pay-method-body">
        ${usesPaypal
          ? (canPaypal
            ? `<div class="pro-digital-pay">
                <p class="muted pro-digital-note">${method === "googlepay" ? t("Kies Google Pay in de veilige checkout. Dat kan met dezelfde kaart via Google Pay (als het beschikbaar is).") : method === "applepay" ? t("Kies Apple Pay in de veilige checkout (op Apple-toestellen waar dit beschikbaar is).") : t("Betaal veilig online.")}</p>
                ${paypalSlot("paypal-pro", method === "googlepay" ? "Betaal met Google Pay" : method === "applepay" ? "Betaal met Apple Pay" : "Betaal met PayPal", "Na je betaling vraag je hieronder je code aan.")}
              </div>`
            : `<p class="paypal-fallback">${t("Online betalen is nu niet beschikbaar. Kies Bankapp of mail ons.")}</p>`)
          : `<div class="pro-bank-pay">
              ${
                bankQr
                  ? `<div class="pro-pay-qr" role="img" aria-label="${t(
                      "Betaal-QR voor EasyCodey Pro"
                    )} ${e(t(chosenPlan.name))}">${bankQr}</div>`
                  : `<p class="pro-pay-error">${t("De QR kon niet geladen worden. Herlaad de pagina of mail ons.")}</p>`
              }
              <div class="pro-bank-details">
                <dl class="pro-pay-details">
                  <div><dt>${t("Naam")}</dt><dd>${e(payName())}</dd></div>
                  <div><dt>${t("IBAN")}</dt><dd>${e(formatIban(payIban()))}</dd></div>
                  <div><dt>${t("Bedrag")}</dt><dd>? ${pro.formatPrice(chosenPlan.price)}</dd></div>
                  <div><dt>${t("Mededeling")}</dt><dd>${t(paymentRef)}</dd></div>
                </dl>
                <button class="btn ghost tiny" type="button" data-action="copy-pro-payment" data-summary="${e(
                  bankSummary
                )}">${t("Kopieer betaalgegevens")}</button>
              </div>
            </div>`
        }
      </div>
      <div class="pro-pay-request">
        <p class="eyebrow">${t("Stap 3: je code")}</p>
        <h3>${t("Betaald? Vraag je code aan")}</h3>
        <label class="field pro-pay-email">
          <span>${t("Je e-mailadres (voor je code)")}</span>
          <input id="pro-pay-email" type="email" maxlength="160" autocomplete="email" placeholder="jij@voorbeeld.be" value="${e(
            store.getActiveProfile()?.email || ""
          )}" />
        </label>
        <button class="btn brand pro-pay-mail" type="button" data-action="pro-paid" data-plan="${e(
          chosenPlan.id
        )}">${t("Ik heb betaald — vraag mijn code")}</button>
        <div class="pro-request-status" id="pro-request-status" role="status" hidden></div>
        <p class="pro-request-fallback" id="pro-request-fallback" hidden></p>
        <p class="pro-pay-note">${t(
          "Je code komt per e-mail zodra we je betaling zien. Er wordt niets automatisch verlengd."
        )}</p>
      </div>
      <p class="pro-pay-help">
        ${t("Liever eerst uitleg of een vraag? Mail ons op")}
        <a href="mailto:${e(serverConfig.proContactEmail || "yousefabujarad2014@gmail.com")}">${e(
          serverConfig.proContactEmail || "yousefabujarad2014@gmail.com"
        )}</a>.
      </p>
    </section>

    <section class="pro-school" id="scholen">
      <div class="pro-school-copy">
        <span class="pro-school-icon" aria-hidden="true">🏫</span>
        <div>
          <h2>${t("Voor scholen en klassen")}</h2>
          <p>${t("Een schoolpakket voor je hele school: alle 161 projecten, de AI-coach en het Pro-certificaat. Twee schooljaren lang.")}</p>
          <ul class="pro-school-list">
            <li>${t("Onbeperkt aantal leerlingen")}</li>
            <li>${t("Alle 161 projecten en de offline editor")}</li>
            <li>${t("Pro-certificaat voor elke leerling")}</li>
          </ul>
        </div>
      </div>
      <div class="pro-school-price">
        <strong>€ 299,99</strong>
        <span>${t("voor 2 schooljaren")}</span>
        <a class="btn brand" href="${schoolHref()}">${t("Vraag een schoolpakket aan")}</a>
        <small>${t("Mail ons met je schoolnaam en het aantal leerlingen.")}</small>
      </div>
    </section>

    <section class="panel pro-donate" id="doneren">
      <div class="pro-donate-copy">
        <span class="pro-donate-icon" aria-hidden="true">♥</span>
        <div>
          <h2>${t("Steun EasyCodey")}</h2>
          <p>${t("EasyCodey blijft gratis voor iedereen. Een donatie helpt om de site online te houden en nieuwe projecten te maken.")}</p>
          <dl class="pro-pay-details">
            <div><dt>${t("Naam")}</dt><dd>${e(serverConfig.donateName || "Yousef Abujarad (EasyCodey)")}</dd></div>
            <div><dt>${t("IBAN")}</dt><dd>${e(formatIban(serverConfig.donateIban || "BE69 0638 3621 2278"))}</dd></div>
            <div><dt>${t("Mededeling")}</dt><dd>EasyCodey donatie</dd></div>
          </dl>
          <div class="profile-actions">
            <button class="btn brand" type="button" data-action="open-donate">♥ ${t("Doneer aan EasyCodey")}</button>
            <a class="btn ghost" href="doneren/">${t("Meer over doneren")}</a>
          </div>
        </div>
      </div>
      ${
        serverConfig.paypalDonateButtonId
          ? paypalSlot(
              "paypal-donate-page",
              "Doneer met PayPal",
              "Kies je bedrag in PayPal. Bedankt voor je steun!"
            )
          : ""
      }
      <div class="pro-donate-qr">
        ${donateSvg
          ? `<div role="img" aria-label="${t("Doneer-QR voor EasyCodey")}">${donateSvg}</div>
             <strong>€ 5,00</strong>
             <span>${t("Scan met je bankapp")}</span>`
          : `<p class="pro-pay-error">${t("De QR kon niet geladen worden. Gebruik de doneerknop.")}</p>`}
      </div>
    </section>

    <section class="panel pro-code-panel" id="pro-code-panel">
      <h2>${t("Toegangscode activeren")}</h2>
      <p>${t("Heb je al een code gekregen? Vul hem hier in. De code begint met ECY.")}</p>
      <div class="pro-code-row">
        <input id="pro-code" class="field-input pro-code-input" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ECY-XXXX-XXXX-XXXX" aria-label="Toegangscode"${wantsCode ? " autofocus" : ""} />
        <button class="btn brand" type="button" data-action="activate-pro">${t("Activeer")}</button>
      </div>
      <p class="pro-code-status" id="pro-code-status" role="status" hidden></p>
      <p class="pro-code-help">${t("Heb je net betaald? Vraag je code aan bij Betalen. Je code komt per e-mail en werkt op maximaal 3 profielen.")}</p>
    </section>

    <section class="panel pro-faq">
      <h2>${t("Veelgestelde vragen")}</h2>
      <details><summary>${t("Verandert er iets aan mijn voortgang?")}</summary><p>${t("Nee. Je voortgang, eigen projecten en editor-code blijven precies waar ze zijn.")}</p></details>
      <details><summary>${t("Werkt Pro ook offline?")}</summary><p>${t("Ja. Na de eerste keer laden werkt de app offline. De AI-coach heeft internet nodig, de projecten niet.")}</p></details>
      <details><summary>${t("Is dit een abonnement dat automatisch verlengt?")}</summary><p>${t("Nee. Je kiest een jaar of levenslang. Er wordt niets automatisch afgeschreven.")}</p></details>
      <details><summary>${t("Met hoeveel personen kan ik Pro gebruiken?")}</summary><p>${t("Met maximaal 3 personen. De app telt hoeveel profielen je code al gebruiken en toont meteen of je code al gebruikt is.")}</p></details>
      <details><summary>${t("Waarom krijg ik de code niet meteen?")}</summary><p>${t("We controleren eerst of je betaling echt is gedaan. Daarna sturen we je code per e-mail. Zo blijft Pro eerlijk voor iedereen.")}</p></details>
      <details><summary>${t("Kan ik Pro delen met mijn klas?")}</summary><p>${t("Ja. Voor scholen is er een schoolpakket van € 299,99 voor 2 schooljaren en een onbeperkt aantal leerlingen. Mail ons voor een offerte op maat.")}</p></details>
    </section>
  </div>`;

  document.title = t("EasyCodey Pro — alle projecten en een hogere AI-limiet");
  if (method === "paypal") {
    const buttonId = paypalPlanButtonId(chosenPlan.id);
    if (buttonId) void mountPaypalButton(buttonId, document.querySelector("#paypal-pro-button"));
  }
  if (serverConfig.paypalDonateButtonId) {
    void mountPaypalButton(
      serverConfig.paypalDonateButtonId,
      document.querySelector("#paypal-donate-page-button")
    );
  }
  if (wantsCode) {
    window.setTimeout(() => document.querySelector("#pro-code")?.focus(), 80);
  }
  document.querySelector("#pro-code")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      activateProFromForm();
    }
  });
  document.querySelector("#pro-code")?.addEventListener("input", updateProCodeStatus);
  document.querySelector("#pro-code")?.addEventListener("blur", updateProCodeStatus);
  updateProCodeStatus();
}

function updateProCodeStatus() {
  const input = document.querySelector("#pro-code");
  const box = document.querySelector("#pro-code-status");
  if (!input || !box) return;
  const raw = input.value.trim();
  if (!raw) {
    box.hidden = true;
    box.textContent = "";
    box.className = "pro-code-status";
    return;
  }
  const usage = pro.proCodeUsage(raw);
  box.hidden = false;
  box.className = "pro-code-status";
  if (!usage.ok) {
    box.classList.add("is-error");
    box.textContent = t(usage.error);
    return;
  }
  if (!usage.used) {
    box.classList.add("is-ok");
    box.textContent = t("Deze code is nog niet gebruikt. Je kunt hem nu activeren.");
  } else if (usage.remaining > 0) {
    box.classList.add("is-warn");
    box.textContent = `${t(
      `Deze code is al gebruikt op ${usage.uses} van ${usage.maxUses} profielen op dit toestel.`
    )} ${t(`Nog ${usage.remaining} plek(ken) vrij op dit toestel.`)}`;
  } else {
    box.classList.add("is-error");
    box.textContent = t("Deze code is al op 3 profielen gebruikt. Vraag een nieuwe code.");
  }
}

function activateProFromForm() {
  const input = document.querySelector("#pro-code");
  const result = pro.activateProCode(input?.value || "");
  if (!result.ok) {
    toast(t(result.error));
    input?.focus();
    input?.select();
    return;
  }
  toast(
    t(
      result.plan === "levenslang"
        ? "Levenslang Pro geactiveerd! 🎉"
        : result.plan === "maand"
          ? "Pro voor een maand geactiveerd! 🎉"
          : "Pro voor een jaar geactiveerd! 🎉"
    )
  );
  celebrate();
  renderPro(new URLSearchParams());
}

/* Na de betaling vraagt de koper een code aan. EasyCodey verstuurt die aanvraag
   automatisch en pas daarna (na controle) komt de code per e-mail. Zo kan
   niemand met één klik gratis Pro krijgen. */
async function requestProCode(planId) {
  const plan = pro.PRO_PLANS.find((item) => item.id === planId);
  if (!plan) return;
  const input = document.querySelector("#pro-pay-email");
  const email = String(input?.value || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    toast(t("Vul je e-mailadres in, dan sturen we je code."));
    input?.focus();
    return;
  }
  const reference = `PAY-${Date.now().toString(36).toUpperCase()}`;
  const status = document.querySelector("#pro-request-status");
  const fallback = document.querySelector("#pro-request-fallback");
  const buttons = [...document.querySelectorAll('[data-action="pro-paid"]')];
  const summary = proRequestSummary(plan, email, reference);
  const mailHref = mailProHref(plan, email, reference);
  /* Mail- en kopieerknoppen zijn er vanaf het eerste moment. Ook als het
     automatisch versturen hangt, kan de koper zijn aanvraag nog kwijt. */
  const actions = `
      <div class="pro-request-actions">
        <a class="btn ghost tiny" href="${e(mailHref)}">${t("Mail ons met mijn betaling")}</a>
        <button class="btn ghost tiny" type="button" data-action="copy-pro-request" data-ref="${e(reference)}" data-summary="${e(summary)}">${t("Kopieer aanvraag")}</button>
      </div>
      <p class="pro-request-ref">${t("Referentie:")} <code>${e(reference)}</code></p>`;
  savePendingProRequest({ reference, email, plan: plan.id, amount: plan.price, at: Date.now(), sent: false });
  buttons.forEach((button) => {
    button.disabled = true;
  });
  if (status) {
    status.hidden = false;
    status.className = "pro-request-status is-sending";
    status.innerHTML = `<p>${e(t("Je aanvraag wordt verstuurd…"))}</p>${actions}`;
    window.setTimeout(() => status.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  }
  if (fallback) { fallback.hidden = true; fallback.innerHTML = ""; }
  const result = await sendPaymentConfirmation({ reference, email, plan });
  if (!status) return;
  savePendingProRequest({ reference, email, plan: plan.id, amount: plan.price, at: Date.now(), sent: Boolean(result.ok) });
  if (result.ok) {
    status.className = "pro-request-status is-ok";
    status.innerHTML = `<p>${e(`${t("Bedankt! We controleren je betaling en sturen je code naar")} ${email}.`)}</p>${actions}`;
    const clicked = buttons.find((button) => button.dataset.plan === planId);
    if (clicked) clicked.textContent = t("Aanvraag verstuurd");
    toast(t("Aanvraag verstuurd. Je code komt per e-mail."));
  } else {
    status.className = "pro-request-status is-error";
    status.innerHTML = `<p>${e(t("Automatisch versturen lukte niet. Gebruik de mailknop of kopieer je aanvraag."))}</p>${actions}`;
    buttons.forEach((button) => {
      button.disabled = false;
    });
  }
  window.setTimeout(
    () => status.scrollIntoView({ behavior: "smooth", block: "center" }),
    80
  );
}

/* ------------------------------ mini-quiz ------------------------------ */

function renderQuiz(params = new URLSearchParams()) {
  const stats = store.getStats(allIdeas());
  const pending = pendingQuizMilestone(stats);
  const requested = Number(params.get("mijlpaal")) || pending;

  if (!requested) {
    const passed = store.getQuizState().passed;
    app.innerHTML = `<div class="quiz-page">
      <div class="quiz-hero">
        <p class="eyebrow">EasyCodey · mini-quiz</p>
        <h1>${t("Even checken wat je geleerd hebt.")}</h1>
        <p>${
          stats.completed < 5
            ? `${t("Rond eerst vijf projecten af. Daarna krijg je automatisch een korte quiz over je laatste projecten.")} (${stats.completed} / 5)`
            : `${t("Je hebt al")} ${passed.length} ${t("mini-quizzen gehaald.")} ${t("Rond nog vijf projecten af voor de volgende.")}`
        }</p>
        <div class="hero-actions"><a class="btn" href="#/">${t("Kies een project")}</a></div>
      </div>
    </div>`;
    document.title = t("Mini-quiz — EasyCodey");
    return;
  }

  if (!quizSession || quizSession.milestone !== requested) {
    const alreadyPassed = store.getQuizState().passed.includes(requested);
    if (alreadyPassed && requested !== pending) {
      app.innerHTML = `<div class="quiz-page">
        <div class="quiz-hero">
          <p class="eyebrow">EasyCodey · mini-quiz</p>
          <h1>${t("Deze quiz heb je al gehaald.")}</h1>
          <p>${t("Rond nog vijf projecten af voor een nieuwe quiz.")}</p>
          <div class="hero-actions"><a class="btn" href="#/">${t("Kies een project")}</a></div>
        </div>
      </div>`;
      document.title = t("Mini-quiz — EasyCodey");
      return;
    }
    quizSession = {
      milestone: requested,
      questions: buildQuiz(recentCompletedIdeas(5), requested),
      answers: [],
      submitted: false,
      result: null
    };
  }

  const questions = quizSession.questions;
  if (!questions.length) {
    app.innerHTML = emptyState(
      t("De quiz kon niet worden gemaakt"),
      t("Rond eerst vijf projecten af en probeer het daarna opnieuw."),
      '<a class="btn" href="#/">Naar de projecten</a>'
    );
    return;
  }

  if (!quizSession.answers.length) quizSession.answers = new Array(questions.length).fill(null);
  const submitted = quizSession.submitted;
  const result = quizSession.result;

  const questionCards = questions.map((question, index) => {
    const title = ct(question.ideaTitle);
    const prompt =
      question.kind === "summary"
        ? `${t("Welke omschrijving hoort bij")} “${title}”?`
        : question.kind === "skill"
          ? `${t("Welke vaardigheid leer je in")} “${title}”?`
          : `${t("Welk niveau heeft")} “${title}”?`;

    const options = question.options.map((option, optionIndex) => {
      const selected = quizSession.answers[index] === optionIndex;
      const isCorrect = optionIndex === question.correct;
      const state = !submitted
        ? ""
        : isCorrect
          ? " is-correct"
          : selected
            ? " is-wrong"
            : "";
      return `<label class="quiz-option${state}">
        <input type="radio" name="quiz-q${index}" value="${optionIndex}" ${
          selected ? "checked" : ""
        } ${submitted ? "disabled" : ""} />
        <span class="quiz-letter" aria-hidden="true">${String.fromCharCode(65 + optionIndex)}</span>
        <span>${e(ct(option))}</span>
      </label>`;
    }).join("");

    return `<article class="quiz-question${submitted ? (quizSession.answers[index] === question.correct ? " is-correct" : " is-wrong") : ""}">
      <div class="quiz-question-head">
        <span class="quiz-num">${index + 1}</span>
        <h2>${e(prompt)}</h2>
      </div>
      <div class="quiz-options">${options}</div>
    </article>`;
  }).join("");

  const resultCard = submitted && result
    ? `<section class="quiz-result ${result.passed ? "is-pass" : "is-fail"}">
        <span class="quiz-result-icon" aria-hidden="true">${result.passed ? "🎉" : "💪"}</span>
        <div>
          <strong>${result.passed ? t("Gehaald!") : t("Bijna!")} ${result.score} / ${result.total}</strong>
          <p>${
            result.passed
              ? t("Je kent je laatste projecten goed. Ga zo door!")
              : `${t("Je hebt minstens")} ${QUIZ_PASS_SCORE} ${t("van de")} ${result.total} ${t("goed nodig. Probeer het nog eens.")}`
          }</p>
        </div>
        <div class="quiz-result-actions">
          ${
            result.passed
              ? `<a class="btn brand" href="#/">${t("Verder bouwen")} →</a>`
              : `<button class="btn brand" type="button" data-action="quiz-retry">${t("Opnieuw proberen")}</button>`
          }
          <button class="btn ghost" type="button" data-action="quiz-retry">${t("Nog eens oefenen")}</button>
        </div>
      </section>`
    : "";

  app.innerHTML = `<div class="quiz-page">
    <div class="quiz-hero">
      <p class="eyebrow">EasyCodey · mini-quiz</p>
      <h1>${t("Mini-quiz na")} ${quizSession.milestone} ${t("projecten")}</h1>
      <p>${t("Drie korte vragen over je laatste vijf afgeronde projecten. Je hebt")} ${QUIZ_PASS_SCORE} ${t("van de")} ${questions.length} ${t("goed nodig.")}</p>
      <a class="back-link" href="#/">← ${t("Terug naar de projecten")}</a>
    </div>
    ${resultCard}
    <div class="quiz-list">${questionCards}</div>
    ${
      submitted
        ? ""
        : `<div class="quiz-submit-row">
            <p>${t("Kies bij elke vraag één antwoord.")}</p>
            <button class="btn brand" type="button" data-action="quiz-submit">${t("Controleer mijn antwoorden")}</button>
          </div>`
    }
  </div>`;

  document.title = `${t("Mini-quiz")} ${quizSession.milestone} — EasyCodey`;
  if (submitted && result?.passed) {
    window.setTimeout(celebrate, 120);
  }
}

function submitQuiz() {
  if (!quizSession || quizSession.submitted) return;
  const answers = quizSession.questions.map((_, index) => {
    const checked = document.querySelector(`input[name="quiz-q${index}"]:checked`);
    return checked ? Number(checked.value) : null;
  });
  if (answers.some((answer) => answer === null)) {
    toast(t("Kies bij elke vraag één antwoord."));
    return;
  }
  quizSession.answers = answers;
  quizSession.result = quizResult(answers, quizSession.questions);
  quizSession.submitted = true;
  store.markQuizAttempt();
  if (quizSession.result.passed) {
    store.markQuizPassed(quizSession.milestone);
    toast(t("Mini-quiz gehaald! 🎉"));
  }
  renderQuiz(new URLSearchParams({ mijlpaal: String(quizSession.milestone) }));
}

/* ------------------------------ bug-jacht ------------------------------ */

function renderBugHunt(params = new URLSearchParams()) {
  const { segments } = parseRoute();
  const id = segments[1] || params.get("bug") || "";
  if (id) {
    const bug = findBug(id);
    if (!bug) {
      app.innerHTML = emptyState(
        t("Deze bug bestaat niet"),
        t("Kies een andere bug uit de lijst."),
        '<a class="btn" href="#/bugjacht">Naar bug-jacht</a>'
      );
      return;
    }
    renderBugHuntDetail(bug);
    return;
  }

  const solved = store.getSolvedBugs();
  const cards = BUG_HUNT.map((bug) => {
    const isSolved = solved.includes(bug.id);
    return `<a class="bug-card${isSolved ? " is-solved" : ""}" href="#/bugjacht/${encodeURIComponent(bug.id)}">
      <span class="bug-emoji" aria-hidden="true">${e(bug.emoji)}</span>
      <div class="bug-card-body">
        <div class="bug-card-top">
          <span class="meta-pill">🎚 ${e(ct(bug.level))}</span>
          ${isSolved ? `<span class="bug-solved-badge">✓ ${t("Opgelost")}</span>` : ""}
        </div>
        <h3>${e(t(bug.title))}</h3>
        <p>${e(t(bug.intro))}</p>
      </div>
      <span class="bug-card-arrow" aria-hidden="true">${isSolved ? "✓" : "→"}</span>
    </a>`;
  }).join("");

  app.innerHTML = `<div class="bug-page">
    <div class="bug-hero">
      <p class="eyebrow">EasyCodey · bug-jacht</p>
      <h1>${t("Vind de fout. Leer sneller debuggen.")}</h1>
      <p>${t("Elk blokscript heeft precies één duidelijke fout. Voer de blokken uit, vergelijk de boodschappen en zoek de oplossing. Geen oneindige lussen, beloofd.")}</p>
      <p class="bug-progress">${t("Opgelost:")} <strong>${solved.length}</strong> / ${BUG_HUNT.length}</p>
      <div class="profile-actions">
        <a class="btn brand" href="#/vrienden">⚔️ ${t("Daag een vriend uit")}</a>
      </div>
    </div>
    <div class="bug-grid">${cards}</div>
  </div>`;
  document.title = t("Bug-jacht — EasyCodey");
}

function mountBugBlockEditor(blocks) {
  if (bugBlockEditor) bugBlockEditor.destroy();
  bugBlockEditor = mountBlockEditor(document.querySelector("#bughunt-blocks"), {
    bugBlocks: blocks,
    compact: true,
    t,
    toast
  }) || null;
}

function renderBugHuntDetail(bug) {
  const solved = store.getSolvedBugs().includes(bug.id);
  app.innerHTML = `<div class="bug-page bug-detail">
    <a class="back-link" href="#/bugjacht">← ${t("Alle bugs")}</a>
    <div class="bug-detail-head">
      <span class="bug-emoji" aria-hidden="true">${e(bug.emoji)}</span>
      <div>
        <p class="eyebrow">${t("Bug-jacht")} · ${e(ct(bug.level))}</p>
        <h1>${e(t(bug.title))}</h1>
        <p>${e(t(bug.intro))}</p>
        ${solved ? `<span class="bug-solved-badge">✓ ${t("Deze bug heb je al opgelost")}</span>` : ""}
      </div>
    </div>

    <div class="bug-workbench">
      <section class="bug-pane">
        <h2>${t("De blokken")}</h2>
        <p class="muted">${t("Pas de blokken aan en voer ze uit. Er zit precies één fout in.")}</p>
        <div id="bughunt-blocks" class="bug-blocks-editor"></div>
        <div class="bug-actions">
          <button class="btn brand" type="button" data-action="bughunt-run" data-bug-id="${e(bug.id)}">🚀 ${t("Voer uit")}</button>
          <button class="btn ghost" type="button" data-action="bughunt-reset" data-bug-id="${e(bug.id)}">↻ ${t("Reset")}</button>
          <button class="btn ghost" type="button" data-action="bughunt-hint">💡 ${t("Hint")}</button>
          <button class="btn ghost" type="button" data-action="bughunt-solution" data-bug-id="${e(bug.id)}">🔧 ${t("Toon oplossing")}</button>
        </div>
        <div class="bug-hint" id="bughunt-hint" hidden>
          <strong>${t("Hint")}</strong>
          <p>${e(t(bug.hint))}</p>
        </div>
        <div class="bug-solution" id="bughunt-solution" hidden>
          <strong>${t("Oplossing")}</strong>
          ${renderBugBlocks(bug.fix)}
          <p>${e(t(bug.explanation))}</p>
        </div>
      </section>

      <section class="bug-pane">
        <h2>${t("Verwachte boodschappen")}</h2>
        <pre class="bug-expected"><code>${e(bug.expected)}</code></pre>
        <h2>${t("Boodschappen op het podium")}</h2>
        <pre class="bug-output" id="bughunt-output" aria-live="polite">${t("De boodschappen verschijnen hier.")}</pre>
        <div class="bug-result" id="bughunt-result" hidden></div>
      </section>
    </div>
  </div>`;
  mountBugBlockEditor(bug.broken);
  document.title = `${t(bug.title)} — EasyCodey`;
}

async function runBugHunt(id) {
  const bug = findBug(id);
  if (!bug) return;
  const outputEl = document.querySelector("#bughunt-output");
  const resultEl = document.querySelector("#bughunt-result");
  const runButton = document.querySelector('[data-action="bughunt-run"]');
  if (!outputEl || !resultEl) return;

  if (runButton) runButton.disabled = true;
  outputEl.textContent = t("Bezig…");
  outputEl.classList.remove("is-error");
  resultEl.hidden = true;

  let output = "";
  let failed = false;

  try {
    const blocks = bugBlockEditor?.getBlocks() ?? bug.broken;
    const result = await runBugBlocks(blocks);
    output = result.output;
    failed = Boolean(result.error);
    if (failed) output += `${output ? "\n" : ""}${result.error}`;
  } catch (error) {
    failed = true;
    const message = String(error?.message || error || t("Onbekende fout"));
    output += `${output ? "\n" : ""}${message}`;
  }

  outputEl.textContent = output.trim() || t("(geen boodschappen)");
  const passed = !failed && outputMatches(output, bug.expected);
  resultEl.hidden = false;

  if (passed) {
    store.markBugSolved(bug.id);
    resultEl.className = "bug-result is-ok";
    resultEl.innerHTML = `<strong>✅ ${t("Gevonden! De uitvoer klopt.")}</strong>
      <p>${t("Bekijk de oplossing hieronder en onthoud de fout voor de volgende keer.")}</p>
      <a class="btn ghost tiny" href="#/bugjacht">${t("Volgende bug")} →</a>`;
    celebrate();
    toast(t("Bug opgelost! 🎉"));
  } else {
    outputEl.classList.toggle("is-error", failed);
    resultEl.className = "bug-result is-fail";
    resultEl.innerHTML = `<strong>${t("Nog niet goed.")}</strong>
      <p>${
        failed
          ? t("Het script stopte met een fout. Lees de foutmelding en bekijk de hint.")
          : t("De blokken lopen, maar de boodschappen zijn nog niet wat er verwacht wordt. Vergelijk blok voor blok.")
      }</p>`;
  }
  if (runButton) runButton.disabled = false;
}

/* ------------------------------ vrienden ------------------------------ */

function friendInitial(name) {
  return String(name || "V").trim().charAt(0).toUpperCase() || "V";
}

function friendInviteUrl(code, name) {
  const params = new URLSearchParams();
  params.set("add", code);
  if (name) params.set("name", name);
  return `${LIVE_URL}#/vrienden?${params.toString()}`;
}

/* Bewaar een uitnodiging als de bezoeker nog geen account heeft. Na het
   aanmaken van een account wordt de vriend meteen toegevoegd, zonder dat er
   een code overgetypt moet worden. */
const PENDING_INVITE_KEY = "easycodey.pendingInvite.v1";

function rememberPendingInvite(code, name) {
  try {
    localStorage.setItem(
      PENDING_INVITE_KEY,
      JSON.stringify({ code, name: String(name || "").slice(0, 40), at: Date.now() })
    );
  } catch {
    // Zonder opslag blijft de uitnodiging gewoon op het scherm staan.
  }
}

function processPendingInvite() {
  if (!store.getActiveProfile()) return false;
  try {
    const raw = localStorage.getItem(PENDING_INVITE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    const code = friends.validateFriendCode(data?.code || "");
    if (!code) {
      localStorage.removeItem(PENDING_INVITE_KEY);
      return false;
    }
    const result = friends.addFriend(code, data.name || "");
    localStorage.removeItem(PENDING_INVITE_KEY);
    if (!result.ok) return false;
    toast(result.already ? t("Deze vriend stond al in je lijst.") : t("Vriend toegevoegd."));
    return true;
  } catch {
    return false;
  }
}

function duelShareUrl(seed, name, result) {
  const params = new URLSearchParams();
  if (name) params.set("vs", name);
  if (result) params.set("r", `${Math.round(result.score)}-${Math.round(result.ms)}`);
  return `${LIVE_URL}#/duel/${seed}${params.toString() ? `?${params.toString()}` : ""}`;
}

function opponentFromParam(value, seed) {
  if (!value) return null;
  const compact = String(value).match(/^(\d{1,4})-(\d{1,8})$/);
  if (compact) return { seed, score: Number(compact[1]), ms: Number(compact[2]) };
  const parsed = friends.parseResult(value);
  return parsed && parsed.seed === seed ? parsed : null;
}

function renderFriends(params = new URLSearchParams()) {
  const active = store.getActiveProfile();
  const inviteCode = friends.validateFriendCode(params.get("add") || "");
  const inviteName = String(params.get("name") || "").trim().slice(0, 40);

  /* Zonder account kun je nog geen vrienden bewaren. Onthoud de uitnodiging
     en stuur de bezoeker naar het accountformulier. Na het aanmaken van het
     account wordt de vriend automatisch toegevoegd. */
  if (!active) {
    if (inviteCode) rememberPendingInvite(inviteCode, inviteName);
    app.innerHTML = emptyState(
      inviteCode
        ? tFull("{name} wil je toevoegen", { name: inviteName || t("Een vriend") })
        : t("Maak eerst een account"),
      inviteCode
        ? t("Maak eerst een account. Daarna ben je meteen vrienden. Je hoeft geen code te typen.")
        : t("Vrienden horen bij je profiel. Zo blijven je vrienden en duels van jou."),
      '<a class="btn brand" href="#/profiel">' +
        (inviteCode ? t("Maak een account") : t("Naar mijn profiel")) +
        " →</a>"
    );
    document.title = t("Vrienden — EasyCodey");
    return;
  }

  const myCode = friends.getMyCode();
  const myName = active.name;
  const list = friends.getFriends();
  const alreadyFriend = list.some((friend) => friend.code === inviteCode);
  const inviteCard = inviteCode && inviteCode !== myCode
    ? `<section class="panel friend-invite-card">
        <span class="friend-avatar" aria-hidden="true">${e(friendInitial(inviteName))}</span>
        <div>
          <h2>${e(tFull("{name} wil je toevoegen", { name: inviteName || t("Een vriend") }))}</h2>
          <p>${t("Klik op Voeg toe. Je hoeft geen code te typen.")}</p>
        </div>
        ${alreadyFriend
          ? `<span class="friend-added">✓ ${t("Al toegevoegd")}</span>`
          : `<button class="btn brand" type="button" data-action="friend-accept" data-code="${e(inviteCode)}" data-name="${e(inviteName)}">${t("Ja, voeg toe")}</button>`}
      </section>`
    : "";

  const inviteUrl = friendInviteUrl(myCode, myName);
  const inviteText = tFull(
    "{name} nodigt je uit op EasyCodey. Klik op de link en jullie zijn vrienden. Een account is nodig, een code niet.",
    { name: myName }
  );
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${inviteText} ${inviteUrl}`)}`;
  const mailHref = `mailto:?subject=${encodeURIComponent(t("Uitnodiging voor EasyCodey"))}&body=${encodeURIComponent(
    `${inviteText}\n\n${inviteUrl}`
  )}`;

  const friendRows = list.length
    ? list.map((friend) => `<article class="friend-row">
        <span class="friend-avatar" aria-hidden="true">${e(friendInitial(friend.name))}</span>
        <div class="friend-row-copy">
          <strong>${e(friend.name)}</strong>
          <small><code>${e(friend.code)}</code></small>
        </div>
        <div class="friend-row-actions">
          <button class="btn brand tiny" type="button" data-action="friend-duel" data-name="${e(friend.name)}">⚔️ ${t("Daag uit")}</button>
          <button class="btn ghost tiny" type="button" data-action="friend-remove" data-code="${e(friend.code)}" data-name="${e(friend.name)}">${t("Verwijder")}</button>
        </div>
      </article>`).join("")
    : `<p class="friend-empty">${t("Nog geen vrienden. Deel je code of voeg de code van je vriend toe.")}</p>`;

  const recent = friends.recentDuels(5);
  const recentRows = recent.length
    ? `<div class="friend-duels">${recent.map((duel) => `<a class="friend-duel-row" href="#/duel/${e(duel.seed)}">
        <span>⚔️ <code>${e(duel.seed)}</code></span>
        <span>${duel.score} ${t("punten")} · ${friends.formatDuration(duel.ms)}</span>
      </a>`).join("")}</div>`
    : `<p class="friend-empty">${t("Nog geen duels. Daag een vriend uit en speel dezelfde drie bugs.")}</p>`;

  app.innerHTML = `<div class="friends-page">
    <section class="friends-hero">
      <p class="eyebrow">EasyCodey · ${t("Vrienden")}</p>
      <h1>${t("Leer samen. Daag elkaar uit.")}</h1>
      <p>${t("Nodig een vriend uit met één link. Je vriend maakt een account aan en jullie zijn meteen vrienden. Daarna spelen jullie dezelfde drie bugs en wint wie de fouten het snelst vindt.")}</p>
    </section>

    ${inviteCard}

    <div class="friend-grid">
      <section class="panel friend-me">
        <div class="friend-me-head">
          <span class="friend-avatar big" aria-hidden="true">${e(friendInitial(myName))}</span>
          <div>
            <p class="profile-kicker">${t("Nodig een vriend uit")}</p>
            <h2>${e(myName)}</h2>
          </div>
        </div>
        <p class="profile-text">${t("Deel deze link. Je vriend maakt een account aan en jullie zijn meteen vrienden. Geen code nodig.")}</p>
        <div class="profile-actions">
          <button class="btn brand" type="button" data-action="friend-share-invite" data-code="${e(myCode)}">${t("Deel uitnodiging")}</button>
          <button class="btn ghost" type="button" data-action="friend-copy-invite" data-code="${e(myCode)}">${t("Kopieer link")}</button>
          <a class="btn ghost" href="${e(whatsappHref)}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="btn ghost" href="${e(mailHref)}">E-mail</a>
        </div>
        <details class="friend-code-fallback">
          <summary>${t("Liever een code?")}</summary>
          <div class="friend-code-row">
            <code class="friend-code">${e(myCode)}</code>
            <button class="btn ghost tiny" type="button" data-action="friend-copy-code" data-code="${e(myCode)}">${t("Kopieer code")}</button>
          </div>
          <p class="static-note">${t("Je vriend vult deze code in bij Vrienden. Daarna kan die je uitdagen.")}</p>
        </details>
      </section>

      <details class="panel friend-add friend-code-fallback">
        <summary>${t("Heb je toch een vriendcode?")}</summary>
        <p class="profile-text">${t("Vul de code van je vriend in. Meestal is de uitnodigingslink makkelijker.")}</p>
        <form id="friend-add-form" class="friend-add-form">
          <label class="field">
            <span>${t("Vriendcode")}</span>
            <input id="friend-code-input" type="text" maxlength="20" autocomplete="off" spellcheck="false" placeholder="ECYF-XXXX-XXXX" />
          </label>
          <label class="field">
            <span>${t("Naam")} <span class="field-optional">${t("optioneel")}</span></span>
            <input id="friend-name-input" type="text" maxlength="40" autocomplete="off" placeholder="${t("Bijv. Mila")}" />
          </label>
          <p class="form-error" id="friend-add-error" role="alert" hidden></p>
          <button class="btn brand btn-block" type="submit">${t("Voeg toe")}</button>
        </form>
      </details>
    </div>

    <section class="panel friend-list-panel">
      <h2>${t("Mijn vrienden")} <span class="meta-pill">${list.length}</span></h2>
      ${friendRows}
    </section>

    <section class="panel friend-list-panel">
      <h2>${t("Recente duels")}</h2>
      ${recentRows}
      <div class="profile-actions">
        <a class="btn ghost" href="#/bugjacht">${t("Bekijk alle bugs")}</a>
      </div>
    </section>

    <p class="static-note friend-note">
      ${t("Vrienden en uitslagen worden op dit toestel bewaard. Er is nog geen server die live bijhoudt wie eerst klaar is; daarom deel je je uitslag met een link of code.")}
    </p>
  </div>`;
  document.title = t("Vrienden — EasyCodey");
}

function handleFriendAdd() {
  const code = document.querySelector("#friend-code-input")?.value || "";
  const name = document.querySelector("#friend-name-input")?.value || "";
  const result = friends.addFriend(code, name);
  const error = document.querySelector("#friend-add-error");
  if (!result.ok) {
    if (error) {
      error.textContent = t(result.error);
      error.hidden = false;
    }
    return;
  }
  toast(result.already ? t("Deze vriend stond al in je lijst.") : t("Vriend toegevoegd."));
  renderFriends(new URLSearchParams());
}

function acceptFriend(code, name) {
  const result = friends.addFriend(code, name);
  if (!result.ok) {
    toast(t(result.error));
    return;
  }
  toast(t("Vriend toegevoegd."));
  renderFriends(new URLSearchParams());
}

/* ------------------------------ snelheidsduel ------------------------------ */

function stopDuelTimer() {
  if (duelTimerId) { window.clearInterval(duelTimerId); duelTimerId = null; }
}
function startDuelTimer() {
  stopDuelTimer();
  const tick = () => {
    const clock = document.querySelector("#duel-clock");
    if (!clock || !duelSession?.questionStartedAt) return;
    clock.textContent = friends.formatDuration(performance.now() - duelSession.questionStartedAt);
  };
  tick();
  duelTimerId = window.setInterval(tick, 100);
}
function duelCurrentPlayer() { if (!duelSession) return null; return duelSession.players[duelSession.turnIndex] || null; }
function duelOtherPlayer() { if (!duelSession) return null; return duelSession.players[duelSession.turnIndex === 0 ? 1 : 0] || null; }

function renderDuel(params = new URLSearchParams()) {
  const { segments } = parseRoute();
  const seed = friends.normalizeDuelSeed(segments[1] || params.get("seed") || "");
  if (!seed) {
    app.innerHTML = emptyState(t("Deze uitdaging bestaat niet"), t("Vraag je vriend om de link opnieuw te delen."), '<a class="btn" href="#/vrienden">' + t("Naar vrienden") + "</a>");
    document.title = t("Duel - EasyCodey");
    return;
  }
  const questions = friends.buildDuel(seed);
  if (!questions.length) { app.innerHTML = emptyState(t("Deze uitdaging bestaat niet"), t("Probeer het opnieuw."), '<a class="btn" href="#/vrienden">' + t("Naar vrienden") + "</a>"); return; }
  if (duelSession && duelSession.seed === seed && duelSession.questions?.length) {
    if (duelSession.finished) renderDuelResult();
    else if (duelSession.phase === "handoff") renderDuelHandoff();
    else renderDuelQuestion();
    return;
  }
  duelSession = null;
  const vsName = String(params.get("vs") || "").slice(0, 40);
  const previous = friends.getDuel(seed);
  app.innerHTML = `<div class="duel-page">
    <a class="back-link" href="#/vrienden">← ${t("Vrienden")}</a>
    <section class="duel-intro">
      <p class="eyebrow">EasyCodey · ${t("Snelheidsduel")}</p>
      <h1>${t("Wie vindt de fout het eerst?")}</h1>
      <p>${t("Speel om de beurt op hetzelfde toestel. Jullie krijgen dezelfde bugs, maar iedereen antwoordt op zijn eigen beurt.")}</p>
      <div class="duel-rules">
        <span>🔁 ${t("Om de beurt: eerst speler 1, dan speler 2")}</span>
        <span>⚡ ${t("Snel en juist = meer punten")}</span>
        <span>🏆 ${t("Hoogste score wint")}</span>
      </div>
      <div class="panel duel-setup">
        <h2>${t("Wie spelen er?")}</h2>
        <div class="duel-name-grid">
          <label class="field"><span>${t("Speler 1")}</span><input id="duel-name-1" type="text" maxlength="24" value="${e(store.getActiveProfile()?.name || t("Speler 1"))}" /></label>
          <label class="field"><span>${t("Speler 2")}</span><input id="duel-name-2" type="text" maxlength="24" value="${e(vsName || t("Speler 2"))}" /></label>
        </div>
        <p class="static-note">${t("Tip: speel op één toestel en geef het toestel door na elke beurt.")}</p>
      </div>
      ${previous ? `<p class="duel-previous">${t("Jouw vorige uitslag:")} <strong>${previous.score}</strong> ${t("punten")} · ${friends.formatDuration(previous.ms)}</p>` : ""}
      <div class="profile-actions">
        <button class="btn brand" type="button" data-action="duel-start" data-seed="${e(seed)}">⚔️ ${t("Start om de beurt")}</button>
        <button class="btn ghost" type="button" data-action="duel-share-challenge" data-seed="${e(seed)}" data-name="${e(vsName)}">${t("Deel de uitdaging")}</button>
      </div>
    </section>
  </div>`;
  document.title = t("Snelheidsduel - EasyCodey");
}

function renderDuelQuestion() {
  const session = duelSession; if (!session) return;
  const question = session.questions[session.questionIndex];
  const player = duelCurrentPlayer();
  if (!question || !player) { finishDuel(); return; }
  const total = session.questions.length;
  const turnNum = session.questionIndex * 2 + session.turnIndex + 1;
  const turnTotal = total * 2;
  app.innerHTML = `<div class="duel-page duel-playing">
    <div class="duel-topbar">
      <a class="back-link" href="#/vrienden">← ${t("Stop")}</a>
      <span class="duel-turn-badge">🔁 ${t("Beurt:")} <strong>${e(player.name)}</strong></span>
      <span class="duel-clock" id="duel-clock">0,0 s</span>
    </div>
    <div class="duel-progress"><i style="width:${Math.round((turnNum - 1) / turnTotal * 100)}%"></i></div>
    <section class="duel-card">
      <p class="eyebrow">${t("Vraag")} ${session.questionIndex + 1} / ${total} · ${t("Speler")} ${session.turnIndex + 1}/2</p>
      <h1>${e(t(question.question))}</h1>
      <p class="duel-vs"><strong>${e(player.name)}</strong>, ${t("jij bent aan de beurt. Kies de fout.")}</p>
      ${renderBugBlocks(question.bug.broken)}
      <div class="duel-options" role="group" aria-label="${t("Kies de fout")}">
        ${question.options.map((option, index) => `<button class="duel-option" type="button" data-action="duel-answer" data-index="${index}">${e(t(option))}</button>`).join("")}
      </div>
      <p class="duel-feedback" id="duel-feedback" role="status"></p>
    </section>
  </div>`;
  session.questionStartedAt = performance.now();
  startDuelTimer();
}

function renderDuelHandoff() {
  const session = duelSession; if (!session) return;
  const next = duelCurrentPlayer(); if (!next) { finishDuel(); return; }
  const prev = duelOtherPlayer();
  const total = session.questions.length; const turnNum = session.questionIndex * 2 + session.turnIndex + 1; const turnTotal = total * 2;
  app.innerHTML = `<div class="duel-page">
    <div class="duel-topbar"><a class="back-link" href="#/vrienden">← ${t("Stop")}</a><span class="duel-turn-badge">🔁 ${t("Beurt wisselt")}</span></div>
    <div class="duel-progress"><i style="width:${Math.round((turnNum - 1) / turnTotal * 100)}%"></i></div>
    <section class="duel-card duel-handoff-card">
      <span class="duel-result-icon" aria-hidden="true">📱</span>
      <p class="eyebrow">${t("Geef het toestel door")}</p>
      <h1>${t("Nu is")} ${e(next.name)} ${t("aan de beurt")}</h1>
      <p class="duel-vs">${prev ? `${e(prev.name)} ${t("is klaar.")}` : ""} ${t("Geef het toestel aan")} <strong>${e(next.name)}</strong>.</p>
      <div class="duel-score-grid duel-score-grid-2">${session.players.map((p,i)=>`<div class="${i===session.turnIndex?'is-next':''}"><strong>${p.score}</strong><span>${e(p.name)}</span></div>`).join("")}</div>
      <div class="profile-actions"><button class="btn brand" type="button" data-action="duel-continue">✅ ${t("Ik ben")} ${e(next.name)} — ${t("start mijn beurt")}</button></div>
    </section>
  </div>`;
  document.title = t("Beurt wisselen - EasyCodey");
}

function startDuel(seed) {
  const { params } = parseRoute();
  const questions = friends.buildDuel(seed); if (!questions.length) return;
  const name1 = String(document.querySelector("#duel-name-1")?.value || store.getActiveProfile()?.name || t("Speler 1")).trim().slice(0, 24) || t("Speler 1");
  let name2 = String(document.querySelector("#duel-name-2")?.value || params.get("vs") || t("Speler 2")).trim().slice(0, 24) || t("Speler 2");
  if (name2.toLowerCase() === name1.toLowerCase()) name2 = name2 + " (2)";
  duelSession = { seed, questions, players:[{name:name1,score:0,correct:0,totalMs:0},{name:name2,score:0,correct:0,totalMs:0}], turnIndex:0, questionIndex:0, questionStartedAt:performance.now(), finished:false, locked:false, phase:"answer", result:null };
  renderDuelQuestion();
}

async function answerDuel(index) {
  const session = duelSession; if (!session || session.locked || session.phase !== "answer") return;
  const question = session.questions[session.questionIndex]; const player = duelCurrentPlayer(); if (!question || !player) return;
  session.locked = true; stopDuelTimer();
  const elapsed = Math.max(0, performance.now() - session.questionStartedAt);
  const correct = Number(index) === question.correctIndex;
  if (correct) { const points = 100 + Math.max(0, 100 - Math.floor(elapsed / 100)); player.score += points; player.correct += 1; }
  player.totalMs += elapsed;
  document.querySelectorAll(".duel-option").forEach((button, optionIndex) => { button.disabled = true; if (optionIndex === question.correctIndex) button.classList.add("is-correct"); if (optionIndex === Number(index) && !correct) button.classList.add("is-wrong"); });
  const feedback = document.querySelector("#duel-feedback");
  if (feedback) { feedback.className = "duel-feedback " + (correct ? "is-ok" : "is-fail"); feedback.textContent = correct ? ("✓ " + t("Goed!")) : ("✕ " + t("De fout:") + " " + t(question.bug.duel.options[0])); }
  await new Promise((resolve) => window.setTimeout(resolve, correct ? 700 : 1100));
  session.locked = false;
  if (session.turnIndex === 0) { session.turnIndex = 1; session.phase = "handoff"; renderDuelHandoff(); }
  else { session.turnIndex = 0; session.questionIndex += 1; if (session.questionIndex >= session.questions.length) finishDuel(); else { session.phase = "handoff"; renderDuelHandoff(); } }
}

function finishDuel() {
  stopDuelTimer(); const session = duelSession; if (!session || session.finished) return; session.finished = true;
  const [p1,p2] = session.players;
  const winner = p1.score > p2.score ? p1 : p2.score > p1.score ? p2 : (p1.totalMs < p2.totalMs ? p1 : p2.totalMs < p1.totalMs ? p2 : null);
  session.result = { score:p1.score, correct:p1.correct, total:session.questions.length, ms:Math.max(1,Math.round(p1.totalMs)), p1:{...p1}, p2:{...p2}, winnerName:winner?.name||"" };
  friends.recordDuel(session.seed, { score:p1.score, correct:p1.correct, total:session.questions.length, ms:Math.max(1,Math.round(p1.totalMs)) });
  renderDuelResult(); celebrate(); toast(t("Duel klaar!"));
}

function renderDuelResult() {
  const session = duelSession; if (!session?.result) { renderDuel(new URLSearchParams()); return; }
  const { result, seed, players } = session; const [p1,p2] = players || [result.p1,result.p2];
  const code = friends.resultCode(seed, { score:p1.score, correct:p1.correct, total:result.total, ms:Math.max(1,Math.round(p1.totalMs)) });
  const winner = p1.score > p2.score ? p1 : p2.score > p1.score ? p2 : (p1.totalMs < p2.totalMs ? p1 : p2.totalMs < p1.totalMs ? p2 : null);
  const title = winner ? `${winner.name} ${t("wint!")} 🏆` : t("Gelijkspel!");
  app.innerHTML = `<div class="duel-page duel-result-page">
    <a class="back-link" href="#/vrienden">← ${t("Vrienden")}</a>
    <section class="duel-result-card">
      <span class="duel-result-icon" aria-hidden="true">⚔️</span>
      <p class="eyebrow">${t("Uitslag")} · ${t("om de beurt gespeeld")}</p>
      <h1>${e(title)}</h1>
      <div class="duel-score-grid duel-score-grid-2">
        <div class="${winner===p1?'is-winner':''}"><strong>${p1.score}</strong><span>${e(p1.name)}</span><small>${p1.correct}/${result.total} ${t("juist")} · ${friends.formatDuration(p1.totalMs)}</small></div>
        <div class="${winner===p2?'is-winner':''}"><strong>${p2.score}</strong><span>${e(p2.name)}</span><small>${p2.correct}/${result.total} ${t("juist")} · ${friends.formatDuration(p2.totalMs)}</small></div>
      </div>
      <div class="duel-code-box"><span>${t("Uitslagcode")}</span><code>${e(code)}</code></div>
      <div class="profile-actions">
        <button class="btn brand" type="button" data-action="duel-restart" data-seed="${e(seed)}">${t("Speel opnieuw")}</button>
        <button class="btn ghost" type="button" data-action="duel-share-challenge" data-seed="${e(seed)}">${t("Deel de uitdaging")}</button>
      </div>
      <p class="static-note">${t("Elke speler kreeg om de beurt dezelfde vraag. Zo is het eerlijk.")}</p>
    </section>
  </div>`;
  document.title = t("Uitslag - EasyCodey");
}

function compareDuelResult() {
  const input = document.querySelector("#duel-result-input");
  const output = document.querySelector("#duel-compare-output");
  const parsed = friends.parseResult(input?.value || "");
  if (!parsed || !duelSession?.result || parsed.seed !== duelSession.seed) { if (output) { output.className = "duel-compare-output is-fail"; output.textContent = t("Die uitslagcode hoort niet bij dit duel."); } return; }
  const mine = { score: duelSession.players?.[0]?.score ?? duelSession.result.score, correct: duelSession.players?.[0]?.correct ?? duelSession.result.correct, total: duelSession.result.total, ms: duelSession.players?.[0]?.totalMs ?? duelSession.result.ms };
  const outcome = friends.compareResults(mine, parsed);
  if (output) { output.className = "duel-compare-output " + (outcome < 0 ? "is-ok" : outcome > 0 ? "is-fail" : ""); output.textContent = outcome < 0 ? t("Jij wint! 🏆") : outcome > 0 ? t("Je vriend wint deze ronde.") : t("Gelijkspel!"); }
}

/* ------------------------------ AI-paneel ------------------------------ */

function updateAIStatus() {
  if (listening) {
    aiStatusEl.classList.add("offline");
    aiStatusEl.innerHTML = `<span class="dot busy"></span> ${e(t("Ik luister…"))}`;
    return;
  }
  const settings = store.getSettings();
  const mode = aiMode(settings, serverConfig);
  const configured = isAIConfigured(settings, serverConfig);

  // Zonder internet is er geen online coach. Zeg dat één keer duidelijk, in
  // plaats van online antwoorden te beloven die niet kunnen komen.
  if (navigator.onLine === false) {
    aiStatusEl.classList.add("offline");
    aiStatusEl.innerHTML = `<span class="dot"></span> ${e(t("Offline coach · geen internet"))}`;
    aiSetupEl.hidden = false;
    aiSetupEl.innerHTML = `<p>Je bent offline. De coach geeft nu <strong>algemene uitleg en stappenplannen</strong>. Je werk en je voortgang blijven bewaard.</p>
      <p>Zodra je weer internet hebt, krijg je antwoorden op maat.</p>`;
    return;
  }

  const needsCode =
    mode === "server" && serverConfig.accessCodeRequired && !settings.accessCode;

  if (needsCode) {
    aiStatusEl.classList.add("offline");
    aiStatusEl.innerHTML = `<span class="dot"></span> ${e(t("AI-coach · toegangscode nodig"))}`;
    aiSetupEl.hidden = false;
    aiSetupEl.innerHTML = `<p>Deze site vraagt een <strong>toegangscode</strong> voor de AI-coach.</p><button class="btn tiny" type="button" data-action="settings">Toegangscode instellen</button>`;
    return;
  }

  aiStatusEl.classList.toggle("offline", !configured);
  const countsQuota = configured && (mode === "server" || mode === "free");
  const quota = countsQuota ? pro.aiQuota() : null;
  const quotaText = !quota
    ? ""
    : quota.unlimited
      ? ` <span class="ai-quota">· ${t("onbeperkt")}</span>`
      : quota.remaining > 0
        ? ` <span class="ai-quota">· ${t("nog")} ${quota.remaining} ${t("vragen vandaag")}</span>`
        : ` <span class="ai-quota is-empty">· ${t("daglimiet bereikt")}</span>`;
  aiStatusEl.innerHTML = `<span class="dot"></span> ${e(t(aiModeLabel(mode)))}${quotaText}`;
  aiSetupEl.hidden = configured;

  if (!configured) {
    aiSetupEl.innerHTML = `<p>De <strong>offline coach</strong> staat aan. Je krijgt dan een algemeen stappenplan.</p>
       <p>Wil je duidelijke antwoorden op jouw vraag? Zet de online AI-coach aan. Dat is gratis en je hebt geen account nodig.</p>
       <button class="btn tiny" type="button" data-action="settings">Online AI aanzetten</button>`;
  }
}

function voiceLanguageTag() {
  const current = getLocale();
  return current === "en" ? "en-US" : current === "fr" ? "fr-FR" : "nl-NL";
}

function syncVoiceUI() {
  if (aiVoiceToggle) {
    const label = t(voiceReplies ? "Spreek antwoorden niet meer uit" : "Spreek antwoorden uit");
    aiVoiceToggle.setAttribute("aria-pressed", String(voiceReplies));
    aiVoiceToggle.setAttribute("aria-label", label);
    aiVoiceToggle.setAttribute("title", label);
    aiVoiceToggle.classList.toggle("active", voiceReplies);
  }
  if (aiMic) {
    const canListen = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    aiMic.hidden = !canListen;
    const label = t(listening ? "Microfoon uitzetten" : "Praat je bericht in");
    aiMic.setAttribute("aria-pressed", String(listening));
    aiMic.setAttribute("aria-label", label);
    aiMic.setAttribute("title", label);
    aiMic.classList.toggle("listening", listening);
  }
  document.querySelectorAll(".chat-speak").forEach((button) => {
    const label = t("Antwoord opnieuw afspelen");
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  });
}

function stopAIReply() {
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Negeer browsers zonder werkende spraakuitvoer.
    }
  }
}

function speakAIReply(content, { force = false } = {}) {
  if ((!voiceReplies && !force) || !("speechSynthesis" in window)) return false;
  if (typeof window.SpeechSynthesisUtterance === "undefined") return false;
  const text = speechText(content);
  if (!text) return false;

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = voiceLanguageTag();
    const voices = window.speechSynthesis.getVoices?.() || [];
    const prefix = utterance.lang.slice(0, 2).toLowerCase();
    const voice =
      voices.find((item) => item.lang.toLowerCase() === utterance.lang.toLowerCase()) ||
      voices.find((item) => item.lang.toLowerCase().startsWith(prefix));
    if (voice) utterance.voice = voice;
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

function toggleVoiceReplies() {
  voiceReplies = !voiceReplies;
  try {
    localStorage.setItem(VOICE_KEY, voiceReplies ? "1" : "0");
  } catch {
    // Zonder opslag werkt de schakelaar alleen voor deze sessie.
  }
  syncVoiceUI();
  if (!voiceReplies) stopAIReply();
  toast(t(voiceReplies ? "Antwoorden worden voorgelezen." : "Antwoorden worden niet meer voorgelezen."));
}

function setMicState(active) {
  listening = Boolean(active);
  syncVoiceUI();
  updateAIStatus();
}

function voiceErrorToast(code) {
  const message =
    code === "not-allowed" || code === "service-not-allowed"
      ? "De microfoon is niet toegestaan. Controleer je browserinstellingen."
      : code === "no-speech"
        ? "Ik kon niets horen. Probeer het opnieuw."
        : code === "network"
          ? "Spraakherkenning is even niet bereikbaar. Probeer het later opnieuw."
          : code === "audio-capture"
            ? "Ik kon de microfoon niet openen."
            : "Spraak invoer werkte even niet. Probeer het opnieuw.";
  toast(t(message));
}

function startVoiceInput() {
  if (listening) {
    speechRecognition?.stop();
    return;
  }
  if (aiStreaming) return;

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    toast(t("Spraak invoer wordt niet ondersteund door deze browser."));
    return;
  }

  stopAIReply();
  try {
    const recognition = new Recognition();
    speechRecognition = recognition;
    recognition.lang = voiceLanguageTag();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    let sent = false;

    recognition.onstart = () => setMicState(true);
    recognition.onresult = (event) => {
      let transcript = "";
      for (let index = 0; index < event.results.length; index += 1) {
        transcript += event.results[index][0].transcript;
      }
      transcript = String(transcript).trim();
      if (!transcript) return;
      aiInput.value = transcript;
      aiInput.style.height = "auto";
      aiInput.style.height = `${Math.min(aiInput.scrollHeight, 120)}px`;
      if (event.results[event.results.length - 1].isFinal && !sent) {
        sent = true;
        window.setTimeout(() => sendAIMessage(transcript), 0);
      }
    };
    recognition.onerror = (event) => {
      setMicState(false);
      voiceErrorToast(event?.error || "");
    };
    recognition.onend = () => {
      setMicState(false);
      if (!aiStreaming) updateAIStatus();
    };
    recognition.start();
  } catch {
    setMicState(false);
    toast(t("Spraak invoer werkte even niet. Probeer het opnieuw."));
  }
}

function addSpeakButton(body, content) {
  if (!body || !content || !("speechSynthesis" in window)) return;
  body.querySelectorAll(".chat-speak").forEach((button) => {
    speakTargets.delete(button);
    button.remove();
  });
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chat-speak";
  button.dataset.action = "speak-message";
  button.textContent = "🔊";
  button.setAttribute("aria-label", t("Antwoord opnieuw afspelen"));
  button.setAttribute("title", t("Antwoord opnieuw afspelen"));
  speakTargets.set(button, content);
  body.append(button);
}

function renderAIContext() {
  if (!currentContext) {
    aiContextEl.hidden = true;
    aiContextEl.innerHTML = "";
    return;
  }

  const idea = findIdea(currentContext.ideaId);
  if (!idea) {
    currentContext = null;
    aiContextEl.hidden = true;
    return;
  }

  const step = Number.isInteger(currentContext.stepIndex) ? idea.steps[currentContext.stepIndex] : null;
  const progress = ideaProgress(idea);
  aiContextEl.hidden = false;
  aiContextEl.innerHTML = `<span>📌 <strong>${e(ct(idea.title))}</strong>${
    step ? ` · ${t("stap")} ${currentContext.stepIndex + 1}: ${e(ct(step.title))}` : ` · ${progress.done}/${progress.total} ${t("stappen")}`
  }</span><button type="button" data-action="clear-context" aria-label="Context wissen">✕</button>`;
}

function openAI(context) {
  rememberFocus();
  // Zonder nieuwe context blijft het project waar je naar kijkt staan.
  if (context !== undefined) currentContext = context;
  renderAIContext();
  document.body.classList.add("ai-open");
  aiPanel.classList.add("open");
  aiBackdrop.classList.add("open");
  aiPanel.setAttribute("aria-hidden", "false");
  aiBackdrop.setAttribute("aria-hidden", "false");
  document.querySelectorAll('[data-action="open-ai"]').forEach((button) => {
    button.setAttribute("aria-expanded", "true");
  });
  ensureGreeting();
  window.setTimeout(() => aiInput.focus(), 120);
}

function closeAI() {
  if (listening) speechRecognition?.stop();
  stopAIReply();
  document.body.classList.remove("ai-open");
  aiPanel.classList.remove("open");
  aiBackdrop.classList.remove("open");
  aiPanel.setAttribute("aria-hidden", "true");
  aiBackdrop.setAttribute("aria-hidden", "true");
  document.querySelectorAll('[data-action="open-ai"]').forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
  restoreFocus();
}

function appendAIMessage(role, content, { typing = false, keep = true } = {}) {
  const wrapper = document.createElement("div");
  wrapper.className = `msg ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "msg-avatar";
  const active = store.getActiveProfile();
  const userInitial = active ? active.name.trim().charAt(0).toUpperCase() : "J";
  avatar.textContent = role === "user" ? userInitial : "✦";
  const body = document.createElement("div");
  body.className = "msg-body";
  body.innerHTML = typing
    ? '<span class="typing"><i></i><i></i><i></i></span>'
    : renderMarkdown(content);
  if (role === "assistant" && !typing && content) addSpeakButton(body, content);
  wrapper.append(avatar, body);
  aiMessagesEl.append(wrapper);
  if (keep) aiMessages.push({ role, content });
  if (role === "user") hideAIIntake();
  scrollAIMessages();
  return body;
}

function hideAIIntake() {
  const intake = document.querySelector("#ai-intake");
  if (intake) intake.hidden = true;
}

let chatLoaded = false;

function loadChatHistory() {
  if (chatLoaded) return;
  chatLoaded = true;
  const history = store.getChatHistory();
  if (!history.length) return;
  aiMessagesEl.innerHTML = "";
  aiMessages = [];
  history.forEach((message) => {
    appendAIMessage(message.role, message.content, { keep: false });
  });
  aiMessages = history.map((message) => ({ ...message }));
  greetingShown = true;
  if (aiMessages.some((message) => message.role === "user")) hideAIIntake();
  scrollAIMessages();
}

function persistChatHistory() {
  store.saveChatHistory(aiMessages);
}

function ensureGreeting() {
  loadChatHistory();
  if (greetingShown) return;
  greetingShown = true;
  const active = store.getActiveProfile();
  const hello = active ? `Hoi ${active.name}` : "Hoi";
  appendAIMessage(
    "assistant",
    `## ${hello}, ik ben EasyCoach

Vraag me gewoon iets over Scratch, je project of een blok dat niet werkt. Je kunt ook even kletsen. Ik kijk mee met de stap en de blokken waar je nu naar kijkt, en geef een kleine volgende stap als die helpt.`,
    { keep: false }
  );
}

function appendFollowUps(body, contextPayload) {
  const wrapper = body?.closest?.(".msg");
  if (!wrapper) return;

  const prompts = contextPayload?.error
    ? ["Waarom gaat dit mis?", "Geef de kleinste fix.", "Leg dit simpeler uit."]
    : contextPayload?.step
      ? ["Leg deze stap simpeler uit.", "Waarom werkt deze code?", "Wat kan ik nu proberen?"]
      : ["Geef een voorbeeld.", "Maak een kort plan.", "Leg dit simpeler uit."];

  // Eén rij suggesties per antwoord. Oude rijen weghalen houdt het gesprek rustig.
  wrapper.parentElement?.querySelectorAll(".chat-followups").forEach((row) => row.remove());
  const row = document.createElement("div");
  row.className = "chat-followups";
  prompts.forEach((prompt) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = "follow-up";
    button.dataset.prompt = prompt;
    button.textContent = t(prompt);
    row.append(button);
  });
  wrapper.insertAdjacentElement("afterend", row);
}

function scrollAIMessages() {
  aiMessagesEl.scrollTop = aiMessagesEl.scrollHeight;
}

function buildContextPayload() {
  const active = store.getActiveProfile();
  const difficult = store.getDifficultSteps().slice(0, 5).map((entry) => {
    const difficultIdea = findIdea(entry.ideaId);
    return {
      ideaId: entry.ideaId,
      ideaTitle: difficultIdea?.title || entry.ideaId,
      step: entry.stepIndex,
      stepTitle: difficultIdea?.steps[entry.stepIndex]?.title || ""
    };
  });
  const base = {
    language: getLocale(),
    learner: active?.name ? { name: active.name } : null,
    code: typeof currentContext?.code === "string" ? currentContext.code : "",
    error: currentContext?.error || null,
    difficult
  };

  if (!currentContext) return base;
  const idea = findIdea(currentContext.ideaId);
  if (!idea) return base;
  const step = Number.isInteger(currentContext.stepIndex) ? idea.steps[currentContext.stepIndex] : null;
  const progress = ideaProgress(idea);
  return {
    ...base,
    idea: {
      title: ct(idea.title),
      category: ct(idea.category),
      level: ct(idea.level),
      summary: ct(idea.summary),
      stepsDone: progress.done,
      stepsTotal: progress.total,
      isDone: progress.isDone
    },
    step: step
      ? {
          index: currentContext.stepIndex,
          total: idea.steps.length,
          title: ct(step.title),
          text: ct(step.text),
          code: step.code
        }
      : null
  };
}

function setAIBusy(busy) {
  aiStreaming = busy;
  aiSend.disabled = busy;
  aiInput.disabled = busy;
  if (aiMic) aiMic.disabled = busy;
}

async function sendAIMessage(text, { skipUser = false } = {}) {
  const message = String(text || "").trim();
  if (!message || aiStreaming) return;

  stopAIReply();
  ensureGreeting();
  if (!skipUser) appendAIMessage("user", message);
  aiInput.value = "";
  aiInput.style.height = "auto";

  const body = appendAIMessage("assistant", "", { typing: true, keep: false });
  const contextPayload = buildContextPayload();
  const settings = store.getSettings();
  const mode = aiMode(settings, serverConfig);
  const configured = isAIConfigured(settings, serverConfig);
  const countsQuota = configured && (mode === "server" || mode === "free");

  if (countsQuota && !pro.canAskAI()) {
    const quota = pro.aiQuota();
    const reply = cleanCoachReply(
      `${t("Je daglimiet is bereikt.")} ${t("Je gebruikte vandaag")} ${quota.used} ${t("van de")} ${quota.limit} ${t(
        "gratis AI-vragen."
      )}\n\n${t("Met EasyCodey Pro krijg je 100 vragen per dag. De offline coach blijft altijd gratis.")}`
    );
    body.innerHTML = `${renderMarkdown(reply)}<a class="btn tiny" href="#/pro">✦ ${t("Bekijk EasyCodey Pro")}</a>`;
    aiMessages.push({ role: "assistant", content: reply });
    persistChatHistory();
    setAIBusy(false);
    updateAIStatus();
    scrollAIMessages();
    return;
  }

  setAIBusy(true);
  aiStatusEl.innerHTML = '<span class="dot busy"></span> EasyCoach denkt na…';

  if (!configured) {
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    const reply = cleanCoachReply(offlineReply({ text: message, context: contextPayload }));
    body.innerHTML = renderMarkdown(reply);
    addSpeakButton(body, reply);
    aiMessages.push({ role: "assistant", content: reply });
    persistChatHistory();
    appendFollowUps(body, contextPayload);
    if (voiceReplies) speakAIReply(reply);
    setAIBusy(false);
    updateAIStatus();
    scrollAIMessages();
    return;
  }

  let full = "";
  if (countsQuota) pro.recordAIQuestion();
  try {
    await streamChat({
      messages: aiMessages.slice(-22),
      context: contextPayload,
      settings,
      serverConfig,
      onDelta: (delta) => {
        full += delta;
        body.innerHTML = renderMarkdown(cleanCoachReply(full));
        scrollAIMessages();
      }
    });

    full = cleanCoachReply(full);
    if (!full.trim()) throw new Error("Leeg antwoord van de AI.");
    aiMessages.push({ role: "assistant", content: full });
    persistChatHistory();
    body.innerHTML = renderMarkdown(full);
    addSpeakButton(body, full);
    appendFollowUps(body, contextPayload);
    if (voiceReplies) speakAIReply(full);
  } catch (error) {
    if (error.status === 401 || error.code === "no-key") {
      aiSetupEl.hidden = false;
    }
    const fallback = offlineReply({ text: message, context: contextPayload });
    const note =
      error.status === 429
        ? "**Het is even druk bij de AI.** Ik help je tijdelijk met de offline coach.\n\n"
        : "**De AI is even niet bereikbaar.** Ik help je met de offline coach.\n\n";
    const reply = cleanCoachReply(note + fallback);
    body.innerHTML =
      renderMarkdown(reply) +
      `<button class="chat-retry" type="button" data-action="retry-ai" data-prompt="${e(message)}">↻ Opnieuw proberen met AI</button>`;
    addSpeakButton(body, reply);
    aiMessages.push({ role: "assistant", content: reply });
    persistChatHistory();
    appendFollowUps(body, contextPayload);
    if (voiceReplies) speakAIReply(reply);
    if (mode === "free") {
      analytics.trackEvent("ai-coach-fout");
    }
  } finally {
    persistChatHistory();
    setAIBusy(false);
    updateAIStatus();
    scrollAIMessages();
  }
}

function retryAIMessage(text) {
  const message = String(text || "").trim();
  if (!message || aiStreaming) return;

  // Haal het mislukte antwoord weg, zodat het gesprek niet dubbel wordt.
  const nodes = aiMessagesEl.querySelectorAll(".msg.assistant");
  const last = nodes[nodes.length - 1];
  last?.remove();
  if (aiMessages.length && aiMessages[aiMessages.length - 1].role === "assistant") {
    aiMessages.pop();
  }
  sendAIMessage(message, { skipUser: true });
}

function clearChat() {
  stopAIReply();
  aiMessages = [];
  greetingShown = false;
  chatLoaded = true;
  aiMessagesEl.innerHTML = "";
  store.clearChatHistory();
  const intake = document.querySelector("#ai-intake");
  if (intake) intake.hidden = false;
  ensureGreeting();
  toast("Gesprek gewist.");
}

function applyTextSize(size) {
  const value = ["normaal", "groot", "extra"].includes(size) ? size : "normaal";
  document.documentElement.dataset.textSize = value;
}

function formatBytes(bytes) {
  const value = Number(bytes) || 0;
  if (value < 1024) return `${value} bytes`;
  if (value < 1024 * 1024) return `${Math.round(value / 1024)} kB`;
  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function renderPrivacySummary() {
  const box = document.querySelector("#privacy-summary");
  if (!box) return;
  const data = store.getLocalDataSummary();
  const rows = [
    ["Profielen op dit toestel", data.profiles],
    ["Projecten met voortgang", data.projectsWithProgress],
    ["Eigen ideeën", data.customIdeas],
    ["Berichten in je AI-gesprek", data.chatMessages],
    ["Tekens in je editor", data.editorChars]
  ];
  box.innerHTML = `
    <ul class="privacy-list">
      ${rows.map(([label, value]) => `<li><span>${e(label)}</span><strong>${new Intl.NumberFormat(localeTag()).format(value)}</strong></li>`).join("")}
    </ul>
    <p class="static-note">Samen ongeveer <strong>${e(formatBytes(data.bytes))}</strong> in ${data.storageKeys} bewaarde onderdelen. Je voortgang en account blijven staan als je de app sluit.</p>
  `;
}

function wipeAllData() {
  const first = window.confirm(
    "Weet je het zeker?\n\nJe voortgang, je code, je AI-gesprek, je instellingen en alle accounts op dit toestel worden gewist. Dit kan niet ongedaan worden gemaakt.\n\nTip: maak eerst een back-up via Mijn profiel."
  );
  if (!first) return;
  const typed = window.prompt('Typ WISSEN (met hoofdletters) om alles te verwijderen:');
  if (typed === null) return;
  if (typed.trim().toUpperCase() !== "WISSEN") {
    toast("Niets gewist. Typ precies WISSEN om te bevestigen.");
    return;
  }
  store.clearAllLocalData();
  try {
    sessionStorage.setItem("easycodey.wiped.v1", "1");
  } catch {
    // Negeer.
  }
  window.location.hash = "#/";
  window.location.reload();
}

/* ------------------------------ instellingen ------------------------------ */

function syncThemeChoice() {
  const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  document.querySelectorAll('[data-action="theme-mode"]').forEach((button) => {
    const active = button.dataset.theme === current;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

/* Het instellingenpaneel is de centrale plek voor account, vrienden, thema,
   taal, app, doneren en privacy. Zo staan er geen losse knoppen meer in de
   header. */
function renderSettingsHub() {
  const account = document.querySelector("#settings-account");
  const invite = document.querySelector("#settings-invite");
  if (!account || !invite) return;
  const active = store.getActiveProfile();

  if (active) {
    account.innerHTML = `<div class="settings-account-row">
      <span class="settings-avatar" aria-hidden="true">${e(
        active.name.trim().charAt(0).toUpperCase() || "?"
      )}</span>
      <div><strong>${e(active.name)}</strong><small>${t("Ingelogd op dit toestel")}</small></div>
      <a class="btn ghost tiny" href="#/profiel">${t("Beheer mijn account")}</a>
    </div>`;
    invite.innerHTML = `<div class="settings-invite-row">
      <code>${e(friends.getMyCode())}</code>
      <button class="btn brand tiny" type="button" data-action="settings-invite">${t("Nodig een vriend uit")}</button>
    </div>
    <p class="settings-help">${t("Deel de link. Je vriend klikt één keer en jullie zijn vrienden. Een account is nodig, een code niet.")}</p>`;
  } else {
    account.innerHTML = `<p class="settings-help">${t("Nog geen account. Maak er een aan om je voortgang te bewaren en vrienden uit te nodigen.")}</p>
      <a class="btn brand tiny" href="#/profiel">${t("Maak een account")}</a>`;
    invite.innerHTML = `<p class="settings-help">${t("Vrienden en duels horen bij je account. Maak eerst een account aan.")}</p>
      <a class="btn ghost tiny" href="#/profiel">${t("Naar mijn profiel")}</a>`;
  }
  syncThemeChoice();
}

function openSettings() {
  rememberFocus();
  const currentHash = location.hash || "#/";
  if (!currentHash.startsWith("#/instellingen")) settingsReturnHash = currentHash;
  const settings = store.getSettings();
  document.querySelector("#cfg-key").value = settings.apiKey;
  document.querySelector("#cfg-model").value = settings.model;
  document.querySelector("#cfg-base").value = settings.baseUrl;
  document.querySelector("#cfg-access").value = settings.accessCode;
  document.querySelector("#cfg-online").checked = settings.useOnlineAI !== false;
  document.querySelector("#cfg-text-size").value = settings.textSize || "normaal";
  syncLanguageUI();
  document.querySelector("#cfg-key-hint").textContent =
    "Laat leeg voor de gratis online AI-coach.";
  renderSettingsHub();
  renderPrivacySummary();
  settingsModal.hidden = false;
  window.setTimeout(
    () => document.querySelector("#settings-account a, [data-action='close-settings']")?.focus(),
    80
  );
}

function closeSettings() {
  if (settingsModal.hidden) return;
  settingsModal.hidden = true;
  restoreFocus();
}

/* Sluiten brengt je terug naar de pagina waar je instellingen opende,
   niet standaard naar het startscherm. */
function closeSettingsAndReturn() {
  closeSettings();
  if ((location.hash || "#/").replace(/^#\/?/, "") === "instellingen") {
    location.hash = settingsReturnHash;
  }
}

function saveSettings() {
  const nextLocale = document.querySelector("#cfg-locale")?.value || getLocale();
  if (LOCALES.includes(nextLocale) && nextLocale !== getLocale()) setLocale(nextLocale);
  store.saveSettings({
    apiKey: document.querySelector("#cfg-key").value,
    model: document.querySelector("#cfg-model").value,
    baseUrl: document.querySelector("#cfg-base").value,
    accessCode: document.querySelector("#cfg-access").value,
    useOnlineAI: document.querySelector("#cfg-online").checked,
    textSize: document.querySelector("#cfg-text-size").value
  });
  applyTextSize(store.getSettings().textSize);
  closeSettings();
  updateAIStatus();
  toast("Instellingen opgeslagen.");
}

/* ------------------------------ generator ------------------------------ */

function openGenerator() {
  rememberFocus();
  const form = document.querySelector("#generator-form");
  form.reset();
  document.querySelector("#gen-topic").value = "";
  document.querySelector("#gen-level").value = "Beginner";
  document.querySelector("#gen-time").value = "45 min";
  document.querySelector("#gen-category").value = "";
  document.querySelector("#gen-status").textContent = "";
  document.querySelector("#gen-submit").disabled = false;
  generatorModal.hidden = false;
  window.setTimeout(() => document.querySelector("#gen-topic").focus(), 80);
}

function closeGenerator() {
  generatorModal.hidden = true;
  restoreFocus();
}

/* ------------------------------ doneren ------------------------------ */

function cleanIban(value) {
  return String(value || "").replace(/[^a-z0-9]/gi, "").toUpperCase();
}

function isValidIban(value) {
  const iban = cleanIban(value);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  const digits = rearranged.replace(/[A-Z]/g, (letter) => String(letter.charCodeAt(0) - 55));
  let remainder = 0;
  for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  return remainder === 1;
}

function formatIban(value) {
  return cleanIban(value).replace(/(.{4})/g, "$1 ").trim();
}

async function copyIban() {
  const text = formatIban(serverConfig.donateIban);
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  toast(t("IBAN gekopieerd."));
}

function syncDonateAmounts() {
  document.querySelectorAll("[data-action='donate-amount']").forEach((chip) => {
    const active = Number(chip.dataset.amount) === donateAmount;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function renderDonationQr() {
  const box = document.querySelector("#donate-qr");
  if (!box) return;
  const svg = donationQrSvg(donateAmount);
  box.innerHTML = svg;
  box.hidden = !svg;
  const hint = document.querySelector("#donate-qr-hint");
  if (hint) hint.hidden = !svg;
}

function donationDetailsText() {
  const name = String(serverConfig.donateName || "Yousef Abujarad (EasyCodey)").trim();
  return [
    `IBAN: ${formatIban(serverConfig.donateIban)}`,
    `Naam: ${name}`,
    `Bedrag: € ${donateAmount},00`,
    "Mededeling: EasyCodey donatie"
  ].join("\n");
}

async function copyDonationDetails() {
  if (await writeClipboard(donationDetailsText())) toast(t("Betaalgegevens gekopieerd."));
  else toast(t("Kopiëren lukte niet. Selecteer de gegevens en kopieer ze zelf."));
}

function setDonateAmount(amount) {
  donateAmount = Math.min(500, Math.max(1, Number(amount) || 5));
  syncDonateAmounts();
  renderDonationQr();
}

function applyDonateConfig() {
  const url = String(serverConfig.donateUrl || "").trim();
  const label = String(serverConfig.donateLabel || "").trim() || "Doneer";
  const noteText = String(serverConfig.donateNote || "").trim();
  const hasUrl = /^https?:\/\//i.test(url);
  const hasIban = isValidIban(serverConfig.donateIban);
  const configured = hasUrl || hasIban || Boolean(serverConfig.paypalDonateButtonId);

  const header = document.querySelector("#donate-header");
  const footer = document.querySelector("#donate-footer");
  const separator = document.querySelector("#donate-footer-sep");
  const options = document.querySelector("#donate-options");
  const ibanBlock = document.querySelector("#donate-iban");
  const ibanValue = document.querySelector("#donate-iban-value");
  const bank = document.querySelector("#donate-bank");
  const empty = document.querySelector("#donate-empty");
  const main = document.querySelector("#donate-main");
  const note = document.querySelector("#donate-note");
  const monthly = document.querySelector("#donate-monthly");
  const monthlyLink = document.querySelector("#donate-monthly-link");
  const monthlyNote = document.querySelector("#donate-monthly-note");
  const paypalModal = document.querySelector("#paypal-modal-slot");

  // Maandelijks steunen loopt via een externe provider (bijvoorbeeld Ko-fi).
  // Zonder ingestelde link tonen we niets, zodat er nooit een dode knop staat.
  const monthlyUrl = String(serverConfig.donateMonthlyUrl || "").trim();
  const hasMonthlyUrl = /^https?:\/\//i.test(monthlyUrl);
  if (monthly) monthly.hidden = !hasMonthlyUrl;
  if (monthlyNote) monthlyNote.hidden = !hasMonthlyUrl;
  if (monthlyLink && hasMonthlyUrl) {
    monthlyLink.href = monthlyUrl;
    monthlyLink.textContent = `♥ ${
      String(serverConfig.donateMonthlyLabel || "Steun maandelijks").trim() ||
      "Steun maandelijks"
    }`;
  }

  if (header) header.hidden = !configured;
  if (footer) footer.hidden = !configured;
  if (separator) separator.hidden = !configured;

  if (hasUrl) {
    main.href = url;
    main.textContent = `♥ ${label}`;
    note.textContent = noteText;
    note.hidden = !noteText;
    options.hidden = false;
  } else {
    options.hidden = true;
  }

  if (hasIban) {
    ibanValue.textContent = formatIban(serverConfig.donateIban);
    const bankName = String(serverConfig.donateBank || "").trim();
    const holder = String(serverConfig.donateName || "").trim();
    bank.textContent = [bankName, holder].filter(Boolean).join(" · ");
    bank.hidden = !bank.textContent;
    ibanBlock.hidden = false;
    syncDonateAmounts();
    renderDonationQr();
  } else {
    ibanBlock.hidden = true;
  }

  empty.hidden = configured;
  if (paypalModal) paypalModal.hidden = !serverConfig.paypalDonateButtonId;
}

function openDonate() {
  rememberFocus();
  if (donateModal.hidden) {
    applyDonateConfig();
    donateModal.hidden = false;
  }
  if (serverConfig.paypalDonateButtonId && !document.querySelector("#paypal-modal-slot")?.hidden) {
    void mountPaypalButton(
      serverConfig.paypalDonateButtonId,
      document.querySelector("#paypal-modal-button")
    );
  }
}

function closeDonate() {
  donateModal.hidden = true;
  restoreFocus();
}

/* ------------------------------ python-uitvoer ------------------------------ */

const PYODIDE_VERSION = "0.28.3";
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

const PLAYGROUND_EXAMPLES = {
  hallo: 'print("Hallo EasyCodey!")',
  rekenen: 'naam = "EasyCodey"\nleeftijd = 1\nprint(f"{naam} is {leeftijd} jaar.")\nprint("2 + 3 =", 2 + 3)',
  loop: 'for i in range(1, 6):\n    print("Stap", i)\n\nprint("Klaar!")',
  lijst: 'projecten = ["Raad het getal", "Weer-app", "Pingpong"]\nprojecten.sort()\n\nfor project in projecten:\n    print("-", project)',
  functie: 'def begroet(naam):\n    return f"Hallo, {naam}!"\n\nprint(begroet("Python"))\nprint(begroet("EasyCodey"))',
  raad: 'geheim = 7\n\nfor gok in [3, 7, 9]:\n    if gok < geheim:\n        print(gok, "is te laag")\n    elif gok > geheim:\n        print(gok, "is te hoog")\n    else:\n        print(gok, "is goed!")'
};

let pyodidePromise = null;
let pyodideLoaded = false;
const PYTHON_READY_KEY = "easycodey.python.ready.v1";

function setPythonReady(ready) {
  pythonOfflineReady = Boolean(ready);
  try {
    if (ready) localStorage.setItem(PYTHON_READY_KEY, "1");
  } catch {
    // Zonder opslag blijft Python gewoon werken.
  }
  updatePythonBadges();
}

function updatePythonBadges() {
  document.querySelectorAll("[data-python-ready]").forEach((badge) => {
    badge.hidden = !pythonOfflineReady;
  });
}

function readPythonReady() {
  try {
    pythonOfflineReady = localStorage.getItem(PYTHON_READY_KEY) === "1";
  } catch {
    pythonOfflineReady = false;
  }
  updatePythonBadges();
}

function pythonErrorElements(source) {
  const editor = source === "editor";
  return {
    help: document.querySelector(editor ? "#editor-ai-help" : "#playground-ai-help"),
    jump: document.querySelector(editor ? "#editor-jump-error" : "#playground-jump-error")
  };
}

function clearPythonError(source) {
  lastPythonError = null;
  const { help, jump } = pythonErrorElements(source);
  if (help) help.hidden = true;
  if (jump) jump.hidden = true;
}

function showPythonError(error, code, output, source) {
  const info = explainPythonError(error, code);
  const friendly = formatPythonError(error, code);
  output.classList.add("error");
  output.textContent = friendly;
  const line = Number(info?.line) || 0;
  lastPythonError = {
    source,
    code: String(code || ""),
    message: String(error?.message || error || ""),
    line
  };
  const { help, jump } = pythonErrorElements(source);
  if (help) help.hidden = false;
  if (jump) {
    jump.hidden = line <= 0;
    if (line > 0) jump.textContent = `Bekijk regel ${line}`;
  }
}

async function prepareOfflinePython(button) {
  const source = button?.dataset?.source === "editor" ? "editor" : "playground";
  const status = document.querySelector(source === "editor" ? "#editor-status" : "#playground-status");
  if (status) {
    status.className = "playground-status busy";
    status.textContent = pythonOfflineReady ? "Python is al klaar voor offline gebruik." : "Python wordt gedownload (eenmalig, ±10 MB)…";
  }
  try {
    const pyodide = await loadPyodideRuntime();
    await pyodide.runPythonAsync("1 + 1");
    setPythonReady(true);
    if (status) {
      status.className = "playground-status";
      status.textContent = "Klaar: Python werkt nu ook zonder internet.";
    }
    toast("Python is klaar voor offline gebruik.");
  } catch (error) {
    if (status) {
      status.className = "playground-status error";
      status.textContent = "Downloaden lukte niet. Controleer je internet en probeer opnieuw.";
    }
    toast("Python kon niet worden gedownload. Probeer het later opnieuw.");
  }
}

const PYTHON_LOAD_FACTS = [
  "Wist je dat? Python is genoemd naar Monty Python, niet naar de slang.",
  "Wist je dat? Python wordt gebruikt door NASA, Google en Spotify.",
  "Wist je dat? Met print() toon je tekst op het scherm.",
  "Wist je dat? In Python is inspringen (spaties) heel belangrijk.",
  "Wist je dat? Variabelen zijn doosjes waar je een waarde in bewaart.",
  "Wist je dat? Met een for-lus kun je iets meerdere keren herhalen."
];
let pythonLoadTimer = null;
function startPythonLoadUI(statusEl) {
  if (!statusEl || pyodideLoaded) return;
  const fact = PYTHON_LOAD_FACTS[Math.floor(Math.random() * PYTHON_LOAD_FACTS.length)];
  let pct = 8;
  statusEl.className = "playground-status busy";
  statusEl.innerHTML = `<span class="py-load"><span class="py-load-top"><strong>Python laden...</strong><span class="py-load-pct">8%</span></span><span class="py-load-bar" aria-hidden="true"><i style="width:8%"></i></span><span class="py-load-fact">${fact}</span></span>`;
  clearInterval(pythonLoadTimer);
  pythonLoadTimer = setInterval(() => {
    pct = Math.min(92, pct + Math.max(1, Math.round((95 - pct) / 8)));
    const pctEl = statusEl.querySelector('.py-load-pct');
    const bar = statusEl.querySelector('.py-load-bar i');
    if (pctEl) pctEl.textContent = pct + '%';
    if (bar) bar.style.width = pct + '%';
  }, 700);
}
function finishPythonLoadUI(statusEl, ok = true) {
  clearInterval(pythonLoadTimer);
  pythonLoadTimer = null;
  if (!statusEl) return;
  const bar = statusEl.querySelector('.py-load-bar i');
  const pctEl = statusEl.querySelector('.py-load-pct');
  if (bar) bar.style.width = '100%';
  if (pctEl) pctEl.textContent = '100%';
}

function loadPyodideRuntime() {
  if (!pyodidePromise) {
    pyodidePromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${PYODIDE_BASE}pyodide.js`;
      script.onload = () => {
        if (typeof window.loadPyodide !== "function") {
          reject(new Error("Pyodide kon niet worden geladen."));
          return;
        }
        window.loadPyodide({ indexURL: PYODIDE_BASE }).then(resolve, reject);
      };
      script.onerror = () => reject(new Error("Pyodide kon niet worden geladen. Controleer je internetverbinding."));
      document.head.appendChild(script);
    }).catch((error) => {
      pyodidePromise = null;
      throw error;
    });
  }
  return pyodidePromise;
}

function loadPlaygroundExample() {
  const key = document.querySelector("#playground-example").value;
  playgroundCode.value = PLAYGROUND_EXAMPLES[key] || PLAYGROUND_EXAMPLES.hallo;
}

function openPlayground(initialCode = "", context = null) {
  pendingRunContext = context;
  if (context) currentContext = { ideaId: context.ideaId, stepIndex: context.stepIndex };
  rememberFocus();
  if (typeof initialCode === "string" && initialCode.trim()) {
    playgroundCode.value = initialCode;
  } else if (!playgroundCode.value.trim()) {
    loadPlaygroundExample();
  }
  playgroundModal.hidden = false;
  updatePythonBadges();
  window.setTimeout(() => {
    playgroundCode.focus();
    playgroundCode.setSelectionRange(playgroundCode.value.length, playgroundCode.value.length);
  }, 80);
}

function closePlayground() {
  playgroundModal.hidden = true;
  restoreFocus();
}

function clearPlayground() {
  playgroundCode.value = "";
  playgroundOutput.textContent = "Uitvoer verschijnt hier.";
  playgroundOutput.classList.remove("error");
  clearPythonError("playground");
  playgroundStatus.textContent = "";
  playgroundStatus.className = "playground-status";
  const check = document.querySelector("#playground-check");
  if (check) check.hidden = true;
  playgroundCode.focus();
}

function askInBrowser(question) {
  const text = String(question || "").trim();
  const message = text
    ? `${text}\n\nTyp je antwoord en druk op Enter:`
    : "Het programma vraagt om invoer.\n\nTyp je antwoord en druk op Enter:";
  const value = window.prompt(message, "");
  return value === null ? "" : value;
}

window.easyCodeyAsk = askInBrowser;

const INPUT_OVERRIDE_PY = `
import builtins as _builtins
from js import window as _window

def _easycodey_input(prompt=""):
    answer = _window.easyCodeyAsk("" if prompt is None else str(prompt))
    if answer is None:
        return ""
    return str(answer)

_builtins.input = _easycodey_input
`;

let inputOverrideInstalled = false;

async function executePython(code, append) {
  const pyodide = await loadPyodideRuntime();
  pyodideLoaded = true;
  setPythonReady(true);
  pyodide.setStdout({ batched: append });
  pyodide.setStderr({ batched: append });
  pyodide.setStdin({
    stdin: () => {
      playgroundStatus.className = "playground-status busy";
      playgroundStatus.textContent = "Typ je antwoord in het venster bovenaan…";
      const value = window.prompt("Het programma vraagt om invoer.\n\nTyp je antwoord en druk op Enter:");
      playgroundStatus.className = "playground-status busy";
      playgroundStatus.textContent = "Bezig.";
      return value === null ? "" : value;
    }
  });
  if (!inputOverrideInstalled) {
    await pyodide.runPythonAsync(INPUT_OVERRIDE_PY);
    inputOverrideInstalled = true;
  }
  await pyodide.runPythonAsync(code);
}

const CODE_CHECK_ICONS = { error: "⛔", warning: "⚠️", tip: "💡" };

function renderCodeCheck(container, code) {
  if (!container) return;
  const result = checkPythonCode(code);
  if (!result.findings.length) {
    container.hidden = false;
    container.className = "code-check is-ok";
    container.innerHTML = `<div class="code-check-head"><span class="code-check-icon" aria-hidden="true">✅</span><strong>${t(
      "Code-controle: geen duidelijke fout gevonden."
    )}</strong></div>`;
    return;
  }

  const { error, warning, tip } = result.counts;
  const parts = [];
  if (error) parts.push(`${error} ${t(error === 1 ? "fout" : "fouten")}`);
  if (warning) parts.push(`${warning} ${t(warning === 1 ? "waarschuwing" : "waarschuwingen")}`);
  if (tip) parts.push(`${tip} ${t(tip === 1 ? "tip" : "tips")}`);

  const items = result.findings
    .slice(0, 8)
    .map(
      (finding) => `<li class="code-check-item is-${finding.level}">
        <span class="code-check-icon" aria-hidden="true">${CODE_CHECK_ICONS[finding.level] || "•"}</span>
        <div>
          <strong>${e(t(finding.title))}</strong>
          <p>${e(t(finding.detail))}${
            finding.extra ? ` <code>${e(finding.extra)}</code>` : ""
          }${finding.line ? ` <span class="code-check-line">${t("regel")} ${finding.line}</span>` : ""}</p>
        </div>
      </li>`
    )
    .join("");

  container.hidden = false;
  container.className = `code-check ${error ? "has-errors" : "has-warnings"}`;
  container.innerHTML = `<div class="code-check-head">
      <span class="code-check-icon" aria-hidden="true">${error ? "⛔" : "🔎"}</span>
      <strong>${t("Code-controle")}</strong>
      <span class="code-check-counts">${parts.join(" · ")}</span>
    </div>
    <ul class="code-check-list">${items}</ul>`;
}

async function runPlayground() {
  if (!playgroundCode.value.trim()) {
    playgroundStatus.className = "playground-status error";
    playgroundStatus.textContent = "Typ eerst wat code.";
    return;
  }

  playgroundRun.disabled = true;
  playgroundOutput.textContent = "";
  playgroundOutput.classList.remove("error");
  playgroundOutput.setAttribute("aria-busy", "true");
  clearPythonError("playground");
  renderCodeCheck(document.querySelector("#playground-check"), playgroundCode.value);
  playgroundStatus.className = "playground-status busy";
  playgroundStatus.textContent = pyodideLoaded ? "Bezig…" : "Python laden (eenmalig, ±10 MB)…";

  const runContext = pendingRunContext;
  let output = "";
  const append = (text) => {
    output += text + "\n";
    playgroundOutput.textContent = output;
  };

  try {
    await executePython(playgroundCode.value, append);
    if (!output.trim()) output = "(geen uitvoer)";
    playgroundOutput.textContent = output;
    playgroundStatus.className = "playground-status";
    playgroundStatus.textContent = "Klaar.";
    if (runContext) {
      const result = store.markStepSuccess(runContext.ideaId, runContext.stepIndex);
      if (result?.mastered) toast(t("Lastige stap overwonnen! Hij verdwijnt uit je lijst."));
      else if (result) toast(t("Goed gedaan! Deze stap komt later nog eens terug."));
    }
  } catch (error) {
    const prefix = output.trim() ? `${output}\n` : "";
    showPythonError(error, playgroundCode.value, playgroundOutput, "playground");
    playgroundOutput.textContent = prefix + playgroundOutput.textContent;
    playgroundStatus.className = "playground-status error";
    playgroundStatus.textContent = "Er ging iets mis. Lees de uitleg onder de uitvoer.";
    if (runContext) {
      store.markStepDifficult(runContext.ideaId, runContext.stepIndex);
      toast(t("Deze stap staat nu bij je lastige stappen."));
    }
  } finally {
    pendingRunContext = null;
    playgroundOutput.setAttribute("aria-busy", "false");
    playgroundRun.disabled = false;
    if (document.querySelector("[data-practice]") && practiceSession && !practiceSession.finished) {
      if (runContext) {
        const item = practiceSession.items.find(
          (candidate) => candidate.idea.id === runContext.ideaId && candidate.index === runContext.stepIndex
        );
        if (item) {
          notePracticeResult(item, playgroundOutput.classList.contains("error") ? "hard" : "good");
        }
      }
      renderPracticeScreen();
    }
  }
}

/* ------------------------------ programmeer-editor ------------------------------ */

const EDITOR_EXAMPLES = [
  { key: "hallo", label: "Hallo wereld" },
  { key: "rekenen", label: "Rekenen en variabelen" },
  { key: "loop", label: "Herhalen met een loop" },
  { key: "lijst", label: "Lijsten en sorteren" },
  { key: "functie", label: "Een functie maken" },
  { key: "raad", label: "Raad het getal (zonder input)" }
];

function editorExampleOptions(selected = "hallo") {
  return EDITOR_EXAMPLES.map(
    (item) =>
      `<option value="${e(item.key)}"${item.key === selected ? " selected" : ""}>${e(item.label)}</option>`
  ).join("");
}

/* ------------------------------ editor-decoratie ------------------------------ */

const PYTHON_KEYWORDS = new Set([
  "and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del",
  "elif", "else", "except", "False", "finally", "for", "from", "global", "if", "import",
  "in", "is", "lambda", "None", "nonlocal", "not", "or", "pass", "raise", "return",
  "True", "try", "while", "with", "yield"
]);

const PYTHON_BUILTINS = new Set([
  "abs", "all", "any", "bool", "dict", "enumerate", "filter", "float", "format", "input",
  "int", "isinstance", "len", "list", "map", "max", "min", "open", "print", "range",
  "reversed", "round", "set", "sorted", "str", "sum", "tuple", "type", "zip"
]);

/* Kleurt de code zonder de textarea zelf aan te passen. De textarea blijft de
   echte invoer; de laag eronder toont alleen kleuren. Zo blijft typen, undo en
   selecteren precies werken zoals in een gewone textarea. */
function highlightPython(code) {
  const text = String(code ?? "");
  const length = text.length;
  let html = "";
  let index = 0;

  while (index < length) {
    const char = text[index];

    if (char === "#") {
      let end = text.indexOf("\n", index);
      if (end === -1) end = length;
      html += `<span class="tok-comment">${e(text.slice(index, end))}</span>`;
      index = end;
      continue;
    }

    if (char === '"' || char === "'") {
      const triple = text.slice(index, index + 3);
      if (triple === '"""' || triple === "'''") {
        const found = text.indexOf(triple, index + 3);
        const end = found === -1 ? length : found + 3;
        html += `<span class="tok-string">${e(text.slice(index, end))}</span>`;
        index = end;
        continue;
      }
      let cursor = index + 1;
      while (cursor < length) {
        const current = text[cursor];
        if (current === "\\") {
          cursor += 2;
          continue;
        }
        if (current === "\n") break;
        if (current === char) {
          cursor += 1;
          break;
        }
        cursor += 1;
      }
      html += `<span class="tok-string">${e(text.slice(index, cursor))}</span>`;
      index = cursor;
      continue;
    }

    if (/[A-Za-z_]/.test(char)) {
      let end = index + 1;
      while (end < length && /[A-Za-z0-9_]/.test(text[end])) end += 1;
      const word = text.slice(index, end);
      if (PYTHON_KEYWORDS.has(word)) html += `<span class="tok-keyword">${e(word)}</span>`;
      else if (PYTHON_BUILTINS.has(word)) html += `<span class="tok-builtin">${e(word)}</span>`;
      else html += e(word);
      index = end;
      continue;
    }

    if (/[0-9]/.test(char)) {
      let end = index + 1;
      while (end < length && /[0-9._]/.test(text[end])) end += 1;
      html += `<span class="tok-number">${e(text.slice(index, end))}</span>`;
      index = end;
      continue;
    }

    if ("=+-*/%<>!&|^~".includes(char)) {
      html += `<span class="tok-op">${e(char)}</span>`;
      index += 1;
      continue;
    }

    html += e(char);
    index += 1;
  }

  return html;
}

function updateEditorCursor() {
  const textarea = document.querySelector("#editor-code");
  const cursor = document.querySelector("#editor-cursor");
  if (!textarea || !cursor) return;
  const before = textarea.value.slice(0, textarea.selectionStart);
  const rows = before.split("\n");
  cursor.textContent = `Regel ${rows.length}, kolom ${rows[rows.length - 1].length + 1}`;
}

function syncEditorScroll() {
  const textarea = document.querySelector("#editor-code");
  const pre = document.querySelector("#editor-highlight");
  const gutter = document.querySelector("#editor-gutter");
  if (!textarea) return;
  if (pre) {
    pre.scrollTop = textarea.scrollTop;
    pre.scrollLeft = textarea.scrollLeft;
  }
  if (gutter) gutter.scrollTop = textarea.scrollTop;
}

function updateEditorDecorations() {
  const textarea = document.querySelector("#editor-code");
  if (!textarea) return;
  const highlightCode = document.querySelector("#editor-highlight code");
  const gutter = document.querySelector("#editor-gutter");
  const stack = document.querySelector("#editor-code-stack");
  const code = textarea.value;

  try {
    if (highlightCode) highlightCode.innerHTML = `${highlightPython(code)}\n`;
    if (gutter) {
      const count = Math.max(code.split("\n").length, 1);
      let numbers = "";
      for (let line = 1; line <= count; line += 1) numbers += `<span>${line}</span>`;
      gutter.innerHTML = numbers;
    }
    if (stack) stack.classList.add("is-highlighted");
  } catch (error) {
    // Lukt het kleuren niet? Dan blijft de gewone, leesbare code staan.
    console.warn("Code-kleuren konden niet worden getekend.", error);
    stack?.classList.remove("is-highlighted");
  }

  updateEditorCursor();
  syncEditorScroll();
}

function insertEditorText(text) {
  const textarea = document.querySelector("#editor-code");
  if (!textarea) return;
  let insert = String(text ?? "");
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  // Enter op een nieuwe regel: neem de inspringing over en zet na een
  // dubbele punt automatisch vier spaties klaar. Dat is precies wat Python
  // nodig heeft en scheelt beginners veel frustratie.
  if (insert === "\n" && start === end) {
    const value = textarea.value;
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const line = value.slice(lineStart, start);
    const indent = (line.match(/^[ \t]*/) || [""])[0];
    const extra = /:\s*(#.*)?$/.test(line) ? "    " : "";
    insert = `\n${indent}${extra}`;
  }

  textarea.setRangeText(insert, start, end, "end");
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
  textarea.focus();
  updateEditorCursor();
}

function jumpTextareaToLine(textarea, line) {
  if (!textarea || !line) return false;
  const rows = textarea.value.split("\n");
  const target = Math.min(Math.max(1, Number(line) || 1), rows.length);
  let offset = 0;
  for (let index = 0; index < target - 1; index += 1) offset += rows[index].length + 1;
  textarea.focus();
  textarea.setSelectionRange(offset, offset + rows[target - 1].length);
  const lineHeight = parseFloat(getComputedStyle(textarea).lineHeight) || 20;
  textarea.scrollTop = Math.max(0, (target - 1) * lineHeight - textarea.clientHeight / 3);
  if (textarea.id === "editor-code") {
    syncEditorScroll();
    updateEditorCursor();
    const cursor = document.querySelector("#editor-cursor");
    if (cursor) cursor.textContent = `Regel ${target}, kolom 1`;
  }
  return true;
}

function initEditorDecorations() {
  const textarea = document.querySelector("#editor-code");
  if (!textarea) return;
  textarea.addEventListener("input", updateEditorDecorations);
  textarea.addEventListener("scroll", syncEditorScroll);
  textarea.addEventListener("click", updateEditorCursor);
  textarea.addEventListener("keyup", updateEditorCursor);
  textarea.addEventListener("select", updateEditorCursor);
  textarea.addEventListener("focus", updateEditorCursor);
  // Op een telefoon mag het toetsenbord niet dichtgaan als je een tekenknop indrukt.
  document.querySelectorAll(".editor-keys button").forEach((button) => {
    button.addEventListener("pointerdown", (event) => event.preventDefault());
  });
  updateEditorDecorations();
}

function renderEditor(params) {
  const projectId = params.get("project");
  const project = projectId ? findIdea(projectId) : null;
  if (project && !pro.isIdeaUnlocked(project)) {
    renderLockedDetail(project);
    return;
  }
  /* De Scratch-track programmeert met blokken, net als in Scratch zelf. */
  if (mountBlockEditor(app, { project, t, toast })) return;
  const exampleKey = params.get("voorbeeld");
  const hasExample = Boolean(exampleKey && PLAYGROUND_EXAMPLES[exampleKey]);
  const editorProjectId = project ? project.id : "";

  let code;
  if (project) {
    const draft = store.getEditorDraft();
    if (draft.projectId === project.id && draft.code) {
      code = draft.code;
    } else {
      code = combinedIdeaCode(project);
      store.saveEditorDraft(code, project.id);
    }
  } else if (hasExample) {
    code = PLAYGROUND_EXAMPLES[exampleKey];
    store.saveEditorDraft(code, "");
  } else {
    const draft = store.getEditorDraft();
    code = draft.code || PLAYGROUND_EXAMPLES.hallo;
  }

  document.title = project
    ? `${project.title} ${t("programmeren")} — EasyCodey`
    : t("Programmeren — EasyCodey");

  app.innerHTML = `<div class="editor-page">
    <header class="editor-hero">
      <div>
        <p class="eyebrow">Jouw Python-ruimte</p>
        <h1>Programmeer op EasyCodey</h1>
        <p>Schrijf Python, voer het meteen uit en bewaar je code in deze browser. Geen account nodig.</p>
      </div>
      <div class="editor-hero-actions">
        <button class="btn brand" type="button" data-action="editor-run">▶ Uitvoeren</button>
        <button class="btn ghost" type="button" data-action="editor-explain">🧠 Leg uit</button>
        <button class="btn ghost" type="button" data-action="editor-download">⤓ Download .py</button>
        <button class="btn ghost" type="button" data-action="editor-copy">Kopieer</button>
      </div>
    </header>

    ${
      project
        ? `<div class="editor-project">
            <span class="editor-project-emoji" aria-hidden="true">${e(project.emoji)}</span>
            <div>
              <strong>${e(project.title)}</strong>
              <span>Alle stappen staan als commentaar in de editor. Pas de code gerust aan.</span>
            </div>
            <button class="link-btn" type="button" data-action="editor-reload-project" data-idea-id="${e(
              project.id
            )}">Projectcode opnieuw laden</button>
            <a class="btn ghost tiny" href="#/idee/${encodeURIComponent(project.id)}">Terug naar project</a>
          </div>`
        : ""
    }

    <div class="editor-layout">
      <section class="editor-pane">
        <div class="editor-toolbar">
          <label class="field editor-example-field">
            <span>Voorbeeld</span>
            <select id="editor-example" class="field-select">${editorExampleOptions(
              hasExample ? exampleKey : "hallo"
            )}</select>
          </label>
          <button class="btn ghost tiny" type="button" data-action="editor-load-example">Voorbeeld laden</button>
          <span class="editor-save-status" id="editor-save-status" role="status" aria-live="polite">Opgeslagen</span>
        </div>
        <label class="editor-code-label" for="editor-code">Python-code</label>
        <div class="editor-code-wrap">
          <div class="editor-gutter" id="editor-gutter" aria-hidden="true"></div>
          <div class="editor-code-stack" id="editor-code-stack">
            <pre class="editor-highlight" id="editor-highlight" aria-hidden="true"><code></code></pre>
            <textarea id="editor-code" class="editor-code" spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" aria-label="Python-code" aria-describedby="editor-cursor"></textarea>
          </div>
        </div>
        <div class="editor-keys" role="toolbar" aria-label="Sneltoetsen voor code">
          <button type="button" data-action="editor-insert" data-insert=":">:</button>
          <button type="button" data-action="editor-insert" data-insert="(">(</button>
          <button type="button" data-action="editor-insert" data-insert=")">)</button>
          <button type="button" data-action="editor-insert" data-insert="[">[</button>
          <button type="button" data-action="editor-insert" data-insert="]">]</button>
          <button type="button" data-action="editor-insert" data-insert="&quot;">&quot;</button>
          <button type="button" data-action="editor-insert" data-insert="'">'</button>
          <button type="button" data-action="editor-insert" data-insert="=">=</button>
          <button type="button" data-action="editor-insert" data-insert="#">#</button>
          <button type="button" class="editor-keys-wide" data-action="editor-insert" data-insert="    ">4 spaties</button>
          <button type="button" data-action="editor-insert" data-insert="&#10;">Enter</button>
        </div>
        <div class="editor-hint-row">
          <span class="editor-cursor" id="editor-cursor" role="status" aria-live="polite">Regel 1, kolom 1</span>
          <span><kbd>Enter</kbd> springt in · <kbd>Ctrl</kbd> + <kbd>Enter</kbd> voert uit</span>
          <button class="link-btn" type="button" data-action="editor-reset">Leegmaken</button>
        </div>
      </section>

      <section class="editor-pane editor-output-pane">
        <div class="editor-output-head">
          <h2>Uitvoer</h2>
          <div class="editor-output-tools">
            <span class="playground-status" id="editor-status" role="status" aria-live="polite"></span>
            <button class="btn ghost tiny" type="button" data-action="prepare-python" data-source="editor">📥 Offline klaarzetten</button>
            <button class="btn ghost tiny" type="button" data-action="editor-clear-output">Wissen</button>
          </div>
        </div>
        <pre class="editor-output" id="editor-output" aria-live="polite">Uitvoer verschijnt hier.</pre>
        <div class="code-check" id="editor-check" hidden></div>
        <div class="python-error-actions">
          <button class="btn ghost tiny" type="button" id="editor-ai-help" data-action="ask-error" data-source="editor" hidden>✦ Vraag EasyCoach om hulp</button>
          <button class="btn ghost tiny" type="button" id="editor-jump-error" data-action="jump-error-line" data-source="editor" hidden>Bekijk regel</button>
          <span class="python-offline-badge" data-python-ready hidden>✅ Python werkt nu ook offline</span>
        </div>
        <div class="editor-explain" id="editor-explain" hidden></div>
        <div class="editor-note">
          <p>Python draait via <strong>Pyodide</strong> in je browser. De eerste keer wordt ongeveer 10 MB geladen.</p>
          <p><code>input()</code> opent een pop-up met de vraag van je programma. Typ je antwoord in dat venster en druk op Enter. Een oneindige loop stopt pas als je het tabblad sluit.</p>
        </div>
      </section>
    </div>
  </div>`;

  const textarea = document.querySelector("#editor-code");
  const output = document.querySelector("#editor-output");
  const saveStatus = document.querySelector("#editor-save-status");
  if (!textarea) return;

  textarea.value = code;
  output.textContent = "Uitvoer verschijnt hier.";

  textarea.addEventListener("input", () => {
    store.saveEditorDraft(textarea.value, editorProjectId);
    saveStatus.textContent = "Opgeslagen";
    saveStatus.className = "editor-save-status";
    const check = document.querySelector("#editor-check");
    if (check) check.hidden = true;
  });

  textarea.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      if (event.shiftKey) {
        const lineStart = textarea.value.lastIndexOf("\n", start - 1) + 1;
        const before = textarea.value.slice(lineStart, start);
        const remove = before.match(/ {1,4}$/);
        if (remove) {
          textarea.setRangeText("", start - remove[0].length, start, "end");
          textarea.dispatchEvent(new Event("input", { bubbles: true }));
        }
        return;
      }
      textarea.setRangeText("    ", start, end, "end");
      textarea.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    if (event.key === "Enter" && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      insertEditorText("\n");
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      runEditorCode();
    }
  });

  if (project) toast(`Code van “${project.title}” staat in de editor.`);
  initEditorDecorations();
  updatePythonBadges();
}

/* Uitleg van de code. Eerst lokaal en altijd beschikbaar; daarna vraagt de
   app de online coach om een rustiger uitleg in de gekozen taal. */
async function explainEditorCode() {
  const textarea = document.querySelector("#editor-code");
  const panel = document.querySelector("#editor-explain");
  if (!textarea || !panel) return;

  const selected = textarea.value.slice(textarea.selectionStart, textarea.selectionEnd);
  const usesSelection = Boolean(selected.trim());
  const code = (usesSelection ? selected : textarea.value).trim();
  if (!code) {
    toast(t("Schrijf eerst een stukje code."));
    textarea.focus();
    return;
  }

  const local = explainLocally(code);
  const rows = local.lines
    .filter((row) => row.code.trim())
    .map(
      (row) => `<li>
        <span class="explain-line-nr" aria-hidden="true">${row.number}</span>
        <div>
          <code>${e(row.code)}</code>
          <p>${e(t(row.text))}</p>
        </div>
      </li>`
    )
    .join("");

  panel.hidden = false;
  panel.innerHTML = `<div class="explain-head">
      <h2>${t("Uitleg van je code")}</h2>
      <button class="btn ghost tiny" type="button" data-action="close-explain">${t("Sluiten")}</button>
    </div>
    <p class="static-note">${usesSelection ? t("Je uitleg gaat over de geselecteerde regels.") : t("Je uitleg gaat over je hele code.")}</p>
    <div class="explain-local">
      <h3>${t("Regel voor regel")}</h3>
      <ol class="explain-list">${rows}</ol>
      ${local.truncated ? `<p class="static-note">${t("De uitleg stopt na 80 regels.")}</p>` : ""}
    </div>
    <div class="explain-ai" id="explain-ai" hidden>
      <h3>${t("EasyCoach legt het nog eens uit")}</h3>
      <div id="explain-ai-body"></div>
    </div>`;
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });

  const settings = store.getSettings();
  if (!isAIConfigured(settings, serverConfig)) return;
  const quota = pro.aiQuota();
  if (!quota.unlimited && quota.remaining <= 0) {
    toast(t("Je AI-vragen voor vandaag zijn op. De uitleg hierboven blijft beschikbaar."));
    return;
  }

  const ai = panel.querySelector("#explain-ai");
  const body = panel.querySelector("#explain-ai-body");
  if (!ai || !body) return;
  ai.hidden = false;
  body.innerHTML = `<p class="static-note">${t("EasyCoach denkt na…")}</p>`;
  pro.recordAIQuestion();

  let full = "";
  try {
    await streamChat({
      messages: [{ role: "user", content: buildExplainPrompt(code, getLocale()) }],
      context: { projectId: "" },
      settings,
      serverConfig,
      mode: "chat",
      onDelta: (delta) => {
        full += delta;
        body.innerHTML = renderMarkdown(cleanCoachReply(full));
      }
    });
    full = cleanCoachReply(full);
    if (!full.trim()) throw new Error("Leeg antwoord");
    body.innerHTML = renderMarkdown(full);
  } catch (error) {
    ai.hidden = true;
    toast(t("De online uitleg lukte niet. De uitleg hierboven werkt altijd."));
  }
}

async function runEditorCode() {
  const textarea = document.querySelector("#editor-code");
  const output = document.querySelector("#editor-output");
  const status = document.querySelector("#editor-status");
  const runButton = document.querySelector('[data-action="editor-run"]');
  if (!textarea || !output || !status) return;

  if (!textarea.value.trim()) {
    status.className = "playground-status error";
    status.textContent = "Typ eerst wat code.";
    return;
  }

  const projectId = new URLSearchParams(location.hash.split("?")[1] || "").get("project") || "";
  store.saveEditorDraft(textarea.value, projectId);
  if (runButton) runButton.disabled = true;
  output.textContent = "";
  output.classList.remove("error");
  output.setAttribute("aria-busy", "true");
  clearPythonError("editor");
  renderCodeCheck(document.querySelector("#editor-check"), textarea.value);
  status.className = "playground-status busy";
  status.textContent = pyodideLoaded ? "Bezig…" : "Python laden (eenmalig, ±10 MB)…";

  let result = "";
  const append = (text) => {
    result += text + "\n";
    output.textContent = result;
  };

  try {
    await executePython(textarea.value, append);
    if (!result.trim()) result = "(geen uitvoer)";
    output.textContent = result;
    status.className = "playground-status";
    status.textContent = "Klaar.";
  } catch (error) {
    const prefix = result.trim() ? `${result}\n` : "";
    showPythonError(error, textarea.value, output, "editor");
    output.textContent = prefix + output.textContent;
    status.className = "playground-status error";
    status.textContent = "Er ging iets mis. Lees de uitleg onder de uitvoer.";
  } finally {
    output.setAttribute("aria-busy", "false");
    if (runButton) runButton.disabled = false;
  }
}

function loadEditorExample() {
  const select = document.querySelector("#editor-example");
  const textarea = document.querySelector("#editor-code");
  if (!select || !textarea) return;
  textarea.value = PLAYGROUND_EXAMPLES[select.value] || PLAYGROUND_EXAMPLES.hallo;
  store.saveEditorDraft(textarea.value, "");

  const banner = document.querySelector(".editor-project");
  if (banner) {
    banner.remove();
    history.replaceState(null, "", "#/programmeren");
    document.title = t("Programmeren — EasyCodey");
  }

  textarea.dispatchEvent(new Event("input", { bubbles: true }));
  textarea.focus();
}

function clearEditorOutput() {
  const output = document.querySelector("#editor-output");
  const status = document.querySelector("#editor-status");
  if (output) {
    output.textContent = "Uitvoer verschijnt hier.";
    output.classList.remove("error");
  }
  clearPythonError("editor");
  const check = document.querySelector("#editor-check");
  if (check) check.hidden = true;
  if (status) {
    status.textContent = "";
    status.className = "playground-status";
  }
}

function resetEditor() {
  const textarea = document.querySelector("#editor-code");
  if (!textarea) return;
  if (textarea.value.trim() && !window.confirm("Weet je zeker dat je je code wilt wissen?")) return;
  textarea.value = "";
  store.clearEditorDraft();
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
  textarea.focus();
}

function downloadEditorCode() {
  const textarea = document.querySelector("#editor-code");
  if (!textarea) return;
  if (!textarea.value.trim()) {
    toast("Er is nog geen code om te downloaden.");
    return;
  }

  const projectId = new URLSearchParams(location.hash.split("?")[1] || "").get("project");
  const idea = projectId ? findIdea(projectId) : null;
  downloadText(idea ? `${slugify(idea.title)}.py` : "easycodey-programma.py", textarea.value, "text/x-python");
  toast("Je code is gedownload.");
}

async function copyEditorCode(button) {
  const textarea = document.querySelector("#editor-code");
  if (!textarea?.value.trim()) return;
  const copied = await writeClipboard(textarea.value);
  if (!copied) {
    toast("Kopiëren lukte niet.");
    return;
  }
  if (button) {
    const old = button.textContent;
    button.textContent = "Gekopieerd!";
    window.setTimeout(() => {
      button.textContent = old;
    }, 1500);
  }
  toast("Code gekopieerd.");
}

function programIdea(ideaId) {
  const idea = findIdea(ideaId);
  if (!idea) return;
  if (!pro.isIdeaUnlocked(idea)) {
    navigate(`#/pro?project=${encodeURIComponent(idea.id)}`);
    return;
  }
  analytics.trackEvent("programmeer-zelf");
  /* De blokeditor laadt de beginblokken van dit project zelf. */
  navigate(`#/programmeren?project=${encodeURIComponent(idea.id)}`);
}

async function playIdea(ideaId) {
  const idea = findIdea(ideaId);
  if (!idea) return;
  if (!pro.isIdeaUnlocked(idea)) {
    navigate(`#/pro?project=${encodeURIComponent(idea.id)}`);
    return;
  }
  analytics.trackEvent("project-uitgevoerd");
  openPlayground(combinedIdeaCode(idea));
  await runPlayground();
}

function reloadEditorProject(ideaId) {
  const idea = findIdea(ideaId);
  const textarea = document.querySelector("#editor-code");
  if (!idea || !textarea) return;
  if (
    textarea.value.trim() &&
    !window.confirm("Projectcode opnieuw laden? Je aanpassingen in de editor worden vervangen.")
  ) {
    return;
  }
  textarea.value = combinedIdeaCode(idea);
  store.saveEditorDraft(textarea.value, idea.id);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
  toast("Projectcode opnieuw geladen.");
}

function downloadIdeaCode(ideaId) {
  const idea = findIdea(ideaId);
  if (!idea) return;
  downloadText(`${slugify(idea.title)}.py`, combinedIdeaCode(idea), "text/x-python");
  toast("Projectcode gedownload.");
}

async function copyIdeaCode(button, ideaId) {
  const idea = findIdea(ideaId);
  if (!idea) return;
  const copied = await writeClipboard(combinedIdeaCode(idea));
  if (!copied) {
    toast("Kopiëren lukte niet.");
    return;
  }
  if (button) {
    const old = button.textContent;
    button.textContent = "Gekopieerd!";
    window.setTimeout(() => {
      button.textContent = old;
    }, 1500);
  }
  toast("Alle projectcode gekopieerd.");
}

function pickNextFor(category, limit = 3) {
  const pool = IDEAS.filter((idea) => idea.category === category);
  const chosen = pool.slice(0, limit).map((idea) => idea.id);
  if (chosen.length < limit) {
    for (const idea of IDEAS) {
      if (chosen.length >= limit) break;
      if (!chosen.includes(idea.id)) chosen.push(idea.id);
    }
  }
  return chosen;
}

function finalizeGeneratedIdea(raw, meta) {
  const title = String(raw.title || meta.topic || "Mijn project").trim();
  const category = CATEGORIES.includes(raw.category) ? raw.category : guessCategory(meta.topic);
  const level = LEVELS.includes(raw.level) ? raw.level : meta.level || "Beginner";
  const steps = (raw.steps || []).map((step, index) => ({
    title: String(step.title || `Stap ${index + 1}`),
    text: String(step.text || ""),
    code: String(step.code || "")
  }));

  return {
    id: uniqueIdeaId(title),
    title,
    emoji: raw.emoji || "🧪",
    category,
    level,
    time: raw.time || meta.time || "45 min",
    summary: raw.summary || `Een eigen project rond ${title}.`,
    description: raw.description || raw.summary || `Een eigen project rond ${title}.`,
    learn: raw.learn?.length ? raw.learn : ["functies", "lijsten", "while"],
    steps,
    tips: raw.tips?.length ? raw.tips : ["Test je code na elke stap.", "Bewaar een werkende versie voordat je verder bouwt."],
    next: pickNextFor(category),
    custom: true,
    createdAt: Date.now()
  };
}

async function handleGenerate(event) {
  event.preventDefault();
  const submit = document.querySelector("#gen-submit");
  const status = document.querySelector("#gen-status");
  const meta = {
    topic: document.querySelector("#gen-topic").value.trim(),
    level: document.querySelector("#gen-level").value,
    time: document.querySelector("#gen-time").value,
    category: document.querySelector("#gen-category").value
  };

  submit.disabled = true;
  status.textContent = "EasyCoach denkt na…";

  let result;
  try {
    if (isAIConfigured(store.getSettings(), serverConfig)) {
      let raw = "";
      await streamChat({
        messages: [{ role: "user", content: buildProjectRequest(meta) }],
        settings: store.getSettings(),
        serverConfig,
        mode: "generate",
        onDelta: (delta) => {
          raw += delta;
          status.textContent = "EasyCoach schrijft het stappenplan…";
        }
      });
      result = { idea: parseGeneratedIdea(raw), offline: false };
    } else {
      await new Promise((resolve) => window.setTimeout(resolve, 450));
      result = { idea: offlineGenerateIdea(meta), offline: true };
    }
  } catch {
    result = { idea: offlineGenerateIdea(meta), offline: true };
  }

  const idea = finalizeGeneratedIdea(result.idea, meta);
  store.addCustomIdea(idea);
  submit.disabled = false;
  closeGenerator();
  toast(result.offline ? "Project gemaakt met de offline coach." : "Project gemaakt met AI.");
  navigate(`#/idee/${encodeURIComponent(idea.id)}`);
}

/* ------------------------------ import/export ------------------------------ */

function downloadCustomIdeas() {
  const data = store.exportCustomIdeas();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "easycodey-eigen-ideeen.json";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast("Je eigen projecten zijn geëxporteerd.");
}

async function importCustomIdeas(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const ideas = Array.isArray(parsed) ? parsed : parsed.ideas;
    if (!Array.isArray(ideas)) throw new Error("Geen lijst met ideeën.");
    const added = store.importCustomIdeas(ideas);
    renderMyIdeas();
    toast(added ? `${added} project(en) geïmporteerd.` : "Geen geldige projecten gevonden.");
  } catch {
    toast("Dit bestand kon niet worden geïmporteerd.");
  }
}

/* ------------------------------ kopiëren ------------------------------ */

async function copyCode(button) {
  const block = button.closest(".code-block, .chat-code");
  const code = block?.querySelector("code")?.textContent || "";
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code);
  } catch {
    const area = document.createElement("textarea");
    area.value = code;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  const old = button.textContent;
  button.textContent = "Gekopieerd!";
  window.setTimeout(() => {
    button.textContent = old;
  }, 1500);
}

/* ------------------------------ events ------------------------------ */

document.addEventListener("click", async (event) => {
  const actionEl = event.target.closest("[data-action]");
  if (actionEl) {
    const action = actionEl.dataset.action;

    if (action === "theme") toggleTheme();
    if (action === "theme-mode") {
      const theme = actionEl.dataset.theme === "dark" ? "dark" : "light";
      applyTheme(theme);
      store.setTheme(theme);
      syncThemeChoice();
      toast(theme === "dark" ? t("Donker thema aan.") : t("Licht thema aan."));
      return;
    }
    if (action === "scroll-projects") {
      document.querySelector("#projecten")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (action === "dismiss-start") {
      try {
        localStorage.setItem(START_TIP_KEY, "1");
      } catch {}
      document.querySelector(".start-card")?.remove();
    }
    if (action === "open-ai") openAI();
    if (action === "close-ai") closeAI();
    if (action === "settings") {
      const currentHash = location.hash || "#/";
      if (!currentHash.startsWith("#/instellingen")) settingsReturnHash = currentHash;
      location.hash = "#/instellingen";
      return;
    }
    if (action === "close-settings") {
      closeSettingsAndReturn();
      return;
    }
    if (action === "save-settings") saveSettings();
    if (action === "wipe-data") wipeAllData();
    if (action === "clear-chat") clearChat();
    if (action === "toggle-voice-replies") toggleVoiceReplies();
    if (action === "toggle-voice-input") startVoiceInput();
    if (action === "speak-message") {
      const text = speakTargets.get(actionEl) || "";
      if (!speakAIReply(text, { force: true })) {
        toast(t("Spraak uitvoer wordt niet ondersteund door deze browser."));
      }
    }
    if (action === "quick-prompt") {
      openAI();
      sendAIMessage(actionEl.dataset.prompt || actionEl.textContent);
    }
    if (action === "follow-up") {
      const prompt = actionEl.dataset.prompt || actionEl.textContent;
      if (/^ik bedoelde iets anders/i.test(prompt)) {
        aiInput.value = "Ik bedoelde iets anders. Ik bedoelde eigenlijk: ";
        aiInput.focus();
        aiInput.setSelectionRange(aiInput.value.length, aiInput.value.length);
        toast("Typ kort wat je wél bedoelde. Dan helpt EasyCoach je verder.");
        return;
      }
      sendAIMessage(prompt);
    }
    if (action === "retry-ai") {
      retryAIMessage(actionEl.dataset.prompt || "");
    }
    if (action === "ask-error") {
      if (!lastPythonError || !lastPythonError.message) {
        toast("Voer eerst je code uit. Daarna kan ik de fout uitleggen.");
        return;
      }
      const info = explainPythonError(
        { message: lastPythonError.message },
        lastPythonError.code
      );
      const code = lastPythonError.code.slice(0, 2200);
      const message = lastPythonError.message.slice(0, 1600);
      const type = (message.match(/([A-Za-z]+Error)/) || [])[1] || "";
      openAI({
        ...(currentContext || {}),
        code,
        error: {
          type,
          message,
          line: lastPythonError.line || 0,
          hint: info?.hint || ""
        }
      });
      sendAIMessage("Deze code geeft een fout. Leg uit wat er mis is, geef de kleinste fix en zeg hoe ik het test.");
    }
    if (action === "prepare-python") prepareOfflinePython(actionEl);
    if (action === "open-generator") openGenerator();
    if (action === "close-generator") closeGenerator();
    if (action === "open-donate") openDonate();
    if (action === "close-donate") closeDonate();
    if (action === "copy-iban") copyIban();
    if (action === "copy-donation") copyDonationDetails();
    if (action === "copy-pro-request" || action === "copy-pro-payment") {
      const text = actionEl.dataset.summary || "";
      const copied = action === "copy-pro-payment"
        ? t("Betaalgegevens gekopieerd.")
        : t("Aanvraag gekopieerd.");
      if (await writeClipboard(text)) toast(copied);
      else toast(t("Kopiëren lukte niet. Selecteer de gegevens en kopieer ze zelf."));
      return;
    }
    if (action === "donate-amount") {
      setDonateAmount(actionEl.dataset.amount);
      return;
    }
    if (action === "activate-pro") activateProFromForm();
    if (action === "pro-paid") requestProCode(actionEl.dataset.plan || selectedProPlan);
    if (action === "pro-pay-method") {
      const m = actionEl.dataset.method || "paypal";
      selectedPayMethod = ["bank","paypal","googlepay","applepay"].includes(m) ? m : "paypal";
      renderPro(new URLSearchParams(location.hash.split("?")[1] || ""));
      window.setTimeout(
        () => document.querySelector("#betalen")?.scrollIntoView({ behavior: "smooth", block: "start" }),
        40
      );
      return;
    }
    if (action === "pro-choose-plan") {
      const planId = actionEl.dataset.plan || "jaar";
      if (planId !== selectedProPlan) {
        selectedProPlan = planId;
        if (!paypalPlanButtonId(planId)) selectedPayMethod = "bank";
      }
      renderPro(new URLSearchParams(location.hash.split("?")[1] || ""));
      window.setTimeout(
        () => document.querySelector("#betalen")?.scrollIntoView({ behavior: "smooth", block: "start" }),
        40
      );
      return;
    }
    if (action === "quiz-submit") submitQuiz();
    if (action === "quiz-retry") {
      if (quizSession) {
        quizSession.answers = new Array(quizSession.questions.length).fill(null);
        quizSession.submitted = false;
        quizSession.result = null;
        renderQuiz(new URLSearchParams({ mijlpaal: String(quizSession.milestone) }));
      }
    }
    if (action === "bughunt-run") runBugHunt(actionEl.dataset.bugId || "");
    if (action === "bughunt-reset") {
      const bug = findBug(actionEl.dataset.bugId || "");
      if (bug) bugBlockEditor?.setBlocks(bug.broken);
      const output = document.querySelector("#bughunt-output");
      if (output) {
        output.textContent = t("De boodschappen verschijnen hier.");
        output.classList.remove("is-error");
      }
      const result = document.querySelector("#bughunt-result");
      if (result) result.hidden = true;
      const hint = document.querySelector("#bughunt-hint");
      if (hint) hint.hidden = true;
      const solution = document.querySelector("#bughunt-solution");
      if (solution) solution.hidden = true;
    }
    if (action === "bughunt-hint") {
      const hint = document.querySelector("#bughunt-hint");
      if (hint) hint.hidden = false;
    }
    if (action === "bughunt-solution") {
      const bug = findBug(actionEl.dataset.bugId || "");
      const solution = document.querySelector("#bughunt-solution");
      if (solution) solution.hidden = false;
      if (bug) bugBlockEditor?.setBlocks(bug.fix);
    }
    if (action === "friend-copy-code") {
      const code = actionEl.dataset.code || friends.getMyCode();
      if (await writeClipboard(code)) toast(t("Vriendcode gekopieerd."));
      else toast(t("Kopiëren lukte niet. Selecteer de code en kopieer hem zelf."));
      return;
    }
    if (action === "friend-share-invite" || action === "settings-invite") {
      if (!store.getActiveProfile()) {
        toast(t("Maak eerst een account. Daarna kun je vrienden uitnodigen."));
        return;
      }
      const code = actionEl.dataset.code || friends.getMyCode();
      const name = friends.getMyName();
      await shareMessage({
        title: "EasyCodey",
        text: tFull(
          "{name} nodigt je uit op EasyCodey. Klik op de link en jullie zijn vrienden. Een account is nodig, een code niet.",
          { name: name || t("Een vriend") }
        ),
        url: friendInviteUrl(code, name)
      });
      return;
    }
    if (action === "friend-copy-invite") {
      if (!store.getActiveProfile()) {
        toast(t("Maak eerst een account. Daarna kun je vrienden uitnodigen."));
        return;
      }
      const code = actionEl.dataset.code || friends.getMyCode();
      const url = friendInviteUrl(code, friends.getMyName());
      if (await writeClipboard(url)) toast(t("Uitnodigingslink gekopieerd."));
      else toast(t("Kopiëren lukte niet. Selecteer de link en kopieer hem zelf."));
      return;
    }
    if (action === "friend-accept") {
      acceptFriend(actionEl.dataset.code || "", actionEl.dataset.name || "");
      return;
    }
    if (action === "friend-remove") {
      const name = actionEl.dataset.name || t("Deze vriend");
      if (!window.confirm(tFull("Weet je zeker dat je {name} wilt verwijderen?", { name }))) return;
      friends.removeFriend(actionEl.dataset.code || "");
      renderFriends(new URLSearchParams());
      toast(t("Vriend verwijderd."));
      return;
    }
    if (action === "friend-duel") {
      const seed = friends.makeDuelSeed();
      const name = actionEl.dataset.name || "";
      location.hash = `#/duel/${seed}?vs=${encodeURIComponent(name)}`;
      return;
    }
    if (action === "duel-start") {
      const seed = friends.normalizeDuelSeed(actionEl.dataset.seed || "");
      if (seed) startDuel(seed);
      return;
    }
    if (action === "duel-answer") {
      answerDuel(Number(actionEl.dataset.index));
      return;
    }
    if (action === "duel-continue") {
      if (duelSession && duelSession.phase === "handoff") {
        duelSession.phase = "answer";
        renderDuelQuestion();
      }
      return;
    }
    if (action === "duel-share-challenge") {
      const seed = friends.normalizeDuelSeed(actionEl.dataset.seed || "");
      if (!seed) return;
      await shareMessage({
        title: "EasyCodey snelheidsduel",
        text: tFull("{name} daagt je uit: wie vindt de drie fouten het snelst?", {
          name: friends.getMyName() || t("Een vriend")
        }),
        url: duelShareUrl(seed, friends.getMyName())
      });
      return;
    }
    if (action === "duel-share-result") {
      const seed = friends.normalizeDuelSeed(actionEl.dataset.seed || "");
      const parsed = friends.parseResult(actionEl.dataset.code || "");
      if (!seed || !parsed) return;
      await shareMessage({
        title: "EasyCodey snelheidsduel",
        text: tFull("{name} haalde {score} punten in {time}. Speel jij sneller?", {
          name: friends.getMyName() || t("Een vriend"),
          score: parsed.score,
          time: friends.formatDuration(parsed.ms)
        }),
        url: duelShareUrl(seed, friends.getMyName(), parsed)
      });
      return;
    }
    if (action === "duel-copy-result") {
      if (await writeClipboard(actionEl.dataset.code || "")) toast(t("Uitslagcode gekopieerd."));
      else toast(t("Kopiëren lukte niet. Selecteer de code en kopieer hem zelf."));
      return;
    }
    if (action === "duel-restart") {
      const seed = friends.normalizeDuelSeed(actionEl.dataset.seed || "");
      if (seed) startDuel(seed);
      return;
    }
    if (action === "open-playground") openPlayground();
    if (action === "close-playground") closePlayground();
    if (action === "install-app") openInstall();
    if (action === "close-install") closeInstall();
    if (action === "install-now") installApp();
    if (action === "check-install") checkInstall();
    if (action === "confirm-install") confirmInstall();
    if (action === "profile-logout") {
      const finishLogout = () => {
        store.logoutProfile();
        try {
          sessionStorage.removeItem(OWNER_SESSION_KEY);
        } catch {
          // Negeer.
        }
        location.reload();
      };
      if (serverConfig.accountsEnabled && store.getActiveProfile()?.online) {
        fetch("/api/accounts/logout", {
          method: "POST",
          credentials: "same-origin"
        })
          .catch(() => {})
          .finally(finishLogout);
      } else {
        finishLogout();
      }
    }
    if (action === "profile-pick") {
      const name = actionEl.dataset.profileName || "";
      const input = document.querySelector("#profile-login-name");
      if (input) {
        input.value = name;
        input.focus();
      }
      document.querySelector("#profile-login-password")?.focus();
    }
    if (action === "toggle-password") {
      const target = document.getElementById(actionEl.dataset.target || "");
      if (target) {
        const show = target.type === "password";
        target.type = show ? "text" : "password";
        actionEl.textContent = show ? "Verberg" : "Toon";
        actionEl.setAttribute("aria-label", show ? "Verberg wachtwoord" : "Toon wachtwoord");
        target.focus();
      }
    }
    if (action === "profile-delete") {
      const active = store.getActiveProfile();
      if (!active) return;
      const password = window.prompt(`Typ je wachtwoord om het account "${active.name}" te verwijderen:`);
      if (password === null) return;
      const result = store.deleteProfile(active.id, password);
      if (!result.ok) {
        toast(result.error);
        return;
      }
      location.reload();
    }
    if (action === "profile-backup") downloadBackup();
    if (action === "owner-lock") {
      setOwnerUnlocked(false);
      renderOwner();
    }
    if (action === "owner-reset") {
      const id = actionEl.dataset.profileId || "";
      const profile = store.getOwnerProfiles().find((item) => item.id === id);
      if (!profile) return;
      if (!window.confirm(`Voortgang van "${profile.name}" wissen? Het account blijft bestaan.`)) return;
      store.resetProfileProgress(id);
      renderOwner();
      toast("Voortgang gewist.");
    }
    if (action === "owner-delete") {
      const id = actionEl.dataset.profileId || "";
      const profile = store.getOwnerProfiles().find((item) => item.id === id);
      if (!profile) return;
      if (!window.confirm(`Account "${profile.name}" definitief verwijderen van dit apparaat?`)) return;
      store.deleteProfileAsOwner(id);
      renderOwner();
      toast("Account verwijderd.");
    }
    if (action === "owner-export") ownerExportAll();
    if (action === "owner-codes-month") {
      const out = document.querySelector("#owner-codes-output");
      if (out) out.value = pro.generateProCodes(10, "maand").join("\n");
      toast("10 maandcodes gemaakt.");
      return;
    }
    if (action === "owner-codes-year") {
      const out = document.querySelector("#owner-codes-output");
      if (out) out.value = pro.generateProCodes(10, "jaar").join("\n");
      toast("10 jaarcodes gemaakt.");
      return;
    }
    if (action === "owner-codes-life") {
      const out = document.querySelector("#owner-codes-output");
      if (out) out.value = pro.generateProCodes(10, "levenslang").join("\n");
      toast("10 levenslangcodes gemaakt.");
      return;
    }
    if (action === "owner-codes-copy") {
      const out = document.querySelector("#owner-codes-output");
      const value = out?.value.trim() || "";
      if (!value) {
        toast("Maak eerst codes.");
        return;
      }
      try {
        await navigator.clipboard.writeText(value);
        toast("Codes gekopieerd.");
      } catch {
        out?.select();
        document.execCommand("copy");
        toast("Codes gekopieerd.");
      }
      return;
    }
    if (action === "owner-counter-refresh") {
      loadOwnerCounter();
      toast("Cijfers worden opgehaald…");
    }
    if (action === "owner-notice-clear") {
      store.setOwnerNotice("");
      renderOwner();
      showOwnerNotice();
      toast("Mededeling gewist.");
    }
    if (action === "owner-notice-dismiss") {
      const notice = store.getOwnerNotice();
      try {
        localStorage.setItem("easycodey.owner.notice.dismissed.v1", String(notice.updatedAt));
      } catch {
        // Negeer.
      }
      actionEl.closest("#owner-notice-banner")?.remove();
    }
    if (action === "profile-restore") {
      document.querySelector("#profile-restore-file")?.click();
    }
    if (action === "playground-example") loadPlaygroundExample();
    if (action === "run-playground") runPlayground();
    if (action === "clear-playground") clearPlayground();
    if (action === "play-code") {
      const block = actionEl.closest(".code-block");
      const code = block?.querySelector("pre code")?.textContent || "";
      const ideaId = String(block?.dataset.ideaId || "");
      const stepIndex = Number(block?.dataset.stepIndex);
      const context =
        ideaId && Number.isInteger(stepIndex) ? { ideaId, stepIndex } : null;
      openPlayground(code, context);
    }
    if (action === "copy-code") copyCode(actionEl);
    if (action === "editor-run") runEditorCode();
    if (action === "editor-explain") explainEditorCode();
    if (action === "close-explain") {
      const panel = document.querySelector("#editor-explain");
      if (panel) panel.hidden = true;
      return;
    }
    if (action === "daily-answer") {
      answerDaily(Number(actionEl.dataset.index));
      return;
    }
    if (action === "editor-insert") insertEditorText(actionEl.dataset.insert || "");
    if (action === "jump-error-line") {
      const source = actionEl.dataset.source === "playground" ? "playground" : "editor";
      const textarea =
        source === "playground" ? playgroundCode : document.querySelector("#editor-code");
      const line = lastPythonError?.line || 0;
      if (textarea && line > 0) {
        if (source === "playground" && playgroundModal.hidden) playgroundModal.hidden = false;
        jumpTextareaToLine(textarea, line);
        toast(`Regel ${line} staat klaar in de code.`);
      } else {
        toast("De foutregel is niet meer beschikbaar. Voer de code opnieuw uit.");
      }
    }
    if (action === "editor-load-example") loadEditorExample();
    if (action === "editor-clear-output") clearEditorOutput();
    if (action === "editor-reset") resetEditor();
    if (action === "editor-download") downloadEditorCode();
    if (action === "editor-copy") copyEditorCode(actionEl);
    if (action === "editor-reload-project") reloadEditorProject(actionEl.dataset.ideaId);
    if (action === "program-idea") programIdea(actionEl.dataset.ideaId);
    if (action === "play-idea") playIdea(actionEl.dataset.ideaId);
    if (action === "download-idea") {
      analytics.trackEvent("download-py");
      downloadIdeaCode(actionEl.dataset.ideaId);
    }
    if (action === "copy-idea-code") {
      analytics.trackEvent("kopieer-code");
      copyIdeaCode(actionEl, actionEl.dataset.ideaId);
    }
    if (action === "toggle-step") {
      store.toggleStep(actionEl.dataset.ideaId, Number(actionEl.dataset.stepIndex));
      const idea = findIdea(actionEl.dataset.ideaId);
      const justCompleted = idea ? ideaProgress(idea).isDone : false;
      renderDetail(actionEl.dataset.ideaId);
      if (justCompleted) {
        celebrate();
        toast("Project afgerond! 🎉");
      }
    }
    if (action === "complete-idea") {
      store.markAllSteps(actionEl.dataset.ideaId, Number(actionEl.dataset.total));
      renderDetail(actionEl.dataset.ideaId);
      celebrate();
      toast("Project afgerond! 🎉");
    }
    if (action === "practice-jump") {
      practiceSession.position = Number(actionEl.dataset.position) || 0;
      practiceSession.revealed = false;
      renderPracticeScreen();
    }
    if (action === "practice-prev") {
      if (practiceSession && practiceSession.position > 0) {
        practiceSession.position -= 1;
        practiceSession.revealed = false;
        renderPracticeScreen();
      }
    }
    if (action === "practice-next") advancePractice();
    if (action === "practice-stop") navigate("#/voortgang");
    if (action === "practice-finish") finishPracticeSession();
    if (action === "practice-extend") finishPracticeSession({ extend: true });
    if (action === "practice-restart") {
      if (practiceSession) {
        practiceSession.position = 0;
        practiceSession.revealed = false;
        practiceSession.seenPositions = [];
        practiceSession.results = {};
        practiceSession.startedAt = Date.now();
        practiceSession.endsAt = Date.now() + PRACTICE_SESSION_MS;
        practiceSession.finished = false;
        renderPracticeScreen();
        startPracticeTimer();
      }
    }
    if (action === "practice-reveal") {
      if (practiceSession) {
        practiceSession.revealed = true;
        renderPracticeScreen();
      }
    }
    if (action === "practice-direction") {
      if (practiceSession) {
        practiceSession.direction = actionEl.dataset.direction === "uitleg" ? "uitleg" : "code";
        practiceSession.revealed = false;
        renderPracticeScreen();
      }
    }
    if (action === "practice-hard") {
      const item = practiceSession?.items[practiceSession.position];
      if (item) {
        store.markStepDifficult(item.idea.id, item.index);
        notePracticeResult(item, "hard");
        toast(t("Deze stap staat nu bij je lastige stappen."));
        renderPracticeScreen();
      }
    }
    if (action === "practice-done") {
      const item = practiceSession?.items[practiceSession.position];
      if (item) {
        const wasDifficult = store.isStepDifficult(item.idea.id, item.index);
        store.toggleStep(item.idea.id, item.index);
        const result = wasDifficult ? store.markStepSuccess(item.idea.id, item.index) : null;
        notePracticeResult(item, "good");
        if (result?.mastered) toast(t("Lastige stap overwonnen! Hij verdwijnt uit je lijst."));
        advancePractice();
      }
    }
    if (action === "clear-difficult") {
      store.clearAllDifficultSteps();
      renderProgressOverview();
      toast(t("Lijst met lastige stappen gewist."));
    }
    if (action === "export-difficult") exportDifficultSteps();
    if (action === "reset-idea") {
      store.clearProgress(actionEl.dataset.ideaId);
      renderDetail(actionEl.dataset.ideaId);
      toast("Voortgang gereset.");
    }
    if (action === "ask-step") {
      openAI({
        ideaId: actionEl.dataset.ideaId,
        stepIndex: Number(actionEl.dataset.stepIndex)
      });
      aiInput.value = `Leg stap ${Number(actionEl.dataset.stepIndex) + 1} stap voor stap uit en zeg welke fouten ik kan maken.`;
      aiInput.focus();
    }
    if (action === "ask-current") {
      openAI({ ideaId: actionEl.dataset.ideaId });
      aiInput.value = "Waar moet ik op letten bij dit project?";
      aiInput.focus();
    }
    if (action === "clear-context") {
      currentContext = null;
      renderAIContext();
    }
    if (action === "print-diploma") {
      printDiploma(actionEl);
    }
    if (action === "share-progress") {
      shareProgress();
    }
    if (action === "share-diploma") {
      shareDiploma(actionEl);
    }
    if (action === "delete-custom") {
      if (window.confirm("Weet je zeker dat je dit eigen project wilt verwijderen?")) {
        store.removeCustomIdea(actionEl.dataset.ideaId);
        navigate("#/mijn-ideeen");
        toast("Project verwijderd.");
      }
    }
    if (action === "random-idea") {
      const pool = filteredIdeas();
      if (!pool.length) {
        toast("Geen projecten in deze selectie.");
      } else {
        const choice = pool[Math.floor(Math.random() * pool.length)];
        navigate(`#/idee/${encodeURIComponent(choice.id)}`);
      }
    }
    if (action === "toggle-hide-done") {
      homeState.hideDone = !homeState.hideDone;
      homeState.visible = 30;
      applyHomeFilters();
    }
    if (action === "clear-filters") {
      homeState.q = "";
      homeState.category = "Alle";
      homeState.level = "Alle";
      homeState.duration = "alle";
      homeState.skills = new Set();
      homeState.hideDone = false;
      homeState.sort = "aanbevolen";
      homeState.visible = 30;
      const search = document.querySelector("#home-search");
      if (search) search.value = "";
      applyHomeFilters();
    }
    if (action === "search-suggestion") {
      const query = actionEl.dataset.query || actionEl.textContent || "";
      homeState.q = query;
      homeState.visible = 30;
      const search = document.querySelector("#home-search");
      if (search) search.value = query;
      searchTyped = true;
      applyHomeFilters();
      document.querySelector("#home-search")?.focus();
    }
    if (action === "load-more") {
      homeState.visible += 30;
      applyHomeFilters();
    }
    if (action === "export-ideas") downloadCustomIdeas();
    if (action === "import-ideas") document.querySelector("#import-file")?.click();
    return;
  }

  const categoryChip = event.target.closest(".chip[data-category]");
  if (categoryChip) {
    homeState.category = categoryChip.dataset.category;
    homeState.visible = 30;
    applyHomeFilters();
    return;
  }

  const levelChip = event.target.closest(".chip[data-level]");
  if (levelChip) {
    homeState.level = levelChip.dataset.level;
    homeState.visible = 30;
    applyHomeFilters();
    return;
  }

  const roadChip = event.target.closest("[data-road-category]");
  if (roadChip) {
    roadCategory = roadChip.dataset.roadCategory;
    const params = new URLSearchParams();
    if (roadCategory !== "Alle") params.set("categorie", roadCategory);
    history.replaceState(null, "", params.toString() ? `#/leerpad?${params.toString()}` : "#/leerpad");
    renderRoadmap(params);
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "home-search") {
    // Alleen echt typen telt. Autofill van de browser negeren we, ook als
    // het veld daarbij focus heeft gekregen.
    if (!searchTyped) {
      event.target.value = homeState.q;
      return;
    }
    homeState.q = event.target.value;
    homeState.visible = 30;
    applyHomeFilters();
  }
  if (event.target.id === "ai-input") {
    event.target.style.height = "auto";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 120)}px`;
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "duration-filter") {
    homeState.duration = event.target.value;
    homeState.visible = 30;
    applyHomeFilters();
  }
  if (event.target.id === "sort-filter") {
    homeState.sort = event.target.value;
    applyHomeFilters();
  }
  if (event.target.matches("input[data-skill]")) {
    if (event.target.checked) homeState.skills.add(event.target.dataset.skill);
    else homeState.skills.delete(event.target.dataset.skill);
    homeState.visible = 30;
    applyHomeFilters();
  }
  if (event.target.id === "import-file") {
    importCustomIdeas(event.target.files?.[0]);
    event.target.value = "";
  }
  if (event.target.id === "profile-restore-file") {
    restoreBackupFile(event.target.files?.[0]);
    event.target.value = "";
  }
  if (
    event.target.id === "owner-analytics-toggle" ||
    event.target.id === "profile-analytics-toggle"
  ) {
    analytics.setAnalyticsOptOut(!event.target.checked);
    if (event.target.checked) analytics.initAnalytics();
    updateOwnerAnalyticsUI();
    toast(
      event.target.checked
        ? "Anonieme statistieken staan aan."
        : "Anonieme statistieken staan uit."
    );
  }
});

document.addEventListener("submit", (event) => {
  if (event.target === aiForm) {
    event.preventDefault();
    sendAIMessage(aiInput.value);
  }
  if (event.target.id === "generator-form") {
    handleGenerate(event);
  }
  if (event.target.id === "profile-login-form") {
    event.preventDefault();
    handleProfileLogin();
  }
  if (event.target.id === "profile-register-form") {
    event.preventDefault();
    handleProfileRegister();
  }
  if (event.target.id === "profile-verify-form") {
    event.preventDefault();
    handleProfileVerify();
  }
  if (event.target.id === "friend-add-form") {
    event.preventDefault();
    handleFriendAdd();
  }
  if (event.target.id === "duel-compare-form") {
    event.preventDefault();
    compareDuelResult();
  }
  if (event.target.id === "owner-unlock-form") {
    event.preventDefault();
    handleOwnerUnlock();
  }
  if (event.target.id === "owner-notice-form") {
    event.preventDefault();
    const text = document.querySelector("#owner-notice-text")?.value || "";
    store.setOwnerNotice(text);
    renderOwner();
    showOwnerNotice();
    toast("Mededeling opgeslagen.");
  }
});

document.addEventListener("keydown", (event) => {
  trapModalFocus(event);
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName) ||
    Boolean(document.activeElement?.isContentEditable);
  const modalOpen =
    [settingsModal, generatorModal, donateModal, playgroundModal, installModal].some(
      (modal) => modal && !modal.hidden
    ) || aiPanel.classList.contains("open");

  if (
    event.key === "/" &&
    !typing &&
    !modalOpen &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  ) {
    event.preventDefault();
    const search = document.querySelector("#home-search");
    if (search) {
      search.focus();
      search.select();
    } else {
      navigate("#/");
      window.setTimeout(() => {
        const later = document.querySelector("#home-search");
        later?.focus();
        later?.select();
      }, 80);
    }
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openAI();
  }

  // Met de pijltjes ga je door de zoekresultaten. Enter opent het project.
  const activeCard = document.activeElement?.closest?.("#idea-grid .idea-card");
  const searchFocused = document.activeElement?.id === "home-search";
  if ((event.key === "ArrowDown" || event.key === "ArrowUp") && (searchFocused || activeCard)) {
    const cards = [...document.querySelectorAll("#idea-grid .idea-card")];
    if (cards.length) {
      event.preventDefault();
      const current = activeCard ? cards.indexOf(activeCard) : -1;
      if (event.key === "ArrowDown") {
        const next = current < 0 ? 0 : Math.min(cards.length - 1, current + 1);
        cards[next].focus();
        cards[next].scrollIntoView({ block: "nearest" });
      } else if (current <= 0) {
        document.querySelector("#home-search")?.focus();
      } else {
        cards[current - 1].focus();
        cards[current - 1].scrollIntoView({ block: "nearest" });
      }
    }
  }

  if (event.key === "Enter" && searchFocused) {
    const first = document.querySelector("#idea-grid .idea-card");
    if (first) {
      event.preventDefault();
      first.click();
    } else {
      const suggestion = document.querySelector("#idea-grid .search-suggestion");
      if (suggestion) {
        event.preventDefault();
        suggestion.click();
      }
    }
  }

  if (event.key === "Escape") {
    if (!settingsModal.hidden) closeSettingsAndReturn();
    else if (!generatorModal.hidden) closeGenerator();
    else if (!donateModal.hidden) closeDonate();
    else if (!playgroundModal.hidden) closePlayground();
    else if (!installModal.hidden) closeInstall();
    else if (aiPanel.classList.contains("open")) closeAI();
    else if (searchFocused) {
      const search = document.querySelector("#home-search");
      if (search?.value) {
        search.value = "";
        homeState.q = "";
        homeState.visible = 30;
        applyHomeFilters();
      } else {
        search?.blur();
      }
    } else if (activeCard) {
      document.querySelector("#home-search")?.focus();
    }
  }

  if (event.target === aiInput && event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendAIMessage(aiInput.value);
  }
});

window.addEventListener("hashchange", route);
window.addEventListener("easycodey:localechange", async (event) => {
  syncLanguageUI();
  // Lessen en codecomments komen uit een apart vertaalbestand. Eerst laden,
  // daarna opnieuw tekenen zodat ook de projectteksten meteen meeveranderen.
  await loadContentTranslations(event.detail?.locale || getLocale());
  renderRoute();
});
window.addEventListener("pageshow", () => {
  // Na verversen of terugkeren kan de browser het formulier herstellen.
  cleanUsernameFromAddress();
  [0, 120, 600, 1500, 3000].forEach((delay) =>
    window.setTimeout(clearAutofilledSearch, delay)
  );
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    cleanUsernameFromAddress();
    clearAutofilledSearch();
  }
});
window.addEventListener("focus", () => {
  cleanUsernameFromAddress();
  window.setTimeout(clearAutofilledSearch, 60);
});
window.addEventListener("load", () => window.setTimeout(clearAutofilledSearch, 200));

/* ------------------------------ app / PWA ------------------------------ */

function isStandaloneApp() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: minimal-ui)").matches ||
    window.navigator.standalone === true
  );
}

function installPlatform() {
  const ua = navigator.userAgent || "";
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    return "ios";
  }
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

function installPlatformName(platform) {
  if (platform === "ios") return "iPhone of iPad";
  if (platform === "android") return "Android";
  return "computer";
}

function browserInfo() {
  const ua = navigator.userAgent || "";
  const known = [
    ["Microsoft Edge", /Edg(?:A|iOS)?\/([\d.]+)/],
    ["Opera", /OPR\/([\d.]+)/],
    ["Samsung Internet", /SamsungBrowser\/([\d.]+)/],
    ["Chrome", /(?:Chrome|CriOS)\/([\d.]+)/],
    ["Firefox", /(?:Firefox|FxiOS)\/([\d.]+)/],
    ["Safari", /Version\/([\d.]+).*Safari/]
  ];
  for (const [name, pattern] of known) {
    const match = ua.match(pattern);
    if (match) {
      return {
        name,
        version: match[1] || "",
        major: (match[1] || "").split(".")[0],
        canInstall: ["Microsoft Edge", "Chrome", "Opera", "Samsung Internet"].includes(name)
      };
    }
  }
  return { name: "je browser", version: "", major: "", canInstall: false };
}

function osName() {
  const ua = navigator.userAgent || "";
  if (/Android/i.test(ua)) return "Android";
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    return "iPhone of iPad";
  }
  if (/Windows/i.test(ua)) return "Windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macOS";
  if (/CrOS/i.test(ua)) return "ChromeOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "dit toestel";
}

function installConfirmed() {
  try {
    return localStorage.getItem(INSTALL_CONFIRMED_KEY) === "1";
  } catch {
    return false;
  }
}

function confirmInstall() {
  try {
    localStorage.setItem(INSTALL_CONFIRMED_KEY, "1");
  } catch {
    // Zonder opslag blijft de rest werken.
  }
  updateInstallUI();
  checkInstall();
  // Ook zonder account telt deze installatie mee.
  counter.countInstall();
  counter.countActiveApp();
  toast("Mooi! Je hebt bevestigd dat EasyCodey als app op je apparaat staat.");
}

function isInAppBrowser() {
  const ua = navigator.userAgent || "";
  return /(FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|Snapchat|TikTok|Twitter|LinkedIn|Pinterest)/i.test(ua);
}

function updateInstallUI() {
  const standalone = isStandaloneApp();
  const platform = installPlatform();
  const inApp = isInAppBrowser();
  const browser = browserInfo();
  const os = osName();
  const confirmed = installConfirmed();
  if (installHeader) {
    installHeader.hidden = false;
    installHeader.setAttribute(
      "aria-label",
      standalone ? "App-info en website openen" : "Installeer EasyCodey als app"
    );
    installHeader.setAttribute("title", standalone ? "App-info en website" : "Installeer als app");
  }
  if (installFooter) installFooter.hidden = standalone;
  if (installNowBtn) {
    installNowBtn.hidden = false;
    installNowBtn.textContent = deferredInstallPrompt ? "📲 Installeer nu" : "📲 Zo installeer je";
  }

  // Toon alleen de uitleg die bij dit toestel past.
  installModal?.querySelectorAll(".install-steps li[data-platform]").forEach((item) => {
    item.hidden = item.dataset.platform !== platform;
  });

  const browserEl = document.querySelector("[data-install-browser]");
  if (browserEl) {
    const version = browser.major ? ` ${browser.major}` : "";
    browserEl.hidden = inApp;
    browserEl.innerHTML = `Je gebruikt <strong>${e(browser.name)}${e(version)}</strong> op <strong>${e(os)}</strong>.`;
  }

  const warning = document.querySelector("[data-install-inapp]");
  if (warning) {
    warning.hidden = !inApp;
    if (inApp) {
      warning.innerHTML =
        "<strong>Je opent EasyCodey in een app, bijvoorbeeld WhatsApp of Instagram.</strong> Daarin kun je de app niet installeren. Tik rechtsboven op ⋯ of ⋮ en kies <em>Openen in Chrome</em> (Android) of <em>Open in Safari</em> (iPhone). Open daarna deze pagina opnieuw.";
    }
  }

  const state = document.querySelector("[data-install-state]");
  if (state) {
    state.hidden = false;
    if (standalone) {
      state.innerHTML =
        "<strong>✅ Gelukt: je gebruikt EasyCodey al als app.</strong> Je hoeft niets meer te installeren. Open de website als je de browser-versie wilt.";
    } else if (inApp) {
      state.innerHTML =
        "<strong>Installeren kan alleen in Chrome of Safari.</strong> Open deze pagina eerst in je gewone browser met de knop hierboven.";
    } else if (confirmed) {
      state.innerHTML =
        "<strong>✅ Je hebt bevestigd dat EasyCodey als app op je apparaat staat.</strong> Open de app via je startmenu, beginscherm of app-lijst. Je hoeft niets meer te doen.";
    } else if (deferredInstallPrompt) {
      state.innerHTML = `<strong>Klaar om te installeren.</strong> Tik hieronder op <em>Installeer nu</em> en bevestig. Daarna opent EasyCodey als app op je ${installPlatformName(
        platform
      )}.`;
    } else if (platform === "ios") {
      state.innerHTML =
        "<strong>Op iPhone en iPad werkt installeren via Safari.</strong> Tik onderaan op <em>Deel</em> en daarna op <em>Zet op beginscherm</em>.";
    } else if (platform === "desktop" && !browser.canInstall) {
      state.innerHTML = `<strong>${e(
        browser.name
      )} kan op de computer geen apps installeren.</strong> Open EasyCodey in <strong>Chrome</strong> of <strong>Microsoft Edge</strong> en probeer het daar opnieuw. Je kunt de site in deze browser gewoon blijven gebruiken.`;
    } else if (platform === "desktop") {
      const menu =
        browser.name === "Microsoft Edge"
          ? "<strong>⋯</strong> → <em>Apps</em> → <em>Deze site als app installeren</em>"
          : "<strong>⋮</strong> → <em>Cast, opslaan en delen</em> → <em>App installeren</em>";
      state.innerHTML = `<strong>Je browser toont nu geen installatievenster.</strong> Gebruik het menu ${menu}. Staat EasyCodey daar niet tussen? Dan is de app waarschijnlijk al geïnstalleerd. Typ <em>EasyCodey</em> in het startmenu om te controleren.`;
    } else {
      state.innerHTML =
        "<strong>Je browser toont nu geen installatievenster.</strong> Open het menu ⋮ en kies <em>App installeren</em> of <em>Toevoegen aan startscherm</em>.";
    }
  }

  const entryInstall = document.querySelector("#app-entry-install");
  if (entryInstall) entryInstall.hidden = standalone;

  const entryWeb = document.querySelector("#app-entry-web");
  if (entryWeb) {
    entryWeb.textContent = standalone ? "Open de website ↗" : "Bekijk de website ↗";
    entryWeb.setAttribute("aria-label", standalone ? "Open EasyCodey in je browser" : "Bekijk de EasyCodey-website");
  }
}

function checkInstall() {
  const ok = isStandaloneApp() || installConfirmed();
  const result = document.querySelector("[data-install-check]");
  if (result) {
    result.hidden = false;
    result.className = `install-check ${ok ? "ok" : "warn"}`;
    result.innerHTML = ok
      ? "<strong>✅ Gelukt!</strong> EasyCodey staat als app op je apparaat. Je hoeft niets meer te doen. Open de app via je startmenu, beginscherm of app-lijst."
      : "<strong>Nog niet gelukt.</strong> Je zit nu in de browser. Volg de stap hierboven en probeer opnieuw. Zie je EasyCodey wel in je startmenu of app-lijst? Dan is het toch gelukt: <button class=\"btn ghost tiny\" type=\"button\" data-action=\"confirm-install\">Ik zie EasyCodey in mijn apps</button>";
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  toast(
    ok
      ? "Ja! EasyCodey staat als app op je apparaat."
      : "Nog niet. Volg de stap hierboven en probeer opnieuw."
  );
}

function openInstall() {
  rememberFocus();
  updateInstallUI();
  installModal.hidden = false;
}

function closeInstall() {
  installModal.hidden = true;
  restoreFocus();
}

async function installApp() {
  if (!deferredInstallPrompt) {
    installModal.hidden = false;
    updateInstallUI();
    const steps = installModal.querySelector(".install-steps");
    if (steps) steps.scrollIntoView({ behavior: "smooth", block: "center" });
    toast("Je browser toont geen installatievenster. Volg de stappen hierboven of open de uitleg.");
    return;
  }
  const promptEvent = deferredInstallPrompt;
  deferredInstallPrompt = null;
  window.__easycodeyInstallPrompt = null;
  promptEvent.prompt();
  const choice = await promptEvent.userChoice.catch(() => null);
  updateInstallUI();
  if (choice?.outcome === "accepted") {
    installModal.hidden = true;
    toast("EasyCodey wordt geïnstalleerd.");
  } else {
    toast("Installatie geannuleerd. Je kunt het later opnieuw proberen.");
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const { protocol, hostname } = window.location;
  const allowed = protocol === "https:" || hostname === "localhost" || hostname === "127.0.0.1";
  if (!allowed) return;

  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    analytics.markUpdate(APP_VERSION);
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });

  navigator.serviceWorker
    .register("./sw.js", { scope: "./", updateViaCache: "none" })
    .then((registration) => {
      const activateWaiting = () => {
        if (registration.waiting) registration.waiting.postMessage("SKIP_WAITING");
      };
      const checkForUpdate = () => {
        activateWaiting();
        registration.update().catch(() => {});
      };

      checkForUpdate();

      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            worker.postMessage("SKIP_WAITING");
            toast("Nieuwe versie gevonden. De app wordt bijgewerkt…");
          }
        });
      });

      // Automatisch bijwerken: bij de start, elke 15 minuten, bij terugkeer naar de app
      // en zodra het toestel weer online is. Zo blijft de app op Android en laptop actueel.
      window.setInterval(checkForUpdate, 15 * 60 * 1000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") checkForUpdate();
      });
      window.addEventListener("focus", checkForUpdate);
      window.addEventListener("pageshow", checkForUpdate);
      window.addEventListener("online", checkForUpdate);
    })
    .catch(() => {
      // Zonder service worker blijft de site gewoon werken.
    });
}

function initPWA() {
  updateInstallUI();

  // Het vroege script in index.html bewaart het installatievenster al.
  if (window.__easycodeyInstallPrompt) {
    deferredInstallPrompt = window.__easycodeyInstallPrompt;
    updateInstallUI();
  }
  window.addEventListener("easycodey-installprompt", () => {
    if (window.__easycodeyInstallPrompt) {
      deferredInstallPrompt = window.__easycodeyInstallPrompt;
      updateInstallUI();
    }
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    window.__easycodeyInstallPrompt = event;
    updateInstallUI();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    window.__easycodeyInstallPrompt = null;
    try {
      localStorage.setItem(INSTALL_CONFIRMED_KEY, "1");
    } catch {
      // Zonder opslag blijft de rest werken.
    }
    updateInstallUI();
    const result = document.querySelector("[data-install-check]");
    if (result) {
      result.hidden = false;
      result.className = "install-check ok";
      result.innerHTML =
        "<strong>✅ Gelukt!</strong> EasyCodey staat als app op je apparaat. Je hoeft niets meer te doen.";
    }
    counter.countInstall().then((value) => {
      if (value !== null) analytics.trackEvent("app-geinstalleerd");
    });
    counter.countActiveApp();
    analytics.trackEvent("installatie");
    toast("EasyCodey staat als app op je apparaat.");
  });

  const standaloneQuery = window.matchMedia("(display-mode: standalone)");
  if (typeof standaloneQuery.addEventListener === "function") {
    standaloneQuery.addEventListener("change", updateInstallUI);
  }

  // Telt één keer per toestel dat EasyCodey als app (PWA of APK) wordt geopend.
  const openedAsApp =
    standaloneQuery.matches ||
    window.navigator.standalone === true ||
    document.referrer.startsWith("android-app://");
  if (openedAsApp) {
    counter.countInstall().then((value) => {
      if (value !== null) analytics.trackEvent("app-geinstalleerd");
    });
    // Eén keer per dag per toestel: zo zie je hoeveel apps vandaag actief zijn.
    counter.countActiveApp();
  }

  registerServiceWorker();
}

/* ------------------------------ start ------------------------------ */

async function init() {
  window.__easycodeyBoot?.();
  // Vertaal de vaste app-schil én de projectlessen vóór de eerste render.
  // Nederlands is de brontaal; EN/FR komen uit data/translations-*.js.
  initI18n();
  syncLanguageUI();
  await loadContentTranslations(getLocale());
  // Meteen weten of dit het toestel van de eigenaar is. Zo tellen diens
  // bezoeken niet mee, ook niet in de analytische meting.
  if (store.isActiveProfileOwner()) counter.markOwnerDevice();
  initTheme();
  applyTextSize(store.getSettings().textSize);
  try {
    voiceReplies = localStorage.getItem(VOICE_KEY) === "1";
  } catch {
    voiceReplies = false;
  }
  document.body.classList.toggle(
    "no-speech",
    !("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance === "undefined"
  );
  syncVoiceUI();
  // Eén keer per dag: houdt de leerserie bij (dagen op rij geoefend).
  store.touchStreak();
  cleanUsernameFromAddress();
  initNetworkStatus();
  measurePerformance();
  initPWA();
  readPythonReady();
  try {
    if (sessionStorage.getItem("easycodey.wiped.v1") === "1") {
      sessionStorage.removeItem("easycodey.wiped.v1");
      window.setTimeout(() => toast("Alles is gewist. Je begint met een lege app."), 600);
    }
  } catch {
    // Zonder sessieopslag is er niets te melden.
  }
  document.querySelector(".skip-link")?.addEventListener("click", (event) => {
    event.preventDefault();
    app.focus();
    app.scrollIntoView({ block: "start" });
  });
  counter.loadCounterConfig().then(() => {
    // Op een ontwikkelcomputer of het toestel van de eigenaar telt niets mee.
    if (!counter.countsHere()) return;
    counter.countVisit();
    counter.countUniqueVisitor();
    // Eén keer per toestel per dag: hoeveel toestellen de app vandaag gebruikten.
    counter.countActiveApp();
  });

  if (processPendingInvite()) {
    // De uitnodiging is meteen verwerkt. Ga naar het vriendenoverzicht zodat
    // de bezoeker ziet dat het gelukt is, ook als de link op de home opende.
    try {
      history.replaceState(null, "", "#/vrienden");
    } catch {
      // Zonder history-API blijft de huidige route staan.
    }
  }
  serverConfig = await fetchConfig();
  route();
  updateAIStatus();
  applyDonateConfig();
  syncAccountOptions();

  document.querySelector("#cfg-key-hint").textContent = serverConfig.hasServerKey
    ? "Op de server staat al een sleutel. Laat dit leeg om die te gebruiken."
    : "Leeg laten = gratis online AI-coach gebruiken.";
}

init();
