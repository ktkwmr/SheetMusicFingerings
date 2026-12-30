// Fingering charts for the articles, made from docs/fingerings.json (never written by hand) and drawn with the
// app's own fingerings.mjs, so the articles and the app always show the same picture.
import { readFileSync } from "node:fs";
import { escapeHtml } from "./layout.mjs";
import * as FG from "../../public/sheetmusicfingerings/fingerings.mjs";

export const DATA = JSON.parse(readFileSync(new URL("../../docs/fingerings.json", import.meta.url), "utf8"));
export const chart = (id) => DATA.charts[id];
export const instrument = (id) => DATA.instruments.find((x) => x.id === id);
// Stops the build when something the text says is no longer true of the data
export function must(ok, what) { if (!ok) throw new Error("scripts/pages: the text no longer matches fingerings.json: " + what); }

// ---------- Just enough of a DOM for FG.picture (this also runs in the deploy build, without jsdom) ----------
class El {
  constructor(name) { this.name = name; this.attrs = {}; this.kids = []; this.textContent = ""; }
  setAttribute(k, v) { this.attrs[k] = v; }
  appendChild(e) { this.kids.push(e); return e; }
  toString() {
    const a = Object.entries(this.attrs).map(([k, v]) => ` ${k}="${escapeHtml(typeof v === "number" ? +v.toFixed(2) : v)}"`).join("");
    return `<${this.name}${a}>${escapeHtml(this.textContent)}${this.kids.join("")}</${this.name}>`;
  }
}
function withDom(f) {
  const had = globalThis.document;
  globalThis.document = { createElementNS: (ns, name) => new El(name) };
  try { return String(f()); } finally { if (had === undefined) delete globalThis.document; else globalThis.document = had; }
}
// The words are written next to each picture, so the picture itself is hidden from screen readers
export const picture = (kind, f, height) => withDom(() => FG.picture(kind, f, height)).replace("<svg", '<svg aria-hidden="true"').replace(/ role="img"/, "");
export const diagram = (kind, f) => withDom(() => FG.diagram(kind, f));

// ---------- Note names ----------
const JA = { C: "ド", D: "レ", E: "ミ", F: "ファ", G: "ソ", A: "ラ", B: "シ" };
const SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const word = (lang, n) => (lang === "ja" ? JA[n[0]] : n[0]) + n.slice(1).replace("#", "♯").replace("b", "♭");
// "F♯ / G♭" for a black key, "F" for a white one
export function noteName(lang, midi) {
  const s = SHARP[midi % 12], f = FLAT[midi % 12];
  return s === f ? word(lang, s) : word(lang, s) + (lang === "ja" ? "・" : " / ") + word(lang, f);
}
// One name, the usual one of the data ("F#4" → "F♯4")
export const shortName = (n) => n.replace("#", "♯").replace("b", "♭");
export const anchor = (n) => n.toLowerCase().replace("#", "s");

// ---------- A note on the staff ----------
// The clef is the outline drawn by the app's OpenSheetMusicDisplay / VexFlow; line spacing 10, bottom line at y = 137.2
const CLEF = "M39.1 85.3C39.1 85.3,39.2 85.3,39.3 85.3C39.6 85.3,40 85.6,40.6 86.3C42.9 89,44.6 93.7,44.6 97.5C44.6 97.7,44.5 98,44.5 98.3C44.2 102.8,42.4 106.5,38.7 110L37.8 111L37.4 111.3L37.4 111.5L37.6 112.3L37.9 113.9L38.2 115.3C38.7 117.3,38.9 118.3,38.9 118.3C38.9 118.3,38.9 118.3,38.9 118.3C38.9 118.3,39 118.3,39.1 118.2C39.3 118.2,39.7 118.2,40.2 118.2C40.6 118.2,40.9 118.2,41.1 118.2C45.1 118.8,48.3 121.7,49.2 125.8C49.3 126.4,49.4 127.1,49.4 127.9C49.4 131.8,47.1 135.5,43.2 137.2C42.9 137.4,42.9 137.4,42.9 137.4L42.9 137.4C42.9 137.4,43 138.1,43.2 138.8L43.6 141L44 142.8C44.2 143.9,44.4 144.7,44.4 145.4C44.4 146.1,44.3 146.6,44.1 147.3C43.1 151.3,39.7 153.7,36 153.7C34.2 153.7,32.4 153.1,30.8 151.8C29.3 150.6,28.7 149.5,28.7 148.1C28.7 145.5,30.8 143.8,32.9 143.8C33.6 143.8,34.4 144,35.1 144.4C36.3 145.3,36.9 146.5,36.9 147.8C36.9 149.7,35.5 151.5,33.3 151.7L33 151.7L33.2 151.8C34.2 152.2,35.1 152.4,36 152.4C38.4 152.4,40.6 151.2,41.9 149.2C42.6 148,43 146.7,43 145.3C43 144.8,42.9 144.3,42.8 143.7C42.8 143.6,42.7 143.2,42.6 142.8C42 139.6,41.6 137.8,41.6 137.8C41.6 137.8,41.6 137.8,41.6 137.8C41.6 137.8,41.4 137.8,41.4 137.9C41.1 137.9,40.5 138.1,40.2 138.1C39.6 138.2,39 138.2,38.4 138.2C32.7 138.2,27.5 134.4,25.7 128.8C25.2 127.3,25 125.8,25 124.3C25 121.3,25.9 118.4,27.8 115.8C29.8 112.9,31.8 110.5,34.3 107.9L35.1 107L34.9 106L34.6 104.2L34.1 102C33.9 101.1,33.8 100.3,33.7 100.2C33.6 99.2,33.5 98.3,33.5 97.3C33.5 93.7,34.7 90.2,36.9 87.4C37.6 86.6,38.7 85.4,39.1 85.3M40.8 91C40.8 91,40.7 91,40.6 91C39.4 91,37.9 92.1,36.8 93.7C35.8 95.3,35.2 97.4,35.2 99.6C35.2 100.2,35.3 100.8,35.3 101.4C35.4 101.8,35.5 102.1,35.7 103.1L36.1 104.9C36.2 105.5,36.3 105.9,36.3 106L36.3 106C36.3 106,37.2 105,37.5 104.7C40.4 101.4,42.1 98,42.5 94.9C42.5 94.7,42.5 94.4,42.5 94.1C42.5 93.2,42.4 92.4,42.2 91.9C42 91.5,41.4 91.1,40.8 91M36.5 113.3C36.4 112.9,36.3 112.6,36.3 112.5C36.3 112.5,36.3 112.5,36.3 112.5C36.2 112.5,35 114,34.1 115C32.7 116.7,31.1 118.9,30.5 119.9C29.3 122,28.7 124.2,28.7 126.5C28.7 128,28.9 129.4,29.5 130.7C31 134.7,34.6 137.2,38.5 137.2C38.9 137.2,39.5 137.2,39.9 137.1C40.6 137,41.4 136.8,41.4 136.7L41.4 136.7C41.4 136.7,41.3 136.4,41.2 136.1L40.4 132L39.7 128.9L39.3 126.7L38.8 124.7C38.6 123.4,38.5 123.1,38.5 123.1C38.5 123.1,38.5 123.1,38.5 123.1C38.3 123.1,37.4 123.5,37 123.8C35.5 124.9,34.7 126.5,34.7 128.1C34.7 129.7,35.5 131.2,36.9 132.1C37.2 132.3,37.3 132.4,37.3 132.6C37.3 132.7,37.3 132.8,37.3 132.8C37.3 133.1,37.1 133.3,36.8 133.3C36.7 133.3,36.5 133.3,36.3 133.2C33.7 132,31.9 129.3,31.9 126.3L31.9 126.3C31.9 122.8,34.1 119.8,37.4 118.7L37.6 118.6L37.3 117.2L36.5 113.3M40.8 122.9C40.6 122.9,40.3 122.9,40.1 122.9C40.1 122.9,40 122.9,39.9 122.9L39.8 122.9L39.9 123.4L40.5 126.2L40.9 128.1L41.3 129.9L42.1 133.9L42.4 135.4C42.5 135.8,42.6 136.2,42.6 136.2C42.6 136.2,42.6 136.2,42.6 136.2C42.7 136.2,43.1 135.9,43.5 135.6C44.9 134.6,46 133,46.4 131.3C46.6 130.8,46.6 130.2,46.6 129.7C46.6 126.3,44.2 123.3,40.8 122.9";
export const staffDefs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><g id="staff"><path d="M20 97.2H84M20 107.2H84M20 117.2H84M20 127.2H84M20 137.2H84" stroke="#525252" stroke-width=".9"/><path d="${CLEF}"/></g></defs></svg>`;
const STEP = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
const place = (n) => STEP[n[0]] + 7 * +n.slice(-1) - 30; // E4, the bottom line, = 0
function staff(n, [low, high]) {
  const p = place(n), y = 137.2 - p * 5, x = 68;
  const top = Math.min(85, 137.2 - high * 5 - 6), bottom = Math.max(154.5, 137.2 - low * 5 + 6);
  let ledger = "";
  for (let q = -2; q >= p; q -= 2) ledger += `M58 ${137.2 - q * 5}H78`;
  for (let q = 10; q <= p; q += 2) ledger += `M58 ${137.2 - q * 5}H78`;
  const acc = n.length > 2 ? `<text x="55" y="${y + 5.5}" font-size="17" text-anchor="middle">${n[1] === "#" ? "♯" : "♭"}</text>` : "";
  return `<svg class="on-staff" viewBox="18 ${top} 68 ${+(bottom - top).toFixed(1)}" aria-hidden="true"><use href="#staff"/>${ledger ? `<path d="${ledger}" stroke="#525252"/>` : ""}${acc}<ellipse cx="${x}" cy="${+y.toFixed(1)}" rx="6.2" ry="4.4" transform="rotate(-20 ${x} ${+y.toFixed(1)})"/></svg>`;
}

// ---------- The chart ----------
const UI = {
  en: { alt: "Alternate", differs: "differs", jump: "Jump to a note" },
  ja: { alt: "替え指", differs: "ちがう", jump: "音を選ぶ" },
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export const differing = (a, b) => Object.keys(a.notes).filter((m) => !same([a.notes[m].holes, a.notes[m].bell], [b.notes[m].holes, b.notes[m].bell]));
function one(lang, c, midi) {
  const ui = UI[lang];
  return FG.fingeringsOf(c, midi).map((f, i) =>
    `<div class="${i ? "way alt" : "way"}">${i ? `<b>${ui.alt}</b>` : ""}${picture(c.kind, f, i ? 84 : 124)}<small>${FG.describe(c.kind, f, lang)}</small></div>`).join("");
}
// The notes from..to as cards. second: another chart of the same notes, shown instead when its button (#sys-second)
// is chosen; only notes that differ carry both
export function cards(lang, c, from, to, second = null, note = {}) {
  const all = Object.values(c.notes).map((n) => place(n.note)), span = [Math.min(...all), Math.max(...all)];
  let out = "";
  for (let m = from; m <= to; m++) {
    const n = c.notes[m], a = one(lang, c, m), b = second ? one(lang, second, m) : a, fork = a !== b;
    const mark = second && differing(c, second).includes(String(m)) ? ` <i>${UI[lang].differs}</i>` : "";
    out += `<li id="${anchor(n.note)}"><h4>${noteName(lang, m)} <span>${shortName(n.note)}</span>${mark}</h4>${staff(n.note, span)}` +
      (fork ? `<div class="ways first">${a}</div><div class="ways second">${b}</div>` : `<div class="ways">${a}</div>`) +
      (note[m] ? `<p>${note[m]}</p>` : "") + `</li>\n`;
  }
  return `<ul class="fing">\n${out}</ul>`;
}
// A table that fits a phone screen without scrolling (cells marked .words are left out there)
export const table = (html) => `<div class="table-wrap">\n${html}\n</div>`;
export const jump = (lang, c) => `<p class="jump"><b>${UI[lang].jump}</b> ${Object.entries(c.notes).map(([m, n]) => `<a href="#${anchor(n.note)}">${shortName(n.note)}</a>`).join(" ")}</p>`;

export const CSS = `
    .fing { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 10px; margin: 0 0 24px; padding: 0; list-style: none; }
    .fing li { display: flex; flex-direction: column; align-items: center; margin: 0; padding: 10px 6px; border: 1px solid var(--line); border-radius: var(--radius); text-align: center; scroll-margin-top: 76px; break-inside: avoid; }
    .fing li:target { border-color: var(--ink); box-shadow: 0 0 0 1px var(--ink); }
    .fing h4 { margin: 0; font-size: 15px; line-height: 1.4; }
    .fing h4 span { display: block; color: var(--subtle); font-size: 12px; font-weight: 400; }
    .fing h4 i { display: inline-block; padding: 0 6px; border: 1px solid var(--ink); border-radius: 9px; font-size: 11px; font-style: normal; font-weight: 600; }
    .fing p { margin: 6px 0 0; color: var(--muted); font-size: 12px; line-height: 1.5; }
    .on-staff { width: 76px; height: auto; margin: 4px 0 8px; }
    .way small { display: block; margin-top: 4px; color: var(--muted); font-size: 12px; line-height: 1.45; }
    .way svg { display: block; margin: 0 auto; }
    .way.alt { margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--line-strong); }
    .way.alt b { display: block; margin-bottom: 4px; font-size: 12px; }
    .jump { font-size: 14px; line-height: 2; }
    .jump a { display: inline-block; min-width: 40px; padding: 0 6px; border: 1px solid var(--line); border-radius: 6px; text-align: center; text-decoration: none; }
    .sys { position: absolute; opacity: 0; }
    .sys-pick { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 16px; }
    .sys-pick label { padding: 8px 16px; border: 1px solid var(--line-strong); border-radius: var(--radius); font-size: 15px; font-weight: 600; cursor: pointer; }
    #sys-first:checked ~ .sys-pick [for=sys-first], #sys-second:checked ~ .sys-pick [for=sys-second] { background: var(--ink); border-color: var(--ink); color: var(--paper); }
    #sys-first:focus-visible ~ .sys-pick [for=sys-first], #sys-second:focus-visible ~ .sys-pick [for=sys-second] { outline: 2px solid var(--ink); outline-offset: 3px; }
    #sys-first:checked ~ .fing .second, #sys-second:checked ~ .fing .first { display: none; }
    @media (max-width: 600px) { .pics .words { display: none; } }
    .pics td, .pics th { vertical-align: middle; }
    .pics svg { display: block; margin: 0 auto; }
    @media print { .jump, .sys-pick label { display: none; } .fing { grid-template-columns: repeat(6, 1fr); } }`;
