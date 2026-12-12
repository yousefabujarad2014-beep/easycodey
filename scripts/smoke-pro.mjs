import { IDEAS } from "../data/index.js";
import { FREE_PROJECT_COUNT, validateProCode, activateProCode, proStatus, isIdeaUnlocked, aiQuota, recordAIQuestion, PRO_PLANS, formatPrice, generateProCodes } from "../js/pro.js";
import { checkPythonCode } from "../js/code-check.js";
import { buildQuiz, quizResult } from "../js/quiz.js";
import { BUG_HUNT, outputMatches } from "../js/bug-hunt.js";
import * as store from "../js/store.js";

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
const yearPlan = PRO_PLANS.find((plan) => plan.id === "jaar");
const lifePlan = PRO_PLANS.find((plan) => plan.id === "levenslang");
if (yearPlan?.price !== 14.99) fail("Jaarprijs moet 14,99 zijn");
if (lifePlan?.price !== 99.99) fail("Levenslangprijs moet 99,99 zijn");
if (formatPrice(14.99) !== "14,99") fail("Prijsweergave moet een komma gebruiken");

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

console.log("Klaar. Fouten:", process.exitCode || 0);
