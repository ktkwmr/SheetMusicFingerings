// Fingering diagrams (recorder, saxophone) under the notes of the score.
//
// The fingerings come from fingerings.json (a copy of docs/fingerings.json made by scripts/build-pages.mjs),
// keyed by the MIDI number of the WRITTEN pitch (C4 = 60). Nothing here knows a fingering by itself.
//
// How a diagram gets its place: the note name is a lyric (note-names.mjs), and addSlots adds more lyric
// lines under it, a marker and blanks as tall as a diagram, so the score display (OSMD) keeps the
// room free between the lines of music. After osmd.render(), drawFingerings replaces each marker with
// the diagram, centered under the notehead. The markers never leave the screen (not in saved MusicXML).
//
// The tables, chartOf, describe need no DOM; the rest uses the browser's DOM.

const NS = "http://www.w3.org/2000/svg";

// The holes and keys a chart may use (tests check fingerings.json against them)
export const HOLES = ["0", "1", "2", "3", "4", "5", "6", "7"];
export const HOLE_STATES = ["closed", "half", "pinch"];
export const KEYS = ["octave", "L1", "L2", "L3", "R1", "R2", "R3", "Gs", "lowCs", "lowB", "lowBb", "Eb", "lowC",
  "sideBb", "sideC", "highE", "sideFs", "highFs", "palmD", "palmEb", "palmF", "frontF", "bis"];

export const instrumentOf = (data, id) => data.instruments.find((x) => x.id === id) || data.instruments[0];
// The fingering systems of an instrument ("baroque", "german" / "standard"); an unknown one gives the first
export const systemOf = (inst, system) => (inst.charts[system] ? system : Object.keys(inst.charts)[0]);
export const chartOf = (data, inst, system) => data.charts[inst.charts[systemOf(inst, system)]];
// All the ways to play a note: the usual fingering first, then the alternates ([] when the note is out of range)
export function fingeringsOf(chart, midi) {
  const n = chart.notes[midi];
  return n ? [n, ...(n.alternates || []).map((a) => (chart.kind === "sax" ? { keys: a } : { holes: a }))] : [];
}
// The chart with the player's choices, { MIDI number: which of fingeringsOf }
export function withChoices(chart, choices) {
  const notes = Object.assign({}, chart.notes);
  for (const midi in choices || {}) {
    const f = fingeringsOf(chart, midi)[choices[midi]];
    if (f && f !== notes[midi]) notes[midi] = Object.assign({}, notes[midi], { holes: undefined, keys: undefined, bell: undefined }, f);
  }
  return Object.assign({}, chart, { notes: notes });
}

// ---------- The fingering in words (for screen readers, and anyone who cannot tell the picture) ----------
const WORDS = {
  en: {
    left: "left hand", right: "right hand", thumb: "thumb", pinch: "thumb slightly open", half: "half", bell: "close the end of the recorder",
    open: "all open", none: "outside the range of the instrument", dot: " ", sep: ", ", colon: ": ",
    octave: "octave key", Gs: "G♯ key", lowCs: "low C♯ key", lowB: "low B key", lowBb: "low B♭ key", Eb: "E♭ key", lowC: "low C key",
    sideBb: "side B♭ key", sideC: "side C key", highE: "high E key", sideFs: "side F♯ key", highFs: "high F♯ key",
    palmD: "palm D key", palmEb: "palm E♭ key", palmF: "palm F key", frontF: "front F key", bis: "bis key",
  },
  ja: {
    left: "左手", right: "右手", thumb: "親指", pinch: "親指を少しあける", half: "半分", bell: "足部管の先をふさぐ",
    open: "すべて離す", none: "楽器の音域の外", dot: "・", sep: "、", colon: "：",
    octave: "オクターブキー", Gs: "G♯キー", lowCs: "低いC♯キー", lowB: "低いBキー", lowBb: "低いB♭キー", Eb: "E♭キー", lowC: "低いCキー",
    sideBb: "サイドB♭キー", sideC: "サイドCキー", highE: "高いEキー", sideFs: "サイドF♯キー", highFs: "高いF♯キー",
    palmD: "パームDキー", palmEb: "パームE♭キー", palmF: "パームFキー", frontF: "フロントFキー", bis: "ビスキー",
  },
};
export function describe(kind, f, lang) {
  const w = WORDS[lang] || WORDS.en, out = [];
  if (!f) return w.none;
  const hand = (name, list) => { if (list.length) out.push(name + " " + list.join(w.dot)); };
  if (kind === "recorder") {
    const word = (h) => (h === "0" ? (f.holes[h] === "pinch" ? w.pinch : w.thumb) : h + (f.holes[h] === "half" ? "(" + w.half + ")" : ""));
    const used = HOLES.filter((h) => f.holes[h]);
    hand(w.left, used.filter((h) => +h <= 3).map(word));
    hand(w.right, used.filter((h) => +h > 3).map(word));
    if (f.bell === "closed") out.push(w.bell);
  } else {
    const main = (side) => f.keys.filter((k) => new RegExp("^" + side + "[123]$").test(k)).map((k) => k[1]);
    hand(w.left, main("L"));
    hand(w.right, main("R"));
    f.keys.filter((k) => w[k]).forEach((k) => out.push(w[k]));
  }
  return out.join(w.sep) || w.open;
}

// ---------- The diagram ----------
// Drawn around x = 0 (the finger holes / main keys, put under the notehead), y = 0–100.
// EXTENT: how far it reaches to the left and right
export const EXTENT = { recorder: [-18.4, 9.6], sax: [-20.6, 15.6] };
const GRAY = "#aeb4bd";
function el(name, attrs, parent) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
// Filled = closed / pressed, white = open, left half filled = partly open: never told by color alone
function dot(g, x, y, r, s, c) {
  el("circle", { cx: x, cy: y, r: r, fill: s === "closed" ? c : "#fff", stroke: c, "stroke-width": 1.3 }, g);
  if (s === "half" || s === "pinch") el("path", { d: `M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}Z`, fill: c }, g);
}
function key(g, x, y, w, h, on, c) {
  el("rect", { x: x, y: y, width: w, height: h, rx: Math.min(w, h) / 2, fill: on ? c : "#fff", stroke: c, "stroke-width": 1.1 }, g);
}
function recorder(g, f, c) {
  el("rect", { x: -9, y: 0.6, width: 18, height: 98.8, rx: 9, fill: "#fff", stroke: GRAY, "stroke-width": 0.9 }, g);
  dot(g, -14, 10, 3.7, f.holes[0], c);
  [10, 22, 34, 50, 62].forEach((y, i) => dot(g, 0, y, 4.7, f.holes[i + 1], c));
  // Double holes: "half" closes only one of the two
  [[6, 75], [7, 87]].forEach(function ([h, y]) {
    dot(g, -2.8, y, 3.2, f.holes[h] ? "closed" : "", c);
    dot(g, 4.4, y, 2.3, f.holes[h] === "closed" ? "closed" : "", c);
  });
  if (f.bell === "closed") el("rect", { x: -7, y: 94.6, width: 14, height: 5, rx: 1.5, fill: c }, g);
}
// The extra keys, told apart by their place, as on the instrument: left = octave and palm keys, right = side
// keys, next to the line between the hands = left little finger, bottom = right little finger.
// A group is drawn only when one of its keys is pressed, with the others of the group in white, so that
// "the upper one of three" can be read at a small size.
const GROUPS = [
  [["palmD", -15.6, 17.6, 6.4, 6.6], ["palmEb", -15.6, 25.4, 6.4, 6.6], ["palmF", -15.6, 33.2, 6.4, 6.6]],
  [["highE", 8.6, 40, 6.4, 8.6], ["sideC", 8.6, 50, 6.4, 8.6], ["sideBb", 8.6, 60, 6.4, 8.6]],
  [["highFs", 8.6, 71.4, 6.4, 6.4], ["sideFs", 8.6, 79.4, 6.4, 6.4]],
  [["Gs", -20, 41.6, 13, 5], ["lowCs", -20, 47.8, 6, 6], ["lowB", -13, 47.8, 6, 6], ["lowBb", -20, 55, 13, 5]],
  [["Eb", -7, 87.4, 14, 5], ["lowC", -7, 94.2, 14, 5]],
  [["frontF", -4.5, 0.6, 9, 3.6]],
  [["bis", 6, 13.8, 5.4, 5.4]],
];
function sax(g, f, c) {
  const on = new Set(f.keys);
  key(g, -14.6, 3.8, 5.6, 12, on.has("octave"), c);
  ["L1", "L2", "L3"].forEach((k, i) => dot(g, 0, 10.4 + i * 12.4, 5, on.has(k) ? "closed" : "", c));
  el("line", { x1: -4.8, x2: 6, y1: 44.4, y2: 44.4, stroke: c, "stroke-width": 1.3 }, g);
  ["R1", "R2", "R3"].forEach((k, i) => dot(g, 0, 54.4 + i * 12.4, 5, on.has(k) ? "closed" : "", c));
  for (const group of GROUPS) if (group.some((k) => on.has(k[0]))) group.forEach(([k, x, y, w, h]) => key(g, x, y, w, h, on.has(k), c));
}
// kind: "recorder" / "sax" · f: a fingering of the chart (undefined: the note is out of range, "!")
// outText: words under the "!", one per line
export function diagram(kind, f, color = "#111", label = "", outText = []) {
  const g = el("g", { class: "fingering", role: "img" });
  if (label) { g.setAttribute("aria-label", label); el("title", {}, g).textContent = label; }
  if (!f) {
    el("circle", { cx: 0, cy: 14, r: 8.5, fill: "#fff", stroke: "#b42318", "stroke-width": 1.5 }, g);
    const t = el("text", { x: 0, y: 19.4, "font-size": 15, "font-weight": 700, "text-anchor": "middle", fill: "#b42318", "font-family": "sans-serif" }, g);
    t.textContent = "!";
    outText.forEach(function (line, i) {
      el("text", { x: 0, y: 37 + i * 13, "font-size": 11, "font-weight": 700, "text-anchor": "middle", fill: "#b42318", "font-family": "sans-serif" }, g).textContent = line;
    });
  } else (kind === "recorder" ? recorder : sax)(g, f, color);
  return g;
}

// One diagram as a picture of its own, height px high
export function picture(kind, f, height, label = "") {
  const [l, r] = EXTENT[kind], svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `${l - 1} -1 ${r - l + 2} 102`);
  svg.setAttribute("height", String(height)); svg.setAttribute("width", String(Math.round(height * (r - l + 2) / 102)));
  svg.appendChild(diagram(kind, f, "#111", label));
  return svg;
}

// ---------- Room for the diagrams (before osmd.load) ----------
const kids = (e, name) => Array.from(e.children).filter((c) => c.localName === name);
export const SLOT_LINES = 4; // lyric lines under the name: the marker and the blanks
// As wide as a diagram is at that height, so OSMD keeps the notes that far apart. It carries no number: the note
// is found through the lyric, so there is no limit to the length of the score
const MARK = "QQ", REST = "\u2007\u2007";

// xml: the score with its names (addNoteNames). Of a chord only the highest note keeps its name and gets a diagram
export function addSlots(xml) {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  for (const lyric of Array.from(doc.getElementsByTagName("lyric"))) {
    if (lyric.getAttribute("number") !== "1") { lyric.remove(); continue; }
    let after = lyric;
    for (let n = 0; n < SLOT_LINES; n++) {
      const l = lyric.cloneNode(true);
      l.setAttribute("number", String(n + 2));
      kids(l, "text")[0].textContent = n ? "\u2007" : MARK;
      after.after(l); after = l;
    }
  }
  // A short rest between two notes has nothing under it, so the notes closed up over it (8th, rest, 8th under a 3):
  // a blank word keeps room for it. drawFingerings takes the word out and centers the rest (centerRests)
  for (const note of Array.from(doc.getElementsByTagName("note"))) {
    if (!kids(note, "rest").length || !["eighth", "16th", "32nd"].includes((kids(note, "type")[0] || {}).textContent)) continue;
    const l = doc.createElement("lyric"), text = doc.createElement("text");
    l.setAttribute("number", "1"); text.textContent = REST; l.appendChild(text);
    note.appendChild(l);
  }
  const out = new XMLSerializer().serializeToString(doc);
  return /^\s*<\?xml/.test(out) ? out : '<?xml version="1.0" encoding="UTF-8"?>\n' + out;
}

// ---------- The diagrams (after osmd.render) ----------
// minHeight: diagrams smaller than this (SVG units) may stand up to MAX_SHIFT beside their note to be larger
// osmd: drawn from addSlots' xml · label(midi, fingering, name): the words for a diagram
// Returns { drawn, out, midis, height }: how many diagrams, how many of them are "!" (out of range), the notes,
// and the height of the smallest one (in the SVG's units, before the zoom)
export function drawFingerings(osmd, chart, { color = "#111", label = null, outText = null, minHeight = 0 } = {}) {
  const rows = new Map(); // staff line → the notes on it, left to right
  for (const list of osmd.GraphicSheet.MeasureList) for (const measure of list) {
    if (!measure) continue;
    for (const entry of measure.staffEntries) {
      // The lyrics here, by voice: { name, mark, midi, note }. Two voices that start together share one place:
      // the higher note is shown
      const voices = new Map();
      for (const l of entry.LyricsEntries || []) {
        const node = l.GraphicalLabel && l.GraphicalLabel.SVGNode, voice = l.LyricsEntry.Parent;
        const text = node && (node.localName === "text" ? node : node.querySelector("text"));
        if (!text) continue;
        if (!voices.has(voice)) voices.set(voice, { name: null, mark: null });
        const v = voices.get(voice), word = text.textContent.trim();
        if (word === MARK) v.mark = text; else if (word) v.name = text; else text.remove();
      }
      let best = null;
      for (const [voice, v] of voices) {
        const ve = entry.graphicalVoiceEntries.find((x) => x.parentVoiceEntry === voice);
        for (const n of ve ? ve.notes : []) if (!n.sourceNote.isRest() && (!v.note || n.sourceNote.halfTone > v.note.sourceNote.halfTone)) v.note = n;
        if (v.mark && v.note && (!best || v.note.sourceNote.halfTone > best.note.sourceNote.halfTone)) best = v;
      }
      for (const v of voices.values()) if (v !== best) { if (v.mark) v.mark.remove(); if (v.name) v.name.remove(); }
      if (!best) continue;
      const box = best.mark.getBBox(), row = measure.ParentStaffLine;
      if (!rows.has(row)) rows.set(row, []);
      rows.get(row).push({ mark: best.mark, name: best.name, midi: best.note.sourceNote.halfTone + 12, x: headX(best.note) ?? box.x + box.width / 2, box: box });
    }
  }
  let drawn = 0, out = 0, height = Infinity;
  const midis = [], lowest = Math.min(...Object.keys(chart.notes).map(Number));
  const [l, r] = EXTENT[chart.kind];
  for (const row of rows.values()) {
    row.sort((a, b) => a.x - b.x);
    const line = row[0].box.height, top = Math.max(...row.map((n) => n.box.y));
    let gap = Infinity;
    row.forEach((n, i) => { if (i) gap = Math.min(gap, n.x - row[i - 1].x); });
    // Names wider than the room between the notes: every other one goes a line lower, and the diagrams under both
    const widths = row.map((n) => (n.name ? n.name.getBBox().width : 0));
    const tight = row.some((n, i) => i && (widths[i] + widths[i - 1]) / 2 + 1 > n.x - row[i - 1].x);
    const shift = tight ? line * 0.95 : 0;
    // As tall as the room allows, narrower where the notes stand close together
    const room = (line * (SLOT_LINES - 0.1) - shift) / 100, width = (r - l) / 0.96;
    let scale = Math.min(room, gap / width);
    // Too small to read because a few notes stand close together: spread the diagrams a little
    const want = Math.min(room, minHeight / 100), xs = row.map((n) => n.x);
    for (let s = want; s > scale; s -= 0.01) {
      const to = spread(xs, s * width);
      if (to.some((x, i) => Math.abs(x - xs[i]) > MAX_SHIFT)) continue;
      row.forEach((n, i) => { n.x = to[i]; });
      scale = s;
      break;
    }
    height = Math.min(height, scale * 100);
    row.forEach(function (n, i) {
      if (n.name) {
        const cx = n.name.getBBox();
        const move = n.x - (cx.x + cx.width / 2);
        n.name.setAttribute("x", String(parseFloat(n.name.getAttribute("x")) + move));
        for (const s of n.name.querySelectorAll("tspan[x]")) s.setAttribute("x", String(parseFloat(s.getAttribute("x")) + move));
        if (tight && i % 2) n.name.setAttribute("transform", `translate(0 ${shift})`);
      }
      const f = chart.notes[n.midi], g = diagram(chart.kind, f, color, label ? label(n.midi, f, n.name ? n.name.textContent.trim() : "") : "",
        outText && !f ? outText[n.midi < lowest ? "low" : "high"] : []);
      if (!f) g.setAttribute("data-out", "");
      g.setAttribute("transform", `translate(${n.x} ${top + shift}) scale(${scale})`);
      g.setAttribute("data-midi", String(n.midi));
      if (n.name) g.setAttribute("data-name", n.name.textContent.trim());
      n.mark.replaceWith(g);
      drawn++; midis.push(n.midi); if (!f) out++;
    });
  }
  centerRests(osmd);
  return { drawn: drawn, out: out, midis: midis, height: height };
}
// In a measure with little room OSMD sets a rest on top of the note after it: put it in the middle between its
// neighbors when it touches one of them
function centerRests(osmd) {
  for (const list of osmd.GraphicSheet.MeasureList) for (const measure of list) {
    if (!measure) continue;
    const items = [];
    for (const entry of measure.staffEntries) for (const ve of entry.graphicalVoiceEntries) {
      const n = ve.notes[0], g = n && n.getSVGGElement && n.getSVGGElement();
      if (!g || ve.parentVoiceEntry.IsGrace) continue;
      const rest = n.sourceNote.isRest(), b = (rest ? g : g.querySelector(".vf-notehead") || g).getBBox();
      if (b.width) items.push({ g: g, rest: rest, l: b.x, r: b.x + b.width });
    }
    for (let i = 1; i + 1 < items.length; i++) {
      const it = items[i], before = items[i - 1], after = items[i + 1];
      if (!it.rest || after.rest || (it.l > before.r + 1 && it.r < after.l - 1)) continue;
      const by = (before.r + after.l) / 2 - (it.l + it.r) / 2;
      it.g.setAttribute("transform", `translate(${by} 0)`);
      it.l += by; it.r += by;
    }
  }
}
// The places nearest to xs (sorted) that are at least `gap` apart (least squares: notes that are too close form a
// group, spread evenly around its middle)
const MAX_SHIFT = 8; // SVG units; a notehead is about 12 wide
export function spread(xs, gap) {
  const groups = [];
  xs.forEach(function (x, i) {
    groups.push({ sum: x - i * gap, n: 1 });
    while (groups.length > 1) {
      const b = groups[groups.length - 1], a = groups[groups.length - 2];
      if (a.sum / a.n <= b.sum / b.n) break;
      a.sum += b.sum; a.n += b.n; groups.pop();
    }
  });
  const out = [];
  for (const g of groups) for (let k = 0; k < g.n; k++) out.push(g.sum / g.n + out.length * gap);
  return out;
}
// The middle of a notehead, in the coordinates of the SVG
function headX(note) {
  const g = note && note.getSVGGElement && note.getSVGGElement();
  if (!g) return null;
  const heads = g.querySelectorAll(".vf-notehead");
  const i = note.vfnoteIndex || 0, h = heads[i] || heads[0];
  if (!h) return null;
  const b = h.getBBox();
  return b.width ? b.x + b.width / 2 : null;
}
