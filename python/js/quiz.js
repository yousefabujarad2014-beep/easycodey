/* Mini-quiz na elke 5 afgeronde projecten. De quiz wordt automatisch gemaakt
   uit de laatste 5 projecten die de leerling afrondde. Geen vaste vragenlijst:
   zo blijft de quiz persoonlijk en verandert hij bij elk nieuw mijlpaal. */

export const QUIZ_PASS_SCORE = 2;

function hash(text) {
  let value = 2166136261;
  const source = String(text || "");
  for (let i = 0; i < source.length; i += 1) {
    value ^= source.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return Math.abs(value);
}

function seededShuffle(items, seed) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = hash(`${seed}:${i}:${copy[i]?.id || copy[i]}`) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function optionsFor(correct, distractors, seed) {
  const pool = [correct, ...distractors]
    .map((item) => String(item ?? "").trim())
    .filter(Boolean);
  const unique = [...new Set(pool)].slice(0, 3);
  if (unique.length < 2) return null;
  while (unique.length < 3) unique.push(unique[unique.length - 1]);

  const shift = hash(`${seed}:${correct}`) % unique.length;
  const options = [...unique.slice(shift), ...unique.slice(0, shift)];
  return { options, correct: options.indexOf(String(correct).trim()) };
}

function summaryQuestion(idea, ideas, seed) {
  const distractors = ideas.filter((item) => item.id !== idea.id).map((item) => item.summary);
  const built = optionsFor(idea.summary, distractors, seed);
  if (!built) return null;
  return {
    id: "quiz-samenvatting",
    kind: "summary",
    ideaId: idea.id,
    ideaTitle: idea.title,
    options: built.options,
    correct: built.correct
  };
}

function skillQuestion(idea, ideas, seed) {
  const correct = (idea.learn || [])[0];
  if (!correct) return null;
  const distractors = ideas
    .filter((item) => item.id !== idea.id)
    .flatMap((item) => (item.learn || []).slice(0, 2));
  const built = optionsFor(correct, distractors, seed);
  if (!built) return null;
  return {
    id: "quiz-vaardigheid",
    kind: "skill",
    ideaId: idea.id,
    ideaTitle: idea.title,
    options: built.options,
    correct: built.correct
  };
}

function levelQuestion(idea, ideas, seed) {
  const levels = ["Beginner", "Gemiddeld", "Gevorderd"];
  const built = optionsFor(idea.level, levels, seed);
  if (!built) return null;
  return {
    id: "quiz-niveau",
    kind: "level",
    ideaId: idea.id,
    ideaTitle: idea.title,
    options: built.options,
    correct: built.correct
  };
}

/* lastFive: de laatste vijf afgeronde projecten (ruwe IDEAS-objecten).
   milestone: 5, 10, 15, ... — bepaalt de volgorde, zodat de quiz niet elke
   keer hetzelfde is maar wel dezelfde blijft als je hem opnieuw opent. */
export function buildQuiz(lastFive, milestone) {
  const ideas = (Array.isArray(lastFive) ? lastFive : []).filter(Boolean).slice(0, 5);
  if (ideas.length < 5) return [];

  const seed = Number(milestone) || 5;
  const picks = seededShuffle(ideas, seed);
  const questions = [
    summaryQuestion(picks[0], ideas, seed),
    skillQuestion(picks[1], ideas, seed),
    levelQuestion(picks[2], ideas, seed)
  ].filter(Boolean);

  return questions.slice(0, 3).map((question, index) => ({ ...question, number: index + 1 }));
}

export function quizResult(answers, questions) {
  const total = questions.length;
  const score = questions.reduce(
    (sum, question, index) => sum + (Number(answers[index]) === question.correct ? 1 : 0),
    0
  );
  return { score, total, passed: score >= QUIZ_PASS_SCORE };
}
