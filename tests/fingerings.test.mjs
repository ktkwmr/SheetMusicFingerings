// Unit tests for docs/fingerings.json and public/sheetmusicfingerings/fingerings.mjs.
// Run: npm install && npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

const { window } = new JSDOM("");
globalThis.DOMParser = window.DOMParser;
globalThis.XMLSerializer = window.XMLSerializer;
globalThis.document = window.document;
const FG = await import("../public/sheetmusicfingerings/fingerings.mjs");
const NN = await import("../public/sheetmusicfingerings/note-names.mjs");
const { twinkleXml } = await import("../scripts/sample-score.mjs");
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const data = JSON.parse(read("docs/fingerings.json"));

const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function midi(name) {
  const m = /^([A-G])([#b]?)(\d)$/.exec(name);
  return (+m[3] + 1) * 12 + STEP[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
}
const closed = (f) => Object.keys(f.holes).sort().join("");

test("the app's copy of the fingerings is docs/fingerings.json", () => {
  assert.equal(read("public/sheetmusicfingerings/fingerings.json"), read("docs/fingerings.json"));
});

test("index.html offers exactly the instruments of the data", () => {
  const list = /const INSTRUMENTS = (\[[^\]]*\])/.exec(read("public/sheetmusicfingerings/index.html"))[1];
  assert.deepEqual(JSON.parse(list), data.instruments.map((i) => i.id));
});

test("every note in the range has a fingering, and nothing outside it", () => {
  for (const inst of data.instruments) for (const id of Object.values(inst.charts)) {
    const want = [];
    for (let m = inst.range[0]; m <= inst.range[1]; m++) want.push(m);
    if (inst.optionalHigh) want.push(inst.optionalHigh);
    assert.deepEqual(Object.keys(data.charts[id].notes).map(Number).sort((a, b) => a - b), want, inst.id + " " + id);
  }
});

test("note names match their numbers; holes and keys are known ones", () => {
  for (const [id, chart] of Object.entries(data.charts)) for (const [m, f] of Object.entries(chart.notes)) {
    assert.equal(midi(f.note), +m, id + " " + f.note);
    if (chart.kind === "recorder") for (const h of [f.holes, ...f.alternates]) for (const [k, v] of Object.entries(h)) {
      assert.ok(FG.HOLES.includes(k) && FG.HOLE_STATES.includes(v), `${id} ${f.note} ${k} ${v}`);
      if (v === "pinch") assert.equal(k, "0");
    } else for (const keys of [f.keys, ...f.alternates]) for (const k of keys) assert.ok(FG.KEYS.includes(k), `${id} ${f.note} ${k}`);
  }
});

test("well-known fingerings", () => {
  const c = data.charts;
  assert.equal(closed(c["recorder-c-baroque"].notes[65]), "0123467");
  assert.equal(closed(c["recorder-c-german"].notes[65]), "01234");
  assert.equal(closed(c["recorder-f-baroque"].notes[65]), "01234567");
  assert.deepEqual([...c.sax.notes[74].keys].sort(), ["L1", "L2", "L3", "R1", "R2", "R3", "octave"]);
});

test("chartOf: the German system only where the instrument has it", () => {
  const chart = (id, system) => FG.chartOf(data, FG.instrumentOf(data, id), system);
  assert.equal(chart("soprano-recorder", "german"), data.charts["recorder-c-german"]);
  assert.equal(chart("alto-recorder", "german"), data.charts["recorder-f-baroque"]);
  assert.equal(chart("tenor-sax", ""), data.charts.sax);
});

test("describe: the fingering in words", () => {
  const c = data.charts;
  assert.equal(FG.describe("recorder", c["recorder-c-baroque"].notes[65], "ja"), "左手 親指・1・2・3、右手 4・6・7");
  assert.equal(FG.describe("sax", c.sax.notes[70], "en"), "left hand 1 2, side B♭ key");
  assert.equal(FG.describe("sax", c.sax.notes[73], "ja"), "すべて離す");
  assert.equal(FG.describe("sax", undefined, "ja"), "楽器の音域の外");
  assert.match(FG.describe("recorder", c["recorder-f-baroque"].notes[90], "ja"), /足部管の先をふさぐ/);
});

test("diagram: every key and hole that is pressed is drawn filled", () => {
  for (const chart of Object.values(data.charts)) for (const f of Object.values(chart.notes)) {
    const g = FG.diagram(chart.kind, f, "#123456", "x");
    const filled = Array.from(g.children).filter((e) => e.getAttribute("fill") === "#123456").length;
    // Double holes 6 and 7: two circles when closed, one when half; the closed end of the recorder is a bar
    const want = chart.kind === "sax" ? f.keys.length
      : Object.entries(f.holes).reduce((n, [h, s]) => n + (+h >= 6 && s === "closed" ? 2 : 1), 0) + (f.bell ? 1 : 0);
    assert.equal(filled, want, f.note);
    assert.equal(g.getAttribute("aria-label"), "x");
  }
});

test("the sample fits every instrument", () => {
  const doc = new DOMParser().parseFromString(twinkleXml(), "application/xml");
  for (const p of doc.querySelectorAll("pitch")) {
    const v = (n) => p.querySelector(n)?.textContent;
    const m = (+v("octave") + 1) * 12 + STEP[v("step")] + (+v("alter") || 0);
    for (const chart of Object.values(data.charts)) assert.ok(chart.notes[m]);
  }
});

test("addSlots: a marker and blanks under the top note of a chord; nothing under rests", () => {
  const xml = `<?xml version="1.0"?><score-partwise version="4.0"><part-list><score-part id="P1"><part-name>P</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions></attributes>` +
    ["C", "E"].map((s, i) => `<note>${i ? "<chord/>" : ""}<pitch><step>${s}</step><octave>4</octave></pitch><duration>1</duration></note>`).join("") +
    `<note><rest/><duration>1</duration></note></measure></part></score-partwise>`;
  const doc = new DOMParser().parseFromString(FG.addSlots(NN.addNoteNames(xml, "letter")), "application/xml");
  const texts = Array.from(doc.querySelectorAll("note")).map((n) => Array.from(n.querySelectorAll("lyric")).map((l) => l.getAttribute("number") + l.textContent.replace("single", "").trim()));
  assert.deepEqual(texts, [[], ["1E", "2QQ", "3", "4", "5"], []]);
});

test("spread: at least the gap apart, moved as little as possible", () => {
  assert.deepEqual(FG.spread([0, 50, 100], 20), [0, 50, 100]);
  assert.deepEqual(FG.spread([0, 10, 100], 20), [-5, 15, 100]);
  assert.deepEqual(FG.spread([10, 10, 10], 20), [-10, 10, 30]);
});

test("fingeringsOf and withChoices: an alternate replaces the usual fingering of that note only", () => {
  const sax = data.charts.sax, all = FG.fingeringsOf(sax, 70);
  assert.deepEqual(all.map((f) => f.keys), [sax.notes[70].keys, ["L1", "bis"], ["L1", "R1"]]);
  const c = FG.withChoices(sax, { 70: 2, 72: 9, 1: 1 });
  assert.deepEqual(c.notes[70].keys, ["L1", "R1"]);
  assert.deepEqual(c.notes[72], sax.notes[72]); // no such alternate
  assert.equal(c.notes[1], undefined);
  assert.deepEqual(sax.notes[70].keys, all[0].keys); // the data is not changed
  const rec = data.charts["recorder-c-baroque"];
  assert.deepEqual(FG.withChoices(rec, { 71: 1 }).notes[71].holes, { 0: "closed", 2: "closed", 3: "closed" });
  assert.deepEqual(FG.fingeringsOf(rec, 40), []);
});

test("every alternate uses known holes and keys, and can be described and drawn", () => {
  for (const chart of Object.values(data.charts)) for (const midi in chart.notes) for (const f of FG.fingeringsOf(chart, midi).slice(1)) {
    if (chart.kind === "sax") assert.ok(f.keys.every((k) => FG.KEYS.includes(k)));
    else assert.ok(Object.entries(f.holes).every(([h, v]) => FG.HOLES.includes(h) && FG.HOLE_STATES.includes(v)));
    assert.ok(FG.describe(chart.kind, f, "ja"));
    assert.equal(FG.picture(chart.kind, f, 190).querySelectorAll(".fingering").length, 1);
  }
});

// ---------- The fingering chart articles (scripts/pages/*-fingering-chart.mjs) ----------
test("the articles show every note once, with the fingering of the data", () => {
  const PAGES = {
    "soprano-recorder-fingering-chart": ["recorder-c-baroque", "recorder-c-german"],
    "alto-recorder-fingering-chart": ["recorder-f-baroque"],
    "saxophone-fingering-chart": ["sax"],
  };
  for (const [slug, ids] of Object.entries(PAGES)) for (const lang of ["en", "ja"]) {
    const doc = new window.DOMParser().parseFromString(read(`public/sheetmusicfingerings/${lang === "ja" ? "ja/" : ""}${slug}/index.html`), "text/html");
    const notes = data.charts[ids[0]].notes;
    assert.equal(doc.querySelectorAll(".fing li[id]").length, Object.keys(notes).length, slug);
    for (const midi in notes) {
      const card = doc.getElementById(notes[midi].note.toLowerCase().replace("#", "s"));
      ids.forEach((id, i) => {
        const box = card.querySelector(i ? ".ways.second, .ways:not(.first)" : ".ways:not(.second)");
        const want = FG.fingeringsOf(data.charts[id], midi).map((f) => FG.describe(data.charts[id].kind, f, lang));
        assert.deepEqual([...box.querySelectorAll("small")].map((e) => e.textContent), want, `${slug} ${lang} ${id} ${notes[midi].note}`);
        // The picture has as many black holes / keys as the app's own
        const black = (e) => e.querySelectorAll('[fill="#111"]').length;
        assert.deepEqual([...box.querySelectorAll("svg")].map(black), FG.fingeringsOf(data.charts[id], midi).map((f) => black(FG.picture(data.charts[id].kind, f, 100))), slug + notes[midi].note);
      });
    }
  }
});

test("the app's footer lists every article", () => {
  const slugs = JSON.parse(/const PAGES = (\[[^\]]*\])/.exec(read("scripts/build-pages.mjs"))[1]);
  for (const [file, base] of [["index.html", "/sheetmusicfingerings/"], ["ja/index.html", "/sheetmusicfingerings/ja/"]]) {
    const doc = new window.DOMParser().parseFromString(read("public/sheetmusicfingerings/" + file), "text/html");
    const links = [...doc.querySelectorAll(".site-foot nav a")].map((a) => a.getAttribute("href"));
    for (const slug of slugs) assert.ok(links.includes(base + slug + "/"), file + " " + slug);
  }
});
