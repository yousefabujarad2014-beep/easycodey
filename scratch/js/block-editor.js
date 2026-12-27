/* EasyCodey Scratch — blokgebaseerde programmeer-ruimte.
   Blokken sleep je uit het palet naar het script. Alles wordt lokaal bewaard
   en je kunt het project downloaden als .sb3 voor scratch.mit.edu. */

import { BLOCKS, CATEGORIES, catOf, cloneBlock, evalExpr, newBlock, slotsOf } from "./block-defs.js";
import { buildSb3, readSb3 } from "./block-sb3.js";

const STORE_PREFIX = "easycodey.scratch.blocks.v1:";
const STAGE_W = 480;
const STAGE_H = 360;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const escapeHtml = (value) =>
  String(value == null ? "" : value).replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

function storageKey(project) {
  return STORE_PREFIX + (project?.id || "__vrij__");
}

function starterModel(project) {
  if (Array.isArray(project?.blocks) && project.blocks.length) {
    return JSON.parse(JSON.stringify({ blocks: project.blocks, vars: project.vars || ["score"] }));
  }
  const hat = newBlock("whenflag");
  const say = newBlock("say");
  say.v.MSG = project ? `Ik ga ${project.title} maken!` : "Hallo van EasyCodey!";
  const move = newBlock("move");
  move.v.STEPS = "25";
  return { blocks: [hat, say, move], vars: ["score"] };
}

function loadModel(project, bugBlocks = null) {
  if (Array.isArray(bugBlocks)) {
    return {
      blocks: JSON.parse(JSON.stringify(bugBlocks)).filter((b) => BLOCKS[b?.type]),
      vars: ["score", "teller", "levens", "x", "y", "size", "richting"]
    };
  }
  try {
    const raw = localStorage.getItem(storageKey(project));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.blocks)) {
        return { blocks: parsed.blocks.filter((b) => BLOCKS[b?.type]), vars: Array.isArray(parsed.vars) ? parsed.vars : [] };
      }
    }
  } catch { /* geen opslag: standaardscript */ }
  return starterModel(project);
}

function findBlock(list, id) {
  for (const block of list || []) {
    if (block.id === id) return block;
    const inC = findBlock(block.c || [], id);
    if (inC) return inC;
    const inC2 = findBlock(block.c2 || [], id);
    if (inC2) return inC2;
  }
  return null;
}

function findList(model, parentId, key) {
  if (!parentId) return model.blocks;
  const parent = findBlock(model.blocks, parentId);
  if (!parent) return model.blocks;
  if (key === "c2") {
    if (!Array.isArray(parent.c2)) parent.c2 = [];
    return parent.c2;
  }
  if (!Array.isArray(parent.c)) parent.c = [];
  return parent.c;
}

function removeBlock(model, id) {
  function walk(list) {
    const index = list.findIndex((item) => item.id === id);
    if (index >= 0) return list.splice(index, 1)[0];
    for (const item of list) {
      const found = walk(item.c || []) || walk(item.c2 || []);
      if (found) return found;
    }
    return null;
  }
  return walk(model.blocks);
}

export function mountBlockEditor(app, { project = null, t = (s) => s, toast = () => {}, bugBlocks = null, compact = false } = {}) {
  if (!app) return false;
  const model = loadModel(project, bugBlocks);
  let activeTarget = { parentId: null, key: "c" };
  let drag = null;
  let running = false;
  let stopFlag = false;
  let keys = {};
  let mouseX = 0;
  let mouseY = 0;
  let mouseDown = false;
  let speech = null;
  let sprite = { x: 0, y: 0, direction: 90, size: 100, visible: true, costume: "E" };
  let canvas = null;
  let ctx2d = null;
  let statusEl = null;
  let runButton = null;
  let stopButton = null;
  let fileInput = null;
  let cleanupKeys = () => {};

  app.innerHTML = `
    <div class="block-editor${compact ? " is-compact" : ""}">
      ${compact ? "" : `<header class="be-hero">
        <div>
          <p class="eyebrow">Scratch-blokken op EasyCodey</p>
          <h1>Bouw met blokken</h1>
          <p>Sleep blokken naar je script, druk op de groene vlag en sla je werk op als Scratch-project.</p>
        </div>
        <div class="be-hero-actions">
          <button class="btn brand" type="button" data-be="run">▶ Uitvoeren</button>
          <button class="btn ghost" type="button" data-be="stop" disabled>⏹ Stop</button>
          <button class="btn ghost" type="button" data-be="save">💾 Opslaan</button>
          <button class="btn ghost" type="button" data-be="download">⬇ Download .sb3</button>
          <button class="btn ghost" type="button" data-be="upload">⬆ Upload .sb3</button>
        </div>
      </header>`}

      ${!compact && project ? `<div class="be-project">
        <span class="be-project-emoji" aria-hidden="true">${escapeHtml(project.emoji || "🧩")}</span>
        <div><strong>${escapeHtml(project.title)}</strong><span>Bouw dit project met blokken. Je eigen script staat hier klaar.</span></div>
        <a class="btn ghost tiny" href="#/idee/${encodeURIComponent(project.id)}">Terug naar project</a>
      </div>` : ""}

      <div class="be-layout">
        <aside class="be-palette" aria-label="Blokkenpalet">
          <p class="be-pane-title">Blokken</p>
          <div class="be-cats" role="tablist" aria-label="Blokcategorieën">
            ${CATEGORIES.map((cat, index) => `<button class="be-cat ${index === 0 ? "is-active" : ""}" type="button" data-cat="${cat.id}" style="--cat:${cat.color}" title="${cat.label}">${cat.label.slice(0, 2)}</button>`).join("")}
          </div>
          <div class="be-palette-list" id="be-palette-list"></div>
          <p class="be-palette-hint">Klik om toe te voegen, sleep om te plaatsen.</p>
        </aside>

        <section class="be-scripts" aria-label="Script">
          <div class="be-scripts-head">
            <p class="be-pane-title">${compact ? "Jouw blokken" : "Mijn script"}</p>
            ${compact ? "" : `<div class="be-script-tools">
              <label class="be-var-field">Variabele <input id="be-new-var" type="text" maxlength="20" placeholder="nieuw" /></label>
              <button class="btn ghost tiny" type="button" data-be="add-var">+</button>
              <button class="link-btn" type="button" data-be="clear">Leegmaken</button>
            </div>`}
          </div>
          ${compact ? "" : `<div class="be-vars" id="be-vars"></div>`}
          <div class="be-script-list" id="be-script-list">
            <p class="be-drop-hint">Sleep hier je eerste blok heen — of klik op een blok in het palet.</p>
          </div>
        </section>

        ${compact ? "" : `<section class="be-stage-area" aria-label="Podium">
          <div class="be-stage-head">
            <p class="be-pane-title">Podium</p>
            <span class="be-status" id="be-status" role="status" aria-live="polite">Klaar</span>
          </div>
          <div class="be-stage-flags">
            <button class="be-flag" type="button" data-be="run" title="Uitvoeren">🟢</button>
            <button class="be-flag" type="button" data-be="stop" title="Stoppen">🛑</button>
            <span>Start en stop je script</span>
          </div>
          <canvas class="be-stage" id="be-stage" width="${STAGE_W}" height="${STAGE_H}" aria-label="Scratch-podium"></canvas>
          <p class="be-stage-note">Download je werk daarna als <strong>.sb3</strong> en upload het op <a href="https://scratch.mit.edu/" target="_blank" rel="noopener">scratch.mit.edu</a> via <em>Bestand → Upload project</em>.</p>
        </section>`}
      </div>
      ${compact ? "" : `<input id="be-file" type="file" accept=".sb3,.zip,application/zip" hidden />`}
    </div>`;

  canvas = document.querySelector("#be-stage");
  ctx2d = canvas?.getContext("2d");
  statusEl = document.querySelector("#be-status");
  runButton = app.querySelector('[data-be="run"]');
  stopButton = app.querySelector('[data-be="stop"]');
  fileInput = document.querySelector("#be-file");
  const paletteList = document.querySelector("#be-palette-list");
  const scriptList = document.querySelector("#be-script-list");
  const varsEl = document.querySelector("#be-vars");

  function save() {
    if (Array.isArray(bugBlocks)) return;
    try {
      localStorage.setItem(storageKey(project), JSON.stringify(model));
      if (statusEl && !running) statusEl.textContent = "Opgeslagen in deze browser";
    } catch { /* zonder opslag werkt het gewoon in deze sessie */ }
  }

  function setStatus(text, kind = "") {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = `be-status ${kind}`.trim();
  }

  function renderPalette(categoryId = CATEGORIES[0].id) {
    const cat = CATEGORIES.find((item) => item.id === categoryId) || CATEGORIES[0];
    paletteList.innerHTML = "";
    for (const [type, def] of Object.entries(BLOCKS)) {
      if (def.cat !== cat.id) continue;
      const el = document.createElement("div");
      el.className = `be-palette-block ${def.reporter ? "is-reporter" : ""} ${def.hat ? "is-hat" : ""}`;
      el.dataset.blockType = type;
      el.style.setProperty("--blk", cat.color);
      el.style.setProperty("--blk-dark", cat.dark);
      el.innerHTML = labelHtml(def, null);
      paletteList.appendChild(el);
    }
  }

  function slotHtml(part, block) {
    const value = block?.v?.[part.k] ?? part.def;
    const attrs = `data-slot="${part.k}"`;
    if (part.kind === "menu") {
      const options = (part.options || []).map((option) =>
        `<option value="${escapeHtml(option)}" ${String(value) === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("");
      return `<select ${attrs}>${options}</select>`;
    }
    if (part.kind === "var") {
      const names = [...new Set([...(model.vars || []), String(value)])];
      const options = names.map((name) =>
        `<option value="${escapeHtml(name)}" ${String(value) === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("");
      return `<select ${attrs}>${options}</select>`;
    }
    const type = part.kind === "num" ? "number" : "text";
    return `<input ${attrs} type="${type}" value="${escapeHtml(value)}" aria-label="${escapeHtml(part.k)}" />`;
  }

  function labelHtml(def, block) {
    return (def.label || []).map((part) => {
      if (!part || typeof part !== "object" || !part.k) return `<span class="be-word">${escapeHtml(part)}</span>`;
      if (block?.e?.[part.k]) {
        return `<span class="be-slot is-filled" data-slot="${part.k}"><span class="be-nested">▣ ${escapeHtml(BLOCKS[block.e[part.k].type]?.cat || "blok")}</span><button class="be-clear-slot" type="button" data-clear-slot="${part.k}" aria-label="Blok verwijderen">×</button></span>`;
      }
      return `<span class="be-slot" data-slot="${part.k}">${slotHtml(part, block)}</span>`;
    }).join("");
  }

  function renderBlockElement(block, parentId = null, key = "c") {
    const def = BLOCKS[block.type];
    if (!def) return null;
    const cat = catOf(block.type);
    const el = document.createElement("div");
    el.className = `be-block ${def.hat ? "is-hat" : ""} ${def.reporter ? "is-reporter" : ""} ${def.sub ? "is-c" : ""}`;
    el.dataset.blockId = block.id;
    el.dataset.parent = parentId || "";
    el.dataset.slotkey = key;
    el.style.setProperty("--blk", cat.color);
    el.style.setProperty("--blk-dark", cat.dark);
    const head = document.createElement("div");
    head.className = "be-block-head";
    head.innerHTML = labelHtml(def, block) + `<button class="be-block-del" type="button" data-be="delete" aria-label="Blok verwijderen">×</button>`;
    el.appendChild(head);
    if (def.sub) {
      const body = document.createElement("div");
      body.className = "be-c-body";
      body.dataset.parent = block.id;
      body.dataset.key = "c";
      renderList(block.c || [], body, block.id, "c");
      el.appendChild(body);
      const foot = document.createElement("div");
      foot.className = "be-c-foot";
      el.appendChild(foot);
    }
    if (def.sub2) {
      const mid = document.createElement("div");
      mid.className = "be-c-else";
      mid.textContent = "anders";
      el.appendChild(mid);
      const body2 = document.createElement("div");
      body2.className = "be-c-body";
      body2.dataset.parent = block.id;
      body2.dataset.key = "c2";
      renderList(block.c2 || [], body2, block.id, "c2");
      el.appendChild(body2);
      const foot2 = document.createElement("div");
      foot2.className = "be-c-foot";
      el.appendChild(foot2);
    }
    return el;
  }

  function renderList(list, container, parentId = null, key = "c") {
    for (const block of list || []) {
      const el = renderBlockElement(block, parentId, key);
      if (el) container.appendChild(el);
    }
  }

  function renderWorkspace() {
    scriptList.innerHTML = "";
    renderList(model.blocks, scriptList);
    if (!model.blocks.length) {
      scriptList.innerHTML = `<p class="be-drop-hint">Sleep hier je eerste blok heen — of klik op een blok in het palet.</p>`;
    }
    if (varsEl) varsEl.innerHTML = (model.vars || []).map((name) =>
      `<span class="be-var-chip">${escapeHtml(name)}</span>`).join("") || `<span class="be-vars-empty">Nog geen variabelen</span>`;
  }

  function draw() {
    if (!ctx2d) return;
    ctx2d.clearRect(0, 0, STAGE_W, STAGE_H);
    ctx2d.fillStyle = "#ffffff";
    ctx2d.fillRect(0, 0, STAGE_W, STAGE_H);
    ctx2d.strokeStyle = "rgba(76, 151, 255, 0.10)";
    ctx2d.lineWidth = 1;
    for (let x = 0; x <= STAGE_W; x += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, STAGE_H); ctx2d.stroke();
    }
    for (let y = 0; y <= STAGE_H; y += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(STAGE_W, y); ctx2d.stroke();
    }
    if (!sprite.visible) return;
    const colors = { E: "#ffd43b", vrolijk: "#ff8a4c", ster: "#7dd3fc", hart: "#ff8aa8" };
    const cx = STAGE_W / 2 + sprite.x;
    const cy = STAGE_H / 2 - sprite.y;
    const radius = 21 * (sprite.size / 100);
    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.rotate((90 - sprite.direction) * Math.PI / 180);
    ctx2d.beginPath();
    ctx2d.arc(0, 0, radius, 0, Math.PI * 2);
    ctx2d.fillStyle = colors[sprite.costume] || colors.E;
    ctx2d.fill();
    ctx2d.lineWidth = Math.max(1.5, 3 * (sprite.size / 100));
    ctx2d.strokeStyle = "#181611";
    ctx2d.stroke();
    ctx2d.rotate(-(90 - sprite.direction) * Math.PI / 180);
    ctx2d.fillStyle = "#181611";
    ctx2d.font = `700 ${Math.max(10, 26 * (sprite.size / 100))}px Arial`;
    ctx2d.textAlign = "center";
    ctx2d.textBaseline = "middle";
    ctx2d.fillText("E", 0, 1);
    ctx2d.restore();
    if (speech?.text) {
      const label = String(speech.text).slice(0, 60);
      ctx2d.font = "600 15px 'Plus Jakarta Sans', sans-serif";
      const width = Math.min(STAGE_W - 20, ctx2d.measureText(label).width + 26);
      const bx = Math.max(8, Math.min(STAGE_W - width - 8, cx - width / 2));
      const by = Math.max(8, cy - radius - 48);
      ctx2d.fillStyle = "#ffffff";
      ctx2d.strokeStyle = "#181611";
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.roundRect(bx, by, width, 36, 12);
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.fillStyle = "#181611";
      ctx2d.textAlign = "left";
      ctx2d.textBaseline = "middle";
      ctx2d.fillText((speech.kind === "think" ? "💭 " : "") + label, bx + 12, by + 18);
    }
  }

  function highlight(id, on) {
    const el = scriptList.querySelector(`[data-block-id="${CSS.escape(id)}"]`);
    if (el) el.classList.toggle("is-running", on);
  }

  function getRaw(block, key) {
    return block?.v?.[key] ?? slotsOf(block?.type).find((slot) => slot.k === key)?.def ?? "";
  }

  function num(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function evalReporter(block, ctx, depth = 0) {
    if (!block || depth > 12) return "";
    const val = (key) => {
      const nested = block.e?.[key];
      return nested ? evalReporter(nested, ctx, depth + 1) : getRaw(block, key);
    };
    switch (block.type) {
      case "add": return num(val("A")) + num(val("B"));
      case "subtract": return num(val("A")) - num(val("B"));
      case "multiply": return num(val("A")) * num(val("B"));
      case "divide": return num(val("B")) === 0 ? 0 : num(val("A")) / num(val("B"));
      case "equals": return String(val("A")) === String(val("B"));
      case "lt": return num(val("A")) < num(val("B"));
      case "gt": return num(val("A")) > num(val("B"));
      case "and": return Boolean(val("A")) && Boolean(val("B"));
      case "or": return Boolean(val("A")) || Boolean(val("B"));
      case "not": return !val("A");
      case "join": return `${val("A")}${val("B")}`;
      case "random": {
        const from = Math.ceil(num(val("FROM"), 1));
        const to = Math.floor(num(val("TO"), 10));
        return from + Math.floor(Math.random() * (to - from + 1));
      }
      case "keypressed": return Boolean(ctx.keys[String(val("KEY")).toLowerCase()]);
      case "touching": {
        const what = String(val("WHAT"));
        if (what === "muis") return Math.abs(ctx.mouseX - sprite.x) < 30 && Math.abs(ctx.mouseY - sprite.y) < 30;
        return Math.abs(sprite.x) >= 240 - sprite.size / 4 || Math.abs(sprite.y) >= 180 - sprite.size / 4;
      }
      case "mousex": return Math.round(ctx.mouseX);
      case "mousey": return Math.round(ctx.mouseY);
      case "timer": return Math.round((Date.now() - ctx.started) / 100) / 10;
      default: return getRaw(block, Object.keys(block.v || {})[0]);
    }
  }

  function valueOf(block, key, ctx) {
    const nested = block.e?.[key];
    if (nested) return evalReporter(nested, ctx);
    return getRaw(block, key);
  }

  function beep(kind = "pop") {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const actx = new AudioCtx();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      const freqs = { pop: 520, plop: 310, ping: 880, meow: 660 };
      osc.frequency.value = freqs[kind] || 520;
      osc.type = kind === "plop" ? "triangle" : "sine";
      gain.gain.setValueAtTime(0.12, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.18);
      osc.connect(gain).connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.2);
      osc.onended = () => actx.close();
    } catch { /* geluid is optioneel */ }
  }

  async function execChain(list, ctx, depth = 0) {
    for (const block of list || []) {
      if (stopFlag || depth > 12 || ctx.steps > 4000) return;
      ctx.steps += 1;
      highlight(block.id, true);
      try { await execBlock(block, ctx, depth); } finally { highlight(block.id, false); }
    }
  }

  async function execBlock(block, ctx, depth) {
    const get = (key) => valueOf(block, key, ctx);
    switch (block.type) {
      case "move": {
        /* Scratch: 90° = rechts, 0° = omhoog, 180° = omlaag, 270° = links. */
        const rad = (90 - sprite.direction) * Math.PI / 180;
        sprite.x = Math.max(-240, Math.min(240, sprite.x + Math.cos(rad) * num(get("STEPS"))));
        sprite.y = Math.max(-180, Math.min(180, sprite.y + Math.sin(rad) * num(get("STEPS"))));
        break;
      }
      case "turnright": sprite.direction = (sprite.direction + num(get("DEGREES"))) % 360; break;
      case "turnleft": sprite.direction = (sprite.direction - num(get("DEGREES")) + 360) % 360; break;
      case "setx": sprite.x = Math.max(-240, Math.min(240, num(get("X")))); break;
      case "sety": sprite.y = Math.max(-180, Math.min(180, num(get("Y")))); break;
      case "changey": sprite.y = Math.max(-180, Math.min(180, sprite.y + num(get("Y")))); break;
      case "point": sprite.direction = num(get("DIR"), 90); break;
      case "goto":
        if (String(get("TO")) === "muis") { sprite.x = ctx.mouseX; sprite.y = ctx.mouseY; }
        else { sprite.x = Math.random() * 460 - 230; sprite.y = Math.random() * 340 - 170; }
        break;
      case "glide": {
        const fromX = sprite.x, fromY = sprite.y;
        const toX = num(get("X")), toY = num(get("Y"));
        const seconds = Math.min(5, Math.max(0.1, num(get("SEC"), 1)));
        const started = Date.now();
        while (Date.now() - started < seconds * 1000 && !stopFlag) {
          const p = (Date.now() - started) / (seconds * 1000);
          sprite.x = fromX + (toX - fromX) * p;
          sprite.y = fromY + (toY - fromY) * p;
          draw();
          await sleep(32);
        }
        sprite.x = toX; sprite.y = toY;
        break;
      }
      case "say": speech = { text: String(get("MSG")), kind: "say" }; break;
      case "sayfor":
        speech = { text: String(get("MSG")), kind: "say" };
        draw();
        await sleep(Math.min(10, Math.max(0, num(get("SEC")))) * 1000);
        break;
      case "think": speech = { text: String(get("MSG")), kind: "think" }; break;
      case "show": sprite.visible = true; break;
      case "hide": sprite.visible = false; break;
      case "setcostume": sprite.costume = String(get("COSTUME")); break;
      case "nextcostume": {
        const names = ["E", "vrolijk", "ster", "hart"];
        sprite.costume = names[(names.indexOf(sprite.costume) + 1) % names.length];
        break;
      }
      case "changesize": sprite.size = Math.max(10, Math.min(300, sprite.size + num(get("N")))); break;
      case "setsize": sprite.size = Math.max(10, Math.min(300, num(get("N"), 100))); break;
      case "playsound": beep(String(get("SOUND"))); break;
      case "stopallsounds": break;
      case "setvolume": break;
      case "wait": await sleep(Math.min(10, Math.max(0, num(get("SEC")))) * 1000); break;
      case "repeat": {
        const times = Math.min(500, Math.max(0, Math.round(num(get("TIMES"), 10))));
        for (let i = 0; i < times && !stopFlag; i += 1) await execChain(block.c || [], ctx, depth + 1);
        break;
      }
      case "forever":
        for (let i = 0; i < 400 && !stopFlag; i += 1) {
          await execChain(block.c || [], ctx, depth + 1);
          await sleep(16);
        }
        break;
      case "repeatuntil": {
        for (let i = 0; i < 400 && !stopFlag; i += 1) {
          if (evalExpr(get("COND"), { ...ctx, x: sprite.x, y: sprite.y, vars: ctx.vars })) break;
          await execChain(block.c || [], ctx, depth + 1);
          await sleep(16);
        }
        break;
      }
      case "if":
        if (evalExpr(get("COND"), { ...ctx, x: sprite.x, y: sprite.y, vars: ctx.vars })) {
          await execChain(block.c || [], ctx, depth + 1);
        }
        break;
      case "ifelse":
        if (evalExpr(get("COND"), { ...ctx, x: sprite.x, y: sprite.y, vars: ctx.vars })) {
          await execChain(block.c || [], ctx, depth + 1);
        } else {
          await execChain(block.c2 || [], ctx, depth + 1);
        }
        break;
      case "stop": stopFlag = true; break;
      case "broadcast": {
        const msg = String(get("MSG"));
        for (const other of model.blocks) {
          if (other.type === "whenreceive" && String(getRaw(other, "MSG")) === msg) {
            await execChain([other], ctx, depth + 1);
          }
        }
        break;
      }
      case "setvar": ctx.vars[String(get("VAR"))] = num(get("VAL")); break;
      case "changevar": {
        const name = String(get("VAR"));
        ctx.vars[name] = num(ctx.vars[name]) + num(get("VAL"));
        break;
      }
      case "showvar": case "hidevar": break;
      default: break;
    }
    draw();
    renderVars(ctx.vars);
  }

  function renderVars(vars) {
    if (!varsEl) return;
    varsEl.innerHTML = (model.vars || []).map((name) => {
      const value = vars?.[name] ?? 0;
      return `<span class="be-var-chip">${escapeHtml(name)} <strong>${escapeHtml(value)}</strong></span>`;
    }).join("") || `<span class="be-vars-empty">Nog geen variabelen</span>`;
  }

  async function run() {
    if (running) return;
    running = true;
    stopFlag = false;
    keys = {};
    speech = null;
    sprite = { x: 0, y: 0, direction: 90, size: 100, visible: true, costume: "E" };
    if (runButton) runButton.disabled = true;
    if (stopButton) stopButton.disabled = false;
    setStatus("Script loopt…", "busy");
    const onDown = (event) => {
      const map = { " ": "spatie", arrowup: "pijl omhoog", arrowdown: "pijl omlaag", arrowleft: "pijl links", arrowright: "pijl rechts" };
      const key = map[event.key] || String(event.key).toLowerCase();
      keys[key] = true;
    };
    const onUp = (event) => {
      const map = { " ": "spatie", arrowup: "pijl omhoog", arrowdown: "pijl omlaag", arrowleft: "pijl links", arrowright: "pijl rechts" };
      keys[map[event.key] || String(event.key).toLowerCase()] = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    cleanupKeys = () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
    const ctx = {
      keys,
      get mouseX() { return mouseX; },
      get mouseY() { return mouseY; },
      get mouseDown() { return mouseDown; },
      vars: {}, steps: 0, started: Date.now()
    };
    try {
      /* Groepeer de platte blokkenlijst per beginblok: elk beginblok start
         een script en alle blokken eronder horen bij diezelfde keten. */
      const scripts = [];
      for (const block of model.blocks) {
        if (BLOCKS[block.type]?.hat || !scripts.length) scripts.push([block]);
        else scripts[scripts.length - 1].push(block);
      }
      for (const script of scripts) {
        if (stopFlag) break;
        await execChain(script, ctx);
      }
      setStatus(stopFlag ? "Gestopt." : "Klaar.");
    } catch (error) {
      setStatus("Fout in je script: " + (error?.message || "onbekend"), "error");
    } finally {
      running = false;
      cleanupKeys();
      cleanupKeys = () => {};
      if (runButton) runButton.disabled = false;
      if (stopButton) stopButton.disabled = true;
      draw();
    }
  }

  function stop() {
    stopFlag = true;
    setStatus("Gestopt.");
  }

  function download() {
    try {
      const bytes = buildSb3(model);
      const blob = new Blob([bytes], { type: "application/zip" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${(project?.id || "easycodey-blokken").replace(/[^a-z0-9-]/gi, "-")}.sb3`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Scratch-project gedownload. Upload het op scratch.mit.edu via Bestand → Upload project.");
    } catch (error) {
      toast("Downloaden lukte niet: " + (error?.message || "onbekende fout"));
    }
  }

  function addBlock(type, target = activeTarget) {
    const block = newBlock(type);
    if (!block) return;
    findList(model, target.parentId, target.key).push(block);
    renderWorkspace();
    save();
  }

  /* ------------------------------ slepen ------------------------------ */
  function startDrag(event, source, block, node) {
    if (event.button !== 0 && event.pointerType !== "touch") return;
    if (event.target.closest("input, select, button, a")) return;
    drag = {
      source, block, node,
      startX: event.clientX, startY: event.clientY,
      moved: false,
      ghost: null
    };
    window.addEventListener("pointermove", onDragMove);
    window.addEventListener("pointerup", onDragEnd, { once: true });
  }

  function onDragMove(event) {
    if (!drag) return;
    const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
    if (!drag.moved && distance < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      const def = BLOCKS[drag.block.type];
      const cat = catOf(drag.block.type);
      const ghost = document.createElement("div");
      ghost.className = "be-ghost";
      ghost.style.setProperty("--blk", cat.color);
      ghost.style.setProperty("--blk-dark", cat.dark);
      ghost.innerHTML = `<span>${escapeHtml(def.label.filter((part) => typeof part === "string")[0] || def.opcode)}</span>`;
      document.body.appendChild(ghost);
      drag.ghost = ghost;
    }
    drag.ghost.style.left = `${event.clientX + 12}px`;
    drag.ghost.style.top = `${event.clientY + 8}px`;
  }

  function resolveDrop(target) {
    if (!target || !app.contains(target)) return null;
    const slot = target.closest(".be-slot");
    if (slot && BLOCKS[drag.block.type]?.reporter) {
      const hostEl = slot.closest(".be-block");
      const host = hostEl ? findBlock(model.blocks, hostEl.dataset.blockId) : null;
      if (host) return { slot: true, host, key: slot.dataset.slot };
      return null;
    }
    const body = target.closest(".be-c-body");
    if (body) {
      const list = findList(model, body.dataset.parent, body.dataset.key);
      return { parentId: body.dataset.parent, key: body.dataset.key, index: list.length };
    }
    const blockEl = target.closest(".be-block");
    if (blockEl) {
      const parentId = blockEl.dataset.parent || null;
      const key = blockEl.dataset.slotkey || "c";
      const list = findList(model, parentId, key);
      const index = list.findIndex((item) => item.id === blockEl.dataset.blockId);
      return { parentId, key, index: Math.max(0, index) };
    }
    if (target.closest(".be-script-list") || target.closest(".be-scripts")) {
      return { parentId: null, key: "c", index: model.blocks.length };
    }
    return null;
  }

  function onDragEnd(event) {
    window.removeEventListener("pointermove", onDragMove);
    if (!drag) return;
    const current = drag;
    drag = null;
    current.ghost?.remove();
    if (!current.moved) {
      if (current.source === "palette") addBlock(current.block.type);
      else {
        scriptList.querySelectorAll(".be-block.is-selected").forEach((el) => el.classList.remove("is-selected"));
        current.node?.classList.add("is-selected");
        const isC = Boolean(BLOCKS[current.block.type]?.sub);
        activeTarget = isC ? { parentId: current.block.id, key: "c" } : { parentId: current.node?.dataset.parent || null, key: current.node?.dataset.slotkey || "c" };
      }
      return;
    }
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const info = resolveDrop(target);
    if (!info) return;
    if (info.slot) {
      if (current.source !== "palette") removeBlock(model, current.block.id);
      info.host.e[info.key] = current.block;
    } else {
      let origin = null;
      if (current.source === "workspace") {
        const parentId = current.node?.dataset.parent || null;
        const key = current.node?.dataset.slotkey || "c";
        const list = findList(model, parentId, key);
        const index = list.findIndex((item) => item.id === current.block.id);
        origin = { parentId, key, index };
      }
      if (origin) {
        const list = findList(model, origin.parentId, origin.key);
        list.splice(origin.index, 1);
        if (info.parentId === origin.parentId && info.key === origin.key && info.index > origin.index) info.index -= 1;
      }
      const destination = findList(model, info.parentId, info.key);
      destination.splice(Math.min(info.index, destination.length), 0, current.block);
    }
    renderWorkspace();
    save();
  }

  /* ------------------------------ events ------------------------------ */
  app.addEventListener("click", (event) => {
    const cat = event.target.closest(".be-cat");
    if (cat) {
      app.querySelectorAll(".be-cat").forEach((item) => item.classList.toggle("is-active", item === cat));
      renderPalette(cat.dataset.cat);
      return;
    }
    const del = event.target.closest('[data-be="delete"]');
    if (del) {
      const el = del.closest(".be-block");
      if (el) {
        removeBlock(model, el.dataset.blockId);
        renderWorkspace();
        save();
      }
      return;
    }
    const clearSlot = event.target.closest("[data-clear-slot]");
    if (clearSlot) {
      const host = clearSlot.closest(".be-block");
      const block = host ? findBlock(model.blocks, host.dataset.blockId) : null;
      if (block) { delete block.e[clearSlot.dataset.clearSlot]; renderWorkspace(); save(); }
      return;
    }
    if (event.target.closest('[data-be="run"]')) { run(); return; }
    if (event.target.closest('[data-be="stop"]')) { stop(); return; }
    if (event.target.closest('[data-be="save"]')) { save(); toast("Je blokken zijn opgeslagen in deze browser."); return; }
    if (event.target.closest('[data-be="download"]')) { download(); return; }
    if (event.target.closest('[data-be="upload"]')) { fileInput?.click(); return; }
    if (event.target.closest('[data-be="add-var"]')) {
      const input = document.querySelector("#be-new-var");
      const name = (input?.value || "").trim().slice(0, 20);
      if (!name) return;
      if (!model.vars.includes(name)) model.vars.push(name);
      input.value = "";
      renderWorkspace();
      save();
      return;
    }
    if (event.target.closest('[data-be="clear"]')) {
      if (!model.blocks.length || window.confirm("Alle blokken wissen?")) {
        model.blocks = [];
        renderWorkspace();
        save();
      }
    }
  });

  app.addEventListener("input", (event) => {
    const field = event.target.closest(".be-slot input, .be-slot select");
    if (!field) return;
    const host = field.closest(".be-block");
    const block = host ? findBlock(model.blocks, host.dataset.blockId) : null;
    if (!block) return;
    block.v[field.dataset.slot] = field.value;
    save();
  });
  app.addEventListener("change", (event) => {
    const field = event.target.closest(".be-slot input, .be-slot select");
    if (!field) return;
    const host = field.closest(".be-block");
    const block = host ? findBlock(model.blocks, host.dataset.blockId) : null;
    if (!block) return;
    block.v[field.dataset.slot] = field.value;
    renderWorkspace();
    save();
  });

  app.addEventListener("pointerdown", (event) => {
    const paletteBlock = event.target.closest(".be-palette-block");
    if (paletteBlock) {
      const block = newBlock(paletteBlock.dataset.blockType);
      if (block) startDrag(event, "palette", block, paletteBlock);
      return;
    }
    const workspaceBlock = event.target.closest(".be-block");
    if (workspaceBlock && !event.target.closest(".be-slot")) {
      const block = findBlock(model.blocks, workspaceBlock.dataset.blockId);
      if (block) {
        event.preventDefault();
        startDrag(event, "workspace", block, workspaceBlock);
      }
    }
  });

  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      const loaded = await readSb3(await file.arrayBuffer());
      if (!loaded.blocks.length) throw new Error("Geen blokken gevonden.");
      model.blocks = loaded.blocks;
      if (loaded.vars.length) model.vars = [...new Set([...model.vars, ...loaded.vars])];
      renderWorkspace();
      save();
      toast("Scratch-project geladen. Je kunt het nu aanpassen en opnieuw opslaan.");
    } catch (error) {
      toast("Laden lukte niet: " + (error?.message || "onbekende fout"));
    } finally {
      fileInput.value = "";
    }
  });

  canvas?.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = (event.clientX - rect.left) * (STAGE_W / rect.width) - STAGE_W / 2;
    mouseY = STAGE_H / 2 - (event.clientY - rect.top) * (STAGE_H / rect.height);
  });
  canvas?.addEventListener("pointerdown", () => { mouseDown = true; });
  const onMouseUp = () => { mouseDown = false; };
  window.addEventListener("pointerup", onMouseUp);

  renderPalette();
  renderWorkspace();
  renderVars({});
  draw();
  return {
    getBlocks: () => JSON.parse(JSON.stringify(model.blocks)),
    setBlocks: (blocks) => {
      model.blocks = JSON.parse(JSON.stringify(blocks || [])).filter((b) => BLOCKS[b?.type]);
      renderWorkspace();
    },
    destroy: () => {
      cleanupKeys();
      window.removeEventListener("pointerup", onMouseUp);
    }
  };
}
