/* EasyCodey Scratch — blokdefinities.
   Elk blok heeft een opcode uit Scratch 3, zodat een opgeslagen project ook
   echt op scratch.mit.edu te uploaden is (.sb3). */

export const CATEGORIES = [
  { id: "motion", label: "Beweging", color: "#4c97ff", dark: "#3373cc" },
  { id: "looks", label: "Uiterlijk", color: "#9966ff", dark: "#774dcb" },
  { id: "sound", label: "Geluid", color: "#cf63cf", dark: "#a451a4" },
  { id: "events", label: "Gebeurtenissen", color: "#ffbf00", dark: "#cc9900" },
  { id: "control", label: "Besturing", color: "#ffab19", dark: "#cc8600" },
  { id: "sensing", label: "Sensoren", color: "#5cb1d6", dark: "#438aa8" },
  { id: "operators", label: "Operatoren", color: "#59c059", dark: "#469a46" },
  { id: "variables", label: "Variabelen", color: "#ff8c1a", dark: "#cc6d14" }
];

const slot = (k, n, kind, def = "", options = null) => ({ k, n, kind, def: String(def), options });

export const BLOCKS = {
  /* Gebeurtenissen */
  whenflag: {
    cat: "events", opcode: "event_whenflagclicked", hat: true,
    label: ["wanneer 🟢 wordt aangeklikt"]
  },
  whenkey: {
    cat: "events", opcode: "event_whenkeypressed", hat: true,
    label: ["wanneer", slot("KEY", "KEY_OPTION", "menu", "spatie", ["spatie", "pijl omhoog", "pijl omlaag", "pijl links", "pijl rechts", "a", "b", "spatiebalk"]), "wordt ingedrukt"]
  },
  broadcast: {
    cat: "events", opcode: "event_broadcast",
    label: ["zend", slot("MSG", "BROADCAST_OPTION", "text", "bericht")]
  },
  whenreceive: {
    cat: "events", opcode: "event_whenbroadcastreceived", hat: true,
    label: ["wanneer ik", slot("MSG", "BROADCAST_OPTION", "text", "bericht"), "ontvang"]
  },

  /* Beweging */
  move: {
    cat: "motion", opcode: "motion_movesteps",
    label: ["beweeg", slot("STEPS", "STEPS", "num", 10), "stappen"]
  },
  turnright: {
    cat: "motion", opcode: "motion_turnright",
    label: ["draai", slot("DEGREES", "DEGREES", "num", 15), "graden rechts"]
  },
  turnleft: {
    cat: "motion", opcode: "motion_turnleft",
    label: ["draai", slot("DEGREES", "DEGREES", "num", 15), "graden links"]
  },
  setx: {
    cat: "motion", opcode: "motion_setx",
    label: ["zet x op", slot("X", "X", "num", 0)]
  },
  sety: {
    cat: "motion", opcode: "motion_sety",
    label: ["zet y op", slot("Y", "Y", "num", 0)]
  },
  changey: {
    cat: "motion", opcode: "motion_changeyby",
    label: ["verander y met", slot("Y", "DY", "num", 10)]
  },
  point: {
    cat: "motion", opcode: "motion_pointindirection",
    label: ["richt naar", slot("DIR", "DIRECTION", "num", 90), "graden"]
  },
  goto: {
    cat: "motion", opcode: "motion_goto",
    label: ["ga naar", slot("TO", "TO", "menu", "muis", ["muis", "willekeurige positie"])]
  },
  glide: {
    cat: "motion", opcode: "motion_glidesecstoxy",
    label: ["glij naar x", slot("X", "X", "num", 0), "y", slot("Y", "Y", "num", 0), "in", slot("SEC", "SECS", "num", 1), "seconden"]
  },

  /* Uiterlijk */
  say: {
    cat: "looks", opcode: "looks_say",
    label: ["zeg", slot("MSG", "MESSAGE", "text", "Hallo!")]
  },
  sayfor: {
    cat: "looks", opcode: "looks_sayforsecs",
    label: ["zeg", slot("MSG", "MESSAGE", "text", "Hallo!"), "gedurende", slot("SEC", "SECS", "num", 2), "seconden"]
  },
  think: {
    cat: "looks", opcode: "looks_think",
    label: ["denk", slot("MSG", "MESSAGE", "text", "Hmm...")]
  },
  show: { cat: "looks", opcode: "looks_show", label: ["verschijn"] },
  hide: { cat: "looks", opcode: "looks_hide", label: ["verdwijn"] },
  setcostume: {
    cat: "looks", opcode: "looks_setcostume",
    label: ["kies uiterlijk", slot("COSTUME", "COSTUME", "menu", "E", ["E", "vrolijk", "ster", "hart"])]
  },
  nextcostume: { cat: "looks", opcode: "looks_nextcostume", label: ["volgend uiterlijk"] },
  changesize: {
    cat: "looks", opcode: "looks_changesizeby",
    label: ["verander formaat met", slot("N", "CHANGE", "num", 10)]
  },
  setsize: {
    cat: "looks", opcode: "looks_setsizeto",
    label: ["zet formaat op", slot("N", "SIZE", "num", 100)]
  },

  /* Geluid */
  playsound: {
    cat: "sound", opcode: "sound_play",
    label: ["speel geluid", slot("SOUND", "SOUND_MENU", "menu", "pop", ["pop", "plop", "ping", "meow"])]
  },
  stopallsounds: { cat: "sound", opcode: "sound_stopallsounds", label: ["stop alle geluiden"] },
  setvolume: {
    cat: "sound", opcode: "sound_setvolume",
    label: ["zet volume op", slot("N", "VOLUME", "num", 100)]
  },

  /* Besturing */
  wait: {
    cat: "control", opcode: "control_wait",
    label: ["wacht", slot("SEC", "DURATION", "num", 1), "seconden"]
  },
  repeat: {
    cat: "control", opcode: "control_repeat", sub: "SUBSTACK",
    label: ["herhaal", slot("TIMES", "TIMES", "num", 10)]
  },
  forever: { cat: "control", opcode: "control_forever", sub: "SUBSTACK", label: ["voor altijd"] },
  if: {
    cat: "control", opcode: "control_if", sub: "SUBSTACK",
    label: ["als", slot("COND", "CONDITION", "expr", "x > 0"), "dan"]
  },
  ifelse: {
    cat: "control", opcode: "control_if_else", sub: "SUBSTACK", sub2: "SUBSTACK2",
    label: ["als", slot("COND", "CONDITION", "expr", "x > 0"), "dan"]
  },
  repeatuntil: {
    cat: "control", opcode: "control_repeat_until", sub: "SUBSTACK",
    label: ["herhaal tot", slot("COND", "CONDITION", "expr", "x > 0")]
  },
  stop: {
    cat: "control", opcode: "control_stop",
    label: ["stop", slot("WHAT", "STOP_OPTION", "menu", "alles", ["alles", "dit script"])]
  },

  /* Sensoren */
  keypressed: {
    cat: "sensing", opcode: "sensing_keypressed", reporter: true,
    label: [slot("KEY", "KEY_OPTION", "menu", "spatie", ["spatie", "pijl omhoog", "pijl omlaag", "pijl links", "pijl rechts"]), "ingedrukt?"]
  },
  touching: {
    cat: "sensing", opcode: "sensing_touchingobject", reporter: true,
    label: ["raak", slot("WHAT", "TOUCHINGOBJECTMENU", "menu", "rand", ["rand", "muis"]), "aan"]
  },
  mousex: { cat: "sensing", opcode: "sensing_mousex", reporter: true, label: ["muis x"] },
  mousey: { cat: "sensing", opcode: "sensing_mousey", reporter: true, label: ["muis y"] },
  timer: { cat: "sensing", opcode: "sensing_timer", reporter: true, label: ["tijd sinds start"] },
  random: {
    cat: "sensing", opcode: "operator_random", reporter: true,
    label: ["willekeurig van", slot("FROM", "FROM", "num", 1), "tot", slot("TO", "TO", "num", 10)]
  },

  /* Operatoren */
  add: { cat: "operators", opcode: "operator_add", reporter: true, label: [slot("A", "NUM1", "num", 1), "+", slot("B", "NUM2", "num", 1)] },
  subtract: { cat: "operators", opcode: "operator_subtract", reporter: true, label: [slot("A", "NUM1", "num", 1), "−", slot("B", "NUM2", "num", 1)] },
  multiply: { cat: "operators", opcode: "operator_multiply", reporter: true, label: [slot("A", "NUM1", "num", 1), "×", slot("B", "NUM2", "num", 1)] },
  divide: { cat: "operators", opcode: "operator_divide", reporter: true, label: [slot("A", "NUM1", "num", 1), "÷", slot("B", "NUM2", "num", 1)] },
  equals: { cat: "operators", opcode: "operator_equals", reporter: true, label: [slot("A", "OPERAND1", "text", "1"), "=", slot("B", "OPERAND2", "text", "1")] },
  lt: { cat: "operators", opcode: "operator_lt", reporter: true, label: [slot("A", "OPERAND1", "num", 1), "<", slot("B", "OPERAND2", "num", 1)] },
  gt: { cat: "operators", opcode: "operator_gt", reporter: true, label: [slot("A", "OPERAND1", "num", 1), ">", slot("B", "OPERAND2", "num", 1)] },
  and: { cat: "operators", opcode: "operator_and", reporter: true, label: [slot("A", "OPERAND1", "expr", "x > 0"), "en", slot("B", "OPERAND2", "expr", "x < 100")] },
  or: { cat: "operators", opcode: "operator_or", reporter: true, label: [slot("A", "OPERAND1", "expr", "x > 0"), "of", slot("B", "OPERAND2", "expr", "y > 0")] },
  not: { cat: "operators", opcode: "operator_not", reporter: true, label: ["niet", slot("A", "OPERAND", "expr", "x > 0")] },
  join: { cat: "operators", opcode: "operator_join", reporter: true, label: ["voeg", slot("A", "STRING1", "text", "Hallo"), "en", slot("B", "STRING2", "text", "wereld"), "samen"] },

  /* Variabelen */
  setvar: {
    cat: "variables", opcode: "data_setvariableto",
    label: ["zet", slot("VAR", "VARIABLE", "var", "score"), "op", slot("VAL", "VALUE", "num", 0)]
  },
  changevar: {
    cat: "variables", opcode: "data_changevariableby",
    label: ["verander", slot("VAR", "VARIABLE", "var", "score"), "met", slot("VAL", "VALUE", "num", 1)]
  },
  showvar: {
    cat: "variables", opcode: "data_showvariable",
    label: ["toon", slot("VAR", "VARIABLE", "var", "score")]
  },
  hidevar: {
    cat: "variables", opcode: "data_hidevariable",
    label: ["verberg", slot("VAR", "VARIABLE", "var", "score")]
  }
};

export const SLOT_LIST = Object.values(BLOCKS).flatMap((def) =>
  (def.label || []).filter((part) => part && typeof part === "object" && part.k)
);

export function newBlock(type) {
  const def = BLOCKS[type];
  if (!def) return null;
  const block = { id: `b_${Math.random().toString(36).slice(2, 10)}`, type, v: {}, e: {}, c: [] };
  if (def.sub2) block.c2 = [];
  for (const part of def.label || []) {
    if (part && typeof part === "object" && part.k) block.v[part.k] = part.def;
  }
  return block;
}

export function cloneBlock(block) {
  return JSON.parse(JSON.stringify(block));
}

export function slotsOf(type) {
  return (BLOCKS[type]?.label || []).filter((part) => part && typeof part === "object" && part.k);
}

export function catOf(type) {
  return CATEGORIES.find((c) => c.id === BLOCKS[type]?.cat) || CATEGORIES[0];
}

/* Kleine, veilige expressie-evaluator voor "als"-blokken.
   Ondersteunt getallen, variabelen, x/y/tijd en vergelijkingen. */
export function evalExpr(expr, ctx = {}) {
  const vars = ctx.vars || {};
  const raw = String(expr == null ? "" : expr).trim();
  if (!raw) return true;
  const norm = raw
    .replace(/spatie(?:balk)?/gi, "key('space')")
    .replace(/pijl omhoog/gi, "key('up')")
    .replace(/pijl omlaag/gi, "key('down')")
    .replace(/pijl links/gi, "key('left')")
    .replace(/pijl rechts/gi, "key('right')")
    .replace(/rand/gi, "atEdge")
    .replace(/muis ingedrukt/gi, "mouseDown")
    .replace(/\bwaar\b/gi, "true")
    .replace(/\bonwaar\b/gi, "false")
    .replace(/\ben\b/gi, "&&")
    .replace(/\bof\b/gi, "||")
    .replace(/\bniet\b/gi, "!")
    .replace(/=/g, "===")
    .replace(/([<>])=/g, "$1=");
  if (!/^[\w\s.()\[\]'"+!<>=&|?:,-]+$/.test(norm)) return false;
  const names = {
    x: ctx.x || 0, y: ctx.y || 0, timer: ctx.timer || 0,
    atEdge: Boolean(ctx.atEdge), mouseDown: Boolean(ctx.mouseDown),
    key: (k) => Boolean(ctx.keys?.[k]),
    true: true, false: false
  };
  for (const [name, value] of Object.entries(vars)) {
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) names[name] = Number(value) || 0;
  }
  try {
    // true/false zijn taalwoorden en mogen geen parameternamen zijn.
    const keys = Object.keys(names).filter((name) => name !== "true" && name !== "false");
    // eslint-disable-next-line no-new-func
    const fn = new Function(...keys, `"use strict"; return (${norm});`);
    return Boolean(fn(...keys.map((key) => names[key])));
  } catch {
    return false;
  }
}
