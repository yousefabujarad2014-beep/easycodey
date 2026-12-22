/* EasyCodey Scratch — voert blokscripts uit voor de bug-jacht en tekent ze
    als leesbare Scratch-blokken. Deterministisch: geen echte wachttijden of
   willekeur, zodat de verwachte uitvoer altijd klopt. */

import { BLOCKS, catOf, evalExpr } from "./block-defs.js";

const esc = (value) =>
  String(value == null ? "" : value).replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

const num = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

function rawValue(block, key) {
  return String(block?.v?.[key] ?? "");
}

function valueOf(block, key, ctx) {
  const nested = block?.e?.[key];
  if (nested) return evalReporter(nested, ctx);
  const raw = rawValue(block, key);
  /* Alleen waarde-velden mogen een variabelenaam bevatten; de naam van het
     doelblok (VAR) moet altijd als gewone tekst blijven. */
  if (["VAL", "A", "B", "X", "Y", "DY", "STEPS", "N", "DIR", "COND"].includes(key)
    && Object.prototype.hasOwnProperty.call(ctx.vars, raw)) return ctx.vars[raw];
  return raw;
}

function evalReporter(block, ctx) {
  if (!block) return "";
  if (block.type === "varrep") {
    const name = String(block.v?.NAME || "");
    if (name === "x") return Math.round(ctx.sprite.x);
    if (name === "y") return Math.round(ctx.sprite.y);
    if (name === "size") return Math.round(ctx.sprite.size);
    if (name === "richting") return Math.round(ctx.sprite.direction);
    if (name === "uiterlijk") return ctx.sprite.costume;
    return ctx.vars[name] ?? 0;
  }
  const get = (key) => valueOf(block, key, ctx);
  switch (block.type) {
    case "join": return `${get("A")}${get("B")}`;
    case "add": return num(get("A")) + num(get("B"));
    case "subtract": return num(get("A")) - num(get("B"));
    case "multiply": return num(get("A")) * num(get("B"));
    case "divide": return num(get("B")) === 0 ? 0 : num(get("A")) / num(get("B"));
    case "equals": return String(get("A")) === String(get("B"));
    case "lt": return num(get("A")) < num(get("B"));
    case "gt": return num(get("A")) > num(get("B"));
    case "and": return Boolean(get("A")) && Boolean(get("B"));
    case "or": return Boolean(get("A")) || Boolean(get("B"));
    case "not": return !Boolean(get("A"));
    case "random": {
      const from = Math.round(num(get("FROM"), 1));
      const to = Math.round(num(get("TO"), 10));
      return from + (to - from) / 2;
    }
    case "mousex": return ctx.mouseX;
    case "mousey": return ctx.mouseY;
    case "timer": return 0;
    default: return rawValue(block, Object.keys(block.v || {})[0]);
  }
}

export async function runBugBlocks(blocks) {
  const lines = [];
  const ctx = {
    vars: {},
    keys: {},
    mouseX: 0,
    mouseY: 0,
    mouseDown: false,
    sprite: { x: 0, y: 0, direction: 90, size: 100, visible: true, costume: "E" },
    steps: 0,
    started: Date.now()
  };
  let stopped = false;
  let error = "";

  const condition = (block) => {
    const raw = String(block?.e?.COND ? evalReporter(block.e.COND, ctx) : rawValue(block, "COND"));
    return evalExpr(raw, { ...ctx, x: ctx.sprite.x, y: ctx.sprite.y, vars: ctx.vars });
  };

  async function execChain(list, depth = 0) {
    for (const block of list || []) {
      if (!block || stopped || depth > 10 || ctx.steps > 4000) return;
      ctx.steps += 1;
      await execBlock(block, depth);
    }
  }

  async function execBlock(block, depth) {
    const get = (key) => valueOf(block, key, ctx);
    const sprite = ctx.sprite;
    switch (block.type) {
      case "whenflag": case "whenkey": case "whenreceive":
      case "showvar": case "hidevar": case "stopallsounds": case "setvolume":
      case "playsound": case "wait": case "glide":
        break;
      case "say": case "sayfor": case "think":
        lines.push(String(get("MSG")));
        break;
      case "setvar":
        ctx.vars[String(get("VAR"))] = num(get("VAL"));
        break;
      case "changevar": {
        const name = String(get("VAR"));
        ctx.vars[name] = num(ctx.vars[name]) + num(get("VAL"));
        break;
      }
      case "repeat": {
        const times = Math.min(200, Math.max(0, Math.round(num(get("TIMES"), 10))));
        for (let i = 0; i < times && !stopped; i += 1) await execChain(block.c || [], depth + 1);
        break;
      }
      case "repeatuntil": {
        for (let i = 0; i < 200 && !stopped; i += 1) {
          if (condition(block)) break;
          await execChain(block.c || [], depth + 1);
        }
        break;
      }
      case "forever":
        for (let i = 0; i < 200 && !stopped; i += 1) await execChain(block.c || [], depth + 1);
        break;
      case "if":
        if (condition(block)) await execChain(block.c || [], depth + 1);
        break;
      case "ifelse":
        if (condition(block)) await execChain(block.c || [], depth + 1);
        else await execChain(block.c2 || [], depth + 1);
        break;
      case "stop":
        stopped = true;
        break;
      case "move": {
        const rad = (90 - sprite.direction) * Math.PI / 180;
        sprite.x = Math.max(-240, Math.min(240, sprite.x + Math.cos(rad) * num(get("STEPS"))));
        sprite.y = Math.max(-180, Math.min(180, sprite.y + Math.sin(rad) * num(get("STEPS"))));
        break;
      }
      case "turnright": sprite.direction = (sprite.direction + num(get("DEGREES"))) % 360; break;
      case "turnleft": sprite.direction = (sprite.direction - num(get("DEGREES")) + 360) % 360; break;
      case "point": sprite.direction = num(get("DIR"), 90); break;
      case "setx": sprite.x = Math.max(-240, Math.min(240, num(get("X")))); break;
      case "sety": sprite.y = Math.max(-180, Math.min(180, num(get("Y")))); break;
      case "changey": sprite.y = Math.max(-180, Math.min(180, sprite.y + num(get("Y")))); break;
      case "goto":
        if (String(get("TO")) === "muis") { sprite.x = ctx.mouseX; sprite.y = ctx.mouseY; }
        else { sprite.x = 100; sprite.y = 50; }
        break;
      case "changesize": sprite.size = Math.max(10, Math.min(300, sprite.size + num(get("N")))); break;
      case "setsize": sprite.size = Math.max(10, Math.min(300, num(get("N"), 100))); break;
      case "nextcostume": {
        const names = ["E", "vrolijk", "ster", "hart"];
        sprite.costume = names[(names.indexOf(sprite.costume) + 1) % names.length];
        break;
      }
      case "setcostume": sprite.costume = String(get("COSTUME")); break;
      case "show": sprite.visible = true; break;
      case "hide": sprite.visible = false; break;
      case "broadcast": {
        for (const other of blocks || []) {
          if (other.type === "whenreceive" && rawValue(other, "MSG") === String(get("MSG"))) {
            await execChain([other], depth + 1);
          }
        }
        break;
      }
      default: break;
    }
  }

  try {
    const scripts = [];
    for (const block of blocks || []) {
      if (BLOCKS[block.type]?.hat || !scripts.length) scripts.push([block]);
      else scripts[scripts.length - 1].push(block);
    }
    for (const script of scripts) {
      if (stopped) break;
      await execChain(script);
    }
  } catch (err) {
    error = String(err?.message || err || "Onbekende fout");
  }
  return {
    output: lines.join("\n"),
    vars: { ...ctx.vars },
    sprite: { ...ctx.sprite },
    error
  };
}

function reporterText(block) {
  if (block.type === "varrep") return String(block.v?.NAME || "variabele");
  const label = BLOCKS[block.type]?.label || [];
  return label.map((part) => {
    if (!part || typeof part !== "object" || !part.k) return String(part ?? "");
    const nested = block.e?.[part.k];
    return nested ? reporterText(nested) : String(block.v?.[part.k] ?? part.def);
  }).join(" ").trim();
}

function slotHtml(part, block) {
  const nested = block?.e?.[part.k];
  if (nested) {
    const cat = nested.type === "varrep"
      ? { color: "#ff8c1a", dark: "#cc6d14" }
      : catOf(nested.type);
    return `<span class="be-slot"><span class="bg-rep" style="--blk:${cat.color};--blk-dark:${cat.dark}">${esc(reporterText(nested))}</span></span>`;
  }
  return `<span class="be-slot"><span class="bg-val">${esc(block?.v?.[part.k] ?? part.def)}</span></span>`;
}

function blockHtml(block) {
  const def = BLOCKS[block.type];
  if (!def) return "";
  const cat = catOf(block.type);
  const head = (def.label || []).map((part) => {
    if (!part || typeof part !== "object" || !part.k) return `<span class="be-word">${esc(part)}</span>`;
    return slotHtml(part, block);
  }).join("");
  const style = `--blk:${cat.color};--blk-dark:${cat.dark}`;
  let html = `<div class="be-block ${def.hat ? "is-hat" : ""} ${def.reporter ? "is-reporter" : ""} ${def.sub ? "is-c" : ""}" style="${style}">
    <div class="be-block-head">${head}</div>`;
  if (def.sub) {
    html += `<div class="be-c-body">${(block.c || []).map(blockHtml).join("")}</div><div class="be-c-foot"></div>`;
  }
  if (def.sub2) {
    html += `<div class="be-c-else">anders</div>
      <div class="be-c-body">${(block.c2 || []).map(blockHtml).join("")}</div><div class="be-c-foot"></div>`;
  }
  return `${html}</div>`;
}

export function renderBugBlocks(blocks) {
  return `<div class="bg-script">${(blocks || []).map(blockHtml).join("")}</div>`;
}
