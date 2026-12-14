import { IDEAS } from "../data/index.js";
import { FREE_PROJECT_COUNT, validateProCode, activateProCode, proCodeUsage, proStatus, isIdeaUnlocked, aiQuota, recordAIQuestion, PRO_PLANS, formatPrice, generateProCodes } from "../js/pro.js";
import { checkPythonCode } from "../js/code-check.js";
import { buildQuiz, quizResult } from "../js/quiz.js";
import { BUG_HUNT, outputMatches } from "../js/bug-hunt.js";
import * as store from "../js/store.js";
import { DAILY_PUZZLES, dailyPuzzle, dayKey, dayNumber } from "../js/daily.js";
import { xpFrom, levelInfo, badgeStatus, BADGES } from "../js/xp.js";
import { generateFriendCode, validateFriendCode, formatFriendCode, buildDuel, resultCode, parseResult, compareResults, normalizeDuelSeed } from "../js/friends.js";
import { explainLocally, buildExplainPrompt } from "../js/explain.js";

const fail = (message) => {
  console.error("FAIL:", message);
  process.exitCode = 1;
};

/* Pro-statussen */
console.log("Pro actief (leeg):", proStatus().active);
if (proStatus().active) fail("Pro moet standaard uit staan");

/* Gratis grens */
if (!isIdeaUnlocked(IDEAS[FREE_PROJECT_COUNT - 1])) fail("Project 50 moet gratis zijn");
if (isIdeaUnlocked(IDEAS[FREE_PROJECT_COUNT])) fail("Project 51 moet vergrendeld zijn");
if (FREE_PROJECT_COUNT !== 50) fail("Gratis grens moet 50 zijn");

/* Prijzen */
const monthPlan = PRO_PLANS.find((plan) => plan.id === "maand");
const yearPlan = PRO_PLANS.find((plan) => plan.id === "jaar");
const lifePlan = PRO_PLANS.find((plan) => plan.id === "levenslang");
if (monthPlan?.price !== 4.99) fail("Maandprijs moet 4,99 zijn");
if (yearPlan?.price !== 14.99) fail("Jaarprijs moet 14,99 zijn");
if (lifePlan?.price !== 99.99) fail("Levenslangprijs moet 99,99 zijn");
if (formatPrice(4.99) !== "4,99") fail("Maandprijs moet een komma gebruiken");
if (formatPrice(14.99) !== "14,99") fail("Prijsweergave moet een komma gebruiken");

/* Maandcodes */
const monthCodes = generateProCodes(10, "maand");
if (monthCodes.length !== 10 || new Set(monthCodes).size !== 10) fail("Maandcodes moeten uniek zijn");
if (!monthCodes.every((code) => validateProCode(code).plan === "maand")) fail("Maandcode ongeldig");

/* Eigenaarscodes */
const generated = generateProCodes(10, "jaar");
if (generated.length !== 10 || new Set(generated).size !== 10) fail("Eigenaarscodes moeten uniek zijn");
if (!generated.every((code) => validateProCode(code).ok && validateProCode(code).plan === "jaar")) {
  fail("Een gegenereerde code is ongeldig");
}

/* Codes */
const yearCode = "ECY-YA59-DYI6-Q5T9";
const lifeCode = "ECY-L6TY-ITGT-8NNK";
const year = validateProCode(yearCode);
const life = validateProCode(lifeCode);
console.log("Jaarcode:", year.ok, year.plan);
console.log("Levenslangcode:", life.ok, life.plan);
if (!year.ok || year.plan !== "jaar") fail("Jaarcode ongeldig");
if (!life.ok || life.plan !== "levenslang") fail("Levenslangcode ongeldig");
if (validateProCode("ECY-YA59-DYI6-Q5T8").ok) fail("Foute checksum moet afgekeurd worden");

/* Activeren */
const activated = activateProCode(yearCode);
console.log("Geactiveerd:", activated);
if (!proStatus().active || proStatus().plan !== "jaar") fail("Jaar-Pro niet actief");
if (!isIdeaUnlocked(IDEAS[FREE_PROJECT_COUNT])) fail("Project 51 moet nu open zijn");

/* Maand activeren: 30 dagen geldig. */
const monthActivated = activateProCode(monthCodes[0]);
if (!monthActivated.ok || monthActivated.plan !== "maand") fail("Maandcode niet geactiveerd");
const usedYear = proCodeUsage(yearCode);
if (!usedYear.ok || !usedYear.used || usedYear.uses !== 1) fail("Gebruikte code moet zichtbaar zijn als gebruikt");
if (proCodeUsage(generated[0]).used) fail("Ongebruikte code mag niet als gebruikt tellen");
if (usedYear.remaining !== 2) fail("Een gebruikte code moet nog 2 plekken vrij hebben");
const monthStatus = proStatus();
const thirtyDays = 30 * 24 * 60 * 60 * 1000;
if (monthStatus.plan !== "maand") fail("Maand-Pro niet actief");
if (Math.abs(monthStatus.expiresAt - (Date.now() + thirtyDays)) > 5000) fail("Maand-Pro moet 30 dagen duren");

/* AI-quotum */
const before = aiQuota();
recordAIQuestion();
const after = aiQuota();
console.log("AI-quotum:", before.limit, before.used, "->", after.used);
if (after.used !== before.used + 1) fail("AI-quotum telt niet op");

/* Quiz */
const quiz = buildQuiz(IDEAS.slice(0, 5), 5);
console.log("Quizvragen:", quiz.length, quiz.map((q) => q.kind));
if (quiz.length !== 3) fail("Quiz moet 3 vragen hebben");
const perfect = quizResult(quiz.map((q) => q.correct), quiz);
const zero = quizResult(quiz.map(() => -1), quiz);
console.log("Quizscore perfect/nul:", perfect, zero);
if (!perfect.passed || zero.passed) fail("Quizscore klopt niet");

/* Code-controle */
const bad = checkPythonCode('print("hoi"\nif x = 1:\n    pass');
console.log("Code-controle fouten:", bad.counts, bad.findings.map((f) => f.title));
if (bad.counts.error === 0) fail("Code-controle mist een fout");

/* Bug-jacht */
console.log("Bugs:", BUG_HUNT.length);
if (!outputMatches("Score: 10\n", "Score: 10")) fail("Uitvoer-vergelijking faalt");
if (BUG_HUNT.some((bug) => !bug.id || !bug.expected)) fail("Bug-data onvolledig");

/* Store */
store.markQuizPassed(5);
store.markBugSolved(BUG_HUNT[0].id);
if (!store.getQuizState().passed.includes(5)) fail("Quiz-state niet bewaard");
if (!store.getSolvedBugs().includes(BUG_HUNT[0].id)) fail("Bug-state niet bewaard");

/* Dagelijkse uitdaging */
if (DAILY_PUZZLES.length < 10) fail("Te weinig dagelijkse puzzels");
if (DAILY_PUZZLES.some((puzzle) => !puzzle.code || !puzzle.options?.length || puzzle.correctIndex < 0 || puzzle.correctIndex >= puzzle.options.length)) {
  fail("Dagelijkse puzzel onvolledig");
}
const today = new Date(2026, 11, 12);
const todayPuzzle = dailyPuzzle(today);
const samePuzzle = dailyPuzzle(new Date(2026, 11, 12, 23, 59));
const tomorrowPuzzle = dailyPuzzle(new Date(2026, 11, 13));
if (todayPuzzle.id !== samePuzzle.id) fail("Dagelijkse puzzel moet per dag vast staan");
if (todayPuzzle.id === tomorrowPuzzle.id && DAILY_PUZZLES.length > 1) fail("Morgen moet een andere puzzel geven");
if (dayNumber(new Date(2026, 11, 13)) - dayNumber(today) !== 1) fail("Dagovergang klopt niet");
if (dayKey(today) !== "2026-12-12") fail("Dagsleutel klopt niet");
const savedDaily = store.saveDailyResult(todayPuzzle.day, { correct: true, choice: todayPuzzle.correctIndex });
if (!savedDaily?.correct) fail("Dagelijkse uitslag niet bewaard");
if (store.getDailyStats().correct !== 1) fail("Dagelijkse statistiek telt niet");
if (store.getStreak().totalDays < 1) fail("Dagelijkse uitdaging moet de reeks bijwerken");

/* XP en badges */
const xpContext = {
  completedProjects: 2,
  stepsDone: 10,
  solvedBugs: 2,
  quizzesPassed: 1,
  dailyDays: 3,
  duels: 1,
  bestStreak: 3
};
const totalXp = xpFrom(xpContext);
if (totalXp <= 0) fail("XP moet groter zijn dan nul");
const level = levelInfo(totalXp);
if (level.level < 1 || level.percent < 0 || level.percent > 100) fail("Levelberekening klopt niet");
if (levelInfo(totalXp + 1000).level <= level.level) fail("Meer XP moet een hoger level geven");
const badges = badgeStatus(xpContext, totalXp);
if (badges.length !== BADGES.length) fail("Badges ontbreken");
if (!badges.find((badge) => badge.id === "eerste-project")?.earned) fail("Badge eerste project niet behaald");
if (badges.find((badge) => badge.id === "tien-projecten")?.earned) fail("Badge tien projecten mag nog niet behaald zijn");

/* Vrienden en duels */
const friendCode = generateFriendCode();
if (!validateFriendCode(friendCode)) fail("Vriendcode ongeldig");
if (formatFriendCode(friendCode) !== friendCode) fail("Vriendcode-opmaak klopt niet");
if (validateFriendCode("ECY-F-ABCD-EFGH") !== "") fail("Foute vriendcode moet afgekeurd worden");
const seed = normalizeDuelSeed("ABC123");
if (!seed) fail("Duelseed ongeldig");
const duelA = buildDuel(seed);
const duelB = buildDuel(seed);
if (duelA.length !== 3) fail("Duel moet 3 vragen hebben");
if (duelA.map((q) => q.bug.id).join() !== duelB.map((q) => q.bug.id).join()) fail("Duel moet deterministisch zijn");
if (duelA.some((q) => q.correctIndex < 0 || q.correctIndex >= q.options.length)) fail("Duelantwoord ongeldig");
const duelResult = { score: 450, ms: 38210 };
const code = resultCode(seed, duelResult);
const parsed = parseResult(code);
if (!parsed || parsed.seed !== seed || parsed.score !== 450 || parsed.ms !== 38210) fail("Uitslagcode klopt niet");
if (compareResults(duelResult, { score: 450, ms: 40000 }) !== -1) fail("Snelste tijd moet winnen");
if (compareResults(duelResult, { score: 300, ms: 1000 }) !== -1) fail("Hoogste score moet winnen");
if (compareResults(duelResult, { score: 450, ms: 38210 }) !== 0) fail("Gelijke uitslag moet gelijk zijn");

/* Code-uitleg */
const explained = explainLocally('print("hoi")\nfor i in range(2):\n    print(i)');
if (explained.lines.length !== 3) fail("Uitleg moet elke regel behandelen");
if (!explained.lines[0].text.toLowerCase().includes("scherm")) fail("Print-uitleg ontbreekt");
if (!explained.lines[1].text.toLowerCase().includes("herhaal")) fail("Lus-uitleg ontbreekt");
if (!buildExplainPrompt('print("hoi")').includes('print("hoi")')) fail("Uitlegprompt mist de code");

console.log("Klaar. Fouten:", process.exitCode || 0);
