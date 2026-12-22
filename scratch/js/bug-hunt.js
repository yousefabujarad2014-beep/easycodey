/* Bug-jacht: korte Scratch-blokscripts met precies één duidelijke fout.
   De leerling voert de blokken uit, vergelijkt de boodschappen op het podium
   met wat er moest komen, vraagt eventueel een hint en bekijkt de oplossing. */

import { newBlock } from "./block-defs.js";

let bugBlockCounter = 0;

function mk(type, values = {}, extra = {}) {
  const block = newBlock(type);
  if (!block) throw new Error(`Onbekend Scratch-blok: ${type}`);
  block.id = `bug_${bugBlockCounter++}`;
  Object.assign(block.v, values);
  if (extra.c) block.c = extra.c;
  if (extra.c2) block.c2 = extra.c2;
  if (extra.e) block.e = extra.e;
  return block;
}

function rep(name) {
  return { id: `rep_${bugBlockCounter++}`, type: "varrep", v: { NAME: name }, e: {} };
}

function join(a, b) {
  return mk("join", { A: a, B: b }, typeof b === "object" ? { e: { B: b } } : {});
}

const flag = () => mk("whenflag");

export const BUG_HUNT = [
  {
    id: "score-samenvoegen",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "De variabele score zit niet in het zeg-blok.",
        "Het blok 'zet score op 10' staat op de verkeerde plek.",
        "De groene vlag is niet aangeklikt."
      ]
    },
    title: "De score die niet meedoet",
    emoji: "🔢",
    level: "Beginner",
    intro: "De sprite moet 'Score: 10' zeggen, maar de score blijft weg. Voer de blokken uit en kijk naar het podium.",
    broken: [flag(), mk("setvar", { VAR: "score", VAL: "10" }), mk("say", { MSG: "Score:" })],
    expected: "Score: 10",
    hint: "Gebruik het groene 'voeg ... en ... samen'-blok in het zeg-blok en zet daar de oranje variabele score bij.",
    fix: [flag(), mk("setvar", { VAR: "score", VAL: "10" }), mk("say", {}, { e: { MSG: join("Score: ", rep("score")) } })],
    explanation: "Met 'voeg ... en ... samen' plak je tekst en de waarde van een variabele aan elkaar. Zonder dat blok zegt de sprite alleen de vaste tekst."
  },
  {
    id: "herhaal-vier",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "Het herhaal-blok staat op 4 in plaats van 5.",
        "De variabele teller begint op 0 in plaats van 1.",
        "Het verander-blok hoort buiten het herhaal-blok."
      ]
    },
    title: "Eén getal te weinig",
    emoji: "🔁",
    level: "Beginner",
    intro: "De bedoeling is om 1 tot en met 5 te zeggen. Er ontbreekt steeds één getal aan het einde.",
    broken: [flag(), mk("setvar", { VAR: "teller", VAL: "0" }), mk("repeat", { TIMES: "4" }, {
      c: [mk("changevar", { VAR: "teller", VAL: "1" }), mk("say", {}, { e: { MSG: rep("teller") } })]
    })],
    expected: "1\n2\n3\n4\n5",
    hint: "Kijk naar het getal in het oranje herhaal-blok. Hoe vaak moet het binnenste blok precies lopen?",
    fix: [flag(), mk("setvar", { VAR: "teller", VAL: "0" }), mk("repeat", { TIMES: "5" }, {
      c: [mk("changevar", { VAR: "teller", VAL: "1" }), mk("say", {}, { e: { MSG: rep("teller") } })]
    })],
    explanation: "Een herhaal-blok voert zijn blokken precies zo vaak uit als het getal aangeeft. Voor 1 tot en met 5 heb je 5 herhalingen nodig."
  },
  {
    id: "als-vergelijking",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "De voorwaarde vergelijkt score met 5 in plaats van 10.",
        "Het als-blok moet een herhaal-blok zijn.",
        "Het zeg-blok staat buiten de als-blok-holte."
      ]
    },
    title: "De voorwaarde die niet klopt",
    emoji: "⚖️",
    level: "Beginner",
    intro: "De sprite moet 'Geslaagd' zeggen als de score 10 is. Nu blijft het stil. Vergelijk de waarde van score goed.",
    broken: [flag(), mk("setvar", { VAR: "score", VAL: "10" }), mk("if", { COND: "score = 5" }, {
      c: [mk("say", { MSG: "Geslaagd" })]
    })],
    expected: "Geslaagd",
    hint: "score staat op 10. Welk getal staat er in de voorwaarde van je als-blok?",
    fix: [flag(), mk("setvar", { VAR: "score", VAL: "10" }), mk("if", { COND: "score = 10" }, {
      c: [mk("say", { MSG: "Geslaagd" })]
    })],
    explanation: "De blokken binnen 'als' lopen alleen als de voorwaarde waar is. score = 5 is onwaar bij een score van 10."
  },
  {
    id: "richting-links",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "De sprite richt naar 270 graden (links) in plaats van 90 graden (rechts).",
        "Het herhaal-blok moet 30 keer lopen.",
        "Het beweeg-blok moet 2 stappen nemen."
      ]
    },
    title: "De sprite loopt de verkeerde kant op",
    emoji: "🧭",
    level: "Gemiddeld",
    intro: "Drie keer 20 stappen rechts moet x: 60 opleveren. De sprite loopt nu naar links. Waar staat de richting verkeerd?",
    broken: [flag(), mk("point", { DIR: "270" }), mk("repeat", { TIMES: "3" }, {
      c: [mk("move", { STEPS: "20" })]
    }), mk("say", {}, { e: { MSG: join("x: ", rep("x")) } })],
    expected: "x: 60",
    hint: "In Scratch is 90 graden rechts en 270 graden links. Kijk naar het 'richt naar'-blok.",
    fix: [flag(), mk("point", { DIR: "90" }), mk("repeat", { TIMES: "3" }, {
      c: [mk("move", { STEPS: "20" })]
    }), mk("say", {}, { e: { MSG: join("x: ", rep("x")) } })],
    explanation: "De richting bepaalt welke kant de sprite opgaat. Met 90 graden gaat de sprite rechts en komt hij uit op x: 60."
  },
  {
    id: "formaat-krimpen",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "Het formaat verandert met -10 in plaats van 10.",
        "Het formaat wordt op 100 gezet in plaats van 50.",
        "Het herhaal-blok hoort om het zeg-blok."
      ]
    },
    title: "De sprite wordt kleiner in plaats van groter",
    emoji: "🔍",
    level: "Beginner",
    intro: "Na drie keer groter worden moet het formaat 130 zijn. Nu krimpt de sprite. Let op het getal in het blok.",
    broken: [flag(), mk("setsize", { N: "100" }), mk("repeat", { TIMES: "3" }, {
      c: [mk("changesize", { N: "-10" })]
    }), mk("say", {}, { e: { MSG: join("formaat: ", rep("size")) } })],
    expected: "formaat: 130",
    hint: "Een negatief getal maakt het formaat kleiner. Welk getal moet er bij 100 worden opgeteld?",
    fix: [flag(), mk("setsize", { N: "100" }), mk("repeat", { TIMES: "3" }, {
      c: [mk("changesize", { N: "10" })]
    }), mk("say", {}, { e: { MSG: join("formaat: ", rep("size")) } })],
    explanation: "'Verander formaat met 10' telt bij elke herhaling 10 op: 100 → 110 → 120 → 130. Met -10 trek je juist af."
  },
  {
    id: "verkeerde-variabele",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "Er wordt 1 bij levens opgeteld in plaats van bij score.",
        "De variabele levens bestaat niet.",
        "Het zet-blok voor score moet helemaal weg."
      ]
    },
    title: "De verkeerde variabele wordt geteld",
    emoji: "📦",
    level: "Gemiddeld",
    intro: "De score moet met 1 omhoog gaan, maar blijft 0. Op welke variabele staat het verander-blok gericht?",
    broken: [flag(), mk("setvar", { VAR: "score", VAL: "0" }), mk("setvar", { VAR: "levens", VAL: "3" }),
      mk("changevar", { VAR: "levens", VAL: "1" }),
      mk("say", {}, { e: { MSG: join("score: ", rep("score")) } })],
    expected: "score: 1",
    hint: "Kijk naar de naam in het oranje 'verander ... met (1)'-blok. Die moet overeenkomen met de score die je toont.",
    fix: [flag(), mk("setvar", { VAR: "score", VAL: "0" }), mk("setvar", { VAR: "levens", VAL: "3" }),
      mk("changevar", { VAR: "score", VAL: "1" }),
      mk("say", {}, { e: { MSG: join("score: ", rep("score")) } })],
    explanation: "Elk verander-blok werkt op de variabele die je kiest. Als je levens verandert, blijft score ongemoeid."
  },
  {
    id: "stop-te-vroeg",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "Het 'stop alles'-blok staat vóór het laatste zeg-blok.",
        "Het eerste zeg-blok hoort achter de groene vlag.",
        "Er ontbreekt een herhaal-blok."
      ]
    },
    title: "Het script stopt te vroeg",
    emoji: "🛑",
    level: "Beginner",
    intro: "De sprite moet 'Start' en daarna 'Klaar' zeggen. Na 'Start' gebeurt er niets meer. Welk blok zorgt daarvoor?",
    broken: [flag(), mk("say", { MSG: "Start" }), mk("stop", { WHAT: "alles" }), mk("say", { MSG: "Klaar" })],
    expected: "Start\nKlaar",
    hint: "Het gele 'stop'-blok beëindigt het script meteen. Alles wat eronder staat wordt niet meer uitgevoerd.",
    fix: [flag(), mk("say", { MSG: "Start" }), mk("say", { MSG: "Klaar" })],
    explanation: "Met 'stop alles' of 'stop dit script' springt Scratch meteen uit het script. Verwijder het of zet het pas aan het einde neer."
  },
  {
    id: "verkeerde-volgorde",
    duel: {
      question: "Wat is de fout in dit Scratch-script?",
      options: [
        "De score wordt pas op 0 gezet nádat er 1 bij is opgeteld.",
        "Het getal 0 moet 1 zijn.",
        "Het zeg-blok moet vóór het verander-blok staan."
      ]
    },
    title: "De blokken staan in de verkeerde volgorde",
    emoji: "↕️",
    level: "Gemiddeld",
    intro: "De bedoeling is: begin bij 0, tel er 1 bij op en toon de score. Nu toont de sprite steeds 0. Waar ligt dat aan?",
    broken: [flag(), mk("changevar", { VAR: "score", VAL: "1" }), mk("setvar", { VAR: "score", VAL: "0" }),
      mk("say", {}, { e: { MSG: join("score: ", rep("score")) } })],
    expected: "score: 1",
    hint: "Scratch voert blokken van boven naar beneden uit. Zet 'zet score op 0' vóór 'verander score met 1'.",
    fix: [flag(), mk("setvar", { VAR: "score", VAL: "0" }), mk("changevar", { VAR: "score", VAL: "1" }),
      mk("say", {}, { e: { MSG: join("score: ", rep("score")) } })],
    explanation: "'Zet score op 0' overschrijft de eerdere 1. Begin met het zet-blok en verander daarna de waarde."
  }
];

export function findBug(id) {
  return BUG_HUNT.find((bug) => bug.id === id) || null;
}

export function normalizeOutput(value) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function outputMatches(actual, expected) {
  return normalizeOutput(actual) === normalizeOutput(expected);
}
