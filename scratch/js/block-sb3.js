/* EasyCodey Scratch — .sb3 (Scratch 3-project) lezen en schrijven.
   Geen externe bibliotheek: een kleine ZIP-schrijver (STORED) en ZIP-lezer,
   plus een vertaling van onze blokken naar Scratch-opcodes. */

import { BLOCKS, newBlock } from "./block-defs.js";

const SPRITE_SVG =
  '<svg version="1.1" width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g><circle cx="24" cy="24" r="21" fill="#ffd43b" stroke="#111" stroke-width="3"/><text x="24" y="33" font-family="Arial" font-size="27" font-weight="bold" text-anchor="middle" fill="#111">E</text></g></svg>';
const SPRITE_MD5 = "638e1d408edb7ff4bd681d4d5ffd9c37";
const BACKDROP_SVG =
  '<svg version="1.1" width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="360" fill="#ffffff"/></svg>';
const BACKDROP_MD5 = "a416bbdcf42506ac7299d5e160413479";

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(data) {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i += 1) c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

const enc = new TextEncoder();
const dec = new TextDecoder();

function zipStored(files) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const file of files) {
    const name = enc.encode(file.name);
    const data = file.data instanceof Uint8Array ? file.data : enc.encode(String(file.data));
    const crc = crc32(data);
    const local = new Uint8Array(30 + name.length + data.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0x21, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, name.length, true);
    lv.setUint16(28, 0, true);
    local.set(name, 30);
    local.set(data, 30 + name.length);
    locals.push(local);

    const central = new Uint8Array(46 + name.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x21, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    central.set(name, 46);
    centrals.push(central);
    offset += local.length;
  }
  const cdSize = centrals.reduce((sum, item) => sum + item.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);
  const total = offset + cdSize + end.length;
  const out = new Uint8Array(total);
  let at = 0;
  for (const item of locals) { out.set(item, at); at += item.length; }
  for (const item of centrals) { out.set(item, at); at += item.length; }
  out.set(end, at);
  return out;
}

async function unzip(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= 0; i -= 1) {
    if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error("Geen geldig Scratch-bestand (zip ontbreekt).");
  const count = view.getUint16(eocd + 10, true);
  let at = view.getUint32(eocd + 16, true);
  const files = new Map();
  for (let i = 0; i < count; i += 1) {
    if (view.getUint32(at, true) !== 0x02014b50) break;
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLen = view.getUint16(at + 28, true);
    const extraLen = view.getUint16(at + 30, true);
    const commentLen = view.getUint16(at + 32, true);
    const localAt = view.getUint32(at + 42, true);
    const name = dec.decode(bytes.subarray(at + 46, at + 46 + nameLen));
    const localNameLen = view.getUint16(localAt + 26, true);
    const localExtraLen = view.getUint16(localAt + 28, true);
    const start = localAt + 30 + localNameLen + localExtraLen;
    let data = bytes.slice(start, start + size);
    if (method === 8) {
      let inflated = null;
      for (const format of ["deflate-raw", "deflate"]) {
        try {
          const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream(format));
          inflated = new Uint8Array(await new Response(stream).arrayBuffer());
          break;
        } catch { /* probeer de andere zlib-variant */ }
      }
      if (inflated) data = inflated;
    }
    files.set(name, data);
    at += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

function variableId(name) {
  return `v_${String(name).replace(/[^A-Za-z0-9_]/g, "_")}`;
}

function serializeBlocks(list, vars) {
  const out = {};
  const known = new Set(Array.isArray(vars) ? vars : []);
  function add(block, parent, top, x, y) {
    const def = BLOCKS[block?.type];
    if (!def) return null;
    const id = String(block.id || `b_${Math.random().toString(36).slice(2, 10)}`).replace(/[^A-Za-z0-9_]/g, "_");
    const entry = {
      id,
      opcode: def.opcode,
      next: null,
      parent: parent || null,
      inputs: {},
      fields: {},
      topLevel: Boolean(top),
      x: x || 0,
      y: y || 0
    };
    for (const part of def.label || []) {
      if (!part || !part.k) continue;
      const nested = block.e?.[part.k];
      if (nested) {
        const childId = add(nested, id, false, 0, 0);
        if (childId) entry.inputs[part.n] = [2, childId];
        continue;
      }
      let value = String(block.v?.[part.k] ?? part.def);
      if (part.kind === "menu") {
        const keyMap = { spatie: "space", spatiebalk: "space", "pijl omhoog": "up arrow", "pijl omlaag": "down arrow", "pijl links": "left arrow", "pijl rechts": "right arrow" };
        const soundMap = { plop: "pop", ping: "pop" };
        const costumeMap = { vrolijk: "E", ster: "E", hart: "E" };
        if (keyMap[value]) value = keyMap[value];
        if (part.n === "SOUND_MENU" && soundMap[value]) value = soundMap[value];
        if (part.n === "COSTUME" && costumeMap[value]) value = costumeMap[value];
        entry.fields[part.n] = [value, null];
      } else if (part.kind === "var") {
        known.add(value);
        entry.fields[part.n] = [value, variableId(value)];
      } else {
        entry.inputs[part.n] = [1, value];
      }
    }
    if (def.sub) {
      const first = addChain(block.c || [], id, false, 0, 0);
      if (first) entry.inputs[def.sub] = [2, first];
    }
    if (def.sub2) {
      const first = addChain(block.c2 || [], id, false, 0, 0);
      if (first) entry.inputs[def.sub2] = [2, first];
    }
    out[id] = entry;
    return id;
  }
  function addChain(items, parent, top, x, y) {
    let first = null;
    let prev = null;
    let yy = y;
    for (const item of items || []) {
      const id = add(item, parent, Boolean(top && !prev), x, yy);
      if (!id) continue;
      if (prev && out[prev]) out[prev].next = id;
      if (!first) first = id;
      prev = id;
      yy += 48;
    }
    return first;
  }
  for (let i = 0; i < list.length; i += 1) addChain([list[i]], null, true, 48, 48 + i * 140);
  return { blocks: out, vars: [...known] };
}

export function buildSb3(model) {
  const { blocks, vars } = serializeBlocks(model.blocks || [], model.vars || []);
  const variables = {};
  for (const name of vars) variables[variableId(name)] = [name, 0];
  const costume = (name, md5ext, assetId, width, height) => ({
    assetId, name, bitmapResolution: 1, md5ext, dataFormat: "svg", rotationCenterX: width / 2, rotationCenterY: height / 2
  });
  const project = {
    targets: [
      {
        isStage: true, name: "Stage", variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {},
        currentCostume: 0,
        costumes: [costume("backdrop1", `${BACKDROP_MD5}.svg`, BACKDROP_MD5, 480, 360)],
        sounds: [], volume: 100, layerOrder: 0
      },
      {
        isStage: false, name: "Sprite1", variables, lists: {}, broadcasts: {}, blocks, comments: {},
        currentCostume: 0,
        costumes: [costume("E", `${SPRITE_MD5}.svg`, SPRITE_MD5, 48, 48)],
        sounds: [], volume: 100, layerOrder: 1, visible: true,
        x: 0, y: 0, size: 100, direction: 90, draggable: false, rotationStyle: "all around"
      }
    ],
    monitors: [],
    extensions: [],
    meta: { semver: "3.0.0", vm: "0.2.0", agent: "EasyCodey block editor" }
  };
  return zipStored([
    { name: "project.json", data: enc.encode(JSON.stringify(project)) },
    { name: `${SPRITE_MD5}.svg`, data: enc.encode(SPRITE_SVG) },
    { name: `${BACKDROP_MD5}.svg`, data: enc.encode(BACKDROP_SVG) }
  ]);
}

const REVERSE = (() => {
  const map = {};
  for (const [type, def] of Object.entries(BLOCKS)) if (!map[def.opcode]) map[def.opcode] = type;
  return map;
})();

const FROM_SCRATCH = {
  space: "spatie", "up arrow": "pijl omhoog", "down arrow": "pijl omlaag",
  "left arrow": "pijl links", "right arrow": "pijl rechts"
};

function parseBlocks(project) {
  const target = project.targets?.find((item) => !item.isStage) || project.targets?.[0];
  const raw = target?.blocks || {};
  function inputId(entry, name) {
    const input = entry?.inputs?.[name];
    if (!Array.isArray(input)) return null;
    return typeof input[1] === "string" ? input[1] : null;
  }
  function inputValue(entry, name) {
    const input = entry?.inputs?.[name];
    if (!Array.isArray(input)) return null;
    const value = input[1];
    if (typeof value === "string" && raw[value]) return parseBlock(raw[value]);
    return value;
  }
  function chain(firstId) {
    const list = [];
    let id = firstId;
    while (id && raw[id] && list.length < 300) {
      const block = parseBlock(raw[id]);
      if (block) list.push(block);
      id = raw[id].next;
    }
    return list;
  }
  function parseBlock(entry) {
    const type = REVERSE[entry?.opcode];
    if (!type) return null;
    const def = BLOCKS[type];
    const block = newBlock(type);
    if (!block) return null;
    for (const part of def.label || []) {
      if (!part || !part.k) continue;
      const value = inputValue(entry, part.n);
      if (value && typeof value === "object" && value.type) {
        block.e[part.k] = value;
      } else if (part.kind === "menu" || part.kind === "var") {
        const rawValue = String(entry.fields?.[part.n]?.[0] ?? part.def);
        block.v[part.k] = part.kind === "menu" ? (FROM_SCRATCH[rawValue] || rawValue) : rawValue;
      } else if (value != null) {
        block.v[part.k] = String(value);
      }
    }
    if (def.sub) block.c = chain(inputId(entry, def.sub));
    if (def.sub2) block.c2 = chain(inputId(entry, def.sub2));
    return block;
  }
  const tops = Object.values(raw)
    .filter((entry) => entry.topLevel)
    .sort((a, b) => (a.y || 0) - (b.y || 0));
  const blocks = [];
  for (const top of tops) blocks.push(...chain(top.id));
  const vars = Object.values(target?.variables || {}).map((item) => String(item[0]));
  return { blocks, vars };
}

export async function readSb3(arrayBuffer) {
  const files = await unzip(new Uint8Array(arrayBuffer));
  const json = files.get("project.json");
  if (!json) throw new Error("Geen project.json in dit Scratch-bestand.");
  const project = JSON.parse(dec.decode(json));
  return parseBlocks(project);
}
