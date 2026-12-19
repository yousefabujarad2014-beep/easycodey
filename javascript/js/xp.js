/* XP, levels en badges voor EasyCodey.
   Alles wordt afgeleid uit wat de leerling al deed. Zo is er geen aparte
   puntentelling die uit de pas kan lopen met de voortgang. */

import { BUG_HUNT } from "./bug-hunt.js";

export const XP_PER = {
  completedProject: 30,
  step: 2,
  solvedBug: 15,
  quizPassed: 20,
  dailyChallenge: 10,
  duel: 10,
  streakDay: 5
};

const LEVEL_TITLES = [
  "Starter",
  "Ontdekker",
  "Bouwer",
  "Speurder",
  "Maker",
  "Codeheld",
  "Meester",
  "Legende"
];

export function xpFrom(context = {}) {
  const number = (value) => Math.max(0, Number(value) || 0);
  return Math.round(
    number(context.completedProjects) * XP_PER.completedProject +
      number(context.stepsDone) * XP_PER.step +
      number(context.solvedBugs) * XP_PER.solvedBug +
      number(context.quizzesPassed) * XP_PER.quizPassed +
      number(context.dailyDays) * XP_PER.dailyChallenge +
      number(context.duels) * XP_PER.duel +
      number(context.bestStreak) * XP_PER.streakDay
  );
}

/* Elk level vraagt iets meer dan het vorige: 60, 100, 140, … XP. */
export function levelInfo(totalXp) {
  let xp = Math.max(0, Math.round(Number(totalXp) || 0));
  let level = 1;
  let need = 60;
  while (xp >= need && level < 99) {
    xp -= need;
    level += 1;
    need += 40;
  }
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    current: xp,
    need,
    percent: need ? Math.round((xp / need) * 100) : 0,
    total: Math.max(0, Math.round(Number(totalXp) || 0))
  };
}

export const BADGES = [
  {
    id: "eerste-stap",
    icon: "🌱",
    title: "Eerste stap",
    description: "Je hebt je eerste stap in een project gezet.",
    check: (context) => context.stepsDone >= 1
  },
  {
    id: "eerste-project",
    icon: "🎉",
    title: "Eerste project",
    description: "Je hebt een heel project afgerond.",
    check: (context) => context.completedProjects >= 1
  },
  {
    id: "vijf-projecten",
    icon: "🏗️",
    title: "Bouwer",
    description: "Vijf projecten afgerond.",
    check: (context) => context.completedProjects >= 5
  },
  {
    id: "tien-projecten",
    icon: "🏆",
    title: "Tien keer klaar",
    description: "Tien projecten afgerond.",
    check: (context) => context.completedProjects >= 10
  },
  {
    id: "bug-jager",
    icon: "🔍",
    title: "Bug-jager",
    description: "Je eerste bug gevonden en opgelost.",
    check: (context) => context.solvedBugs >= 1
  },
  {
    id: "bug-meester",
    icon: "🕵️",
    title: "Bug-meester",
    description: "Je hebt alle bugs van Bug-jacht opgelost.",
    check: (context) => context.solvedBugs >= BUG_HUNT.length
  },
  {
    id: "quiz-starter",
    icon: "📝",
    title: "Quiz-starter",
    description: "Je eerste mini-quiz gehaald.",
    check: (context) => context.quizzesPassed >= 1
  },
  {
    id: "quiz-kampioen",
    icon: "🧠",
    title: "Quiz-kampioen",
    description: "Vijf mini-quizzen gehaald.",
    check: (context) => context.quizzesPassed >= 5
  },
  {
    id: "reeks-3",
    icon: "🔥",
    title: "Drie dagen op rij",
    description: "Drie dagen na elkaar geoefend.",
    check: (context) => context.bestStreak >= 3
  },
  {
    id: "reeks-7",
    icon: "⚡",
    title: "Een week volgehouden",
    description: "Zeven dagen na elkaar geoefend.",
    check: (context) => context.bestStreak >= 7
  },
  {
    id: "dag-5",
    icon: "📅",
    title: "Vijf uitdagingen",
    description: "Vijf dagelijkse JavaScript-uitdagingen opgelost.",
    check: (context) => context.dailyDays >= 5
  },
  {
    id: "dag-20",
    icon: "🗓️",
    title: "Twintig uitdagingen",
    description: "Twintig dagelijkse JavaScript-uitdagingen opgelost.",
    check: (context) => context.dailyDays >= 20
  },
  {
    id: "duel-1",
    icon: "⚔️",
    title: "Eerste duel",
    description: "Je eerste snelheidsduel gespeeld.",
    check: (context) => context.duels >= 1
  },
  {
    id: "duel-5",
    icon: "🥇",
    title: "Duel-winnaar",
    description: "Vijf snelheidsduels gespeeld.",
    check: (context) => context.duels >= 5
  },
  {
    id: "xp-250",
    icon: "⭐",
    title: "Ster aan de hemel",
    description: "Samen 250 XP verzameld.",
    check: (context, xp) => xp >= 250
  },
  {
    id: "xp-1000",
    icon: "🌟",
    title: "Duizendpoot",
    description: "Samen 1000 XP verzameld.",
    check: (context, xp) => xp >= 1000
  }
];

export function badgeStatus(context = {}, totalXp = xpFrom(context)) {
  return BADGES.map((badge) => ({
    ...badge,
    earned: Boolean(badge.check(context, totalXp))
  }));
}

export function earnedBadgeCount(context = {}) {
  return badgeStatus(context).filter((badge) => badge.earned).length;
}
