// Unit tests for public/sheetmusicfingerings/fragments.mjs (joining pages and groups of systems into one score).
// Run: npm install && npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const { window } = new JSDOM("");
globalThis.DOMParser = window.DOMParser;
globalThis.XMLSerializer = window.XMLSerializer;
const P = await import("../public/sheetmusicfingerings/fragments.mjs");
const SM = await import("../public/sheetmusicfingerings/score-model.mjs");

// ---------- A small MusicXML writer for the test scores ----------
// part: { name, staves (1 or 2), measures: [[note, …], …] }
// note: [midi or null (rest), quarters, { staff, voice, chord }]
const STEPS = [["C", 0], ["C", 1], ["D", 0], ["D", 1], ["E", 0], ["F", 0], ["F", 1], ["G", 0], ["G", 1], ["A", 0], ["A", 1], ["B", 0]];
function noteXml([midi, q, o = {}]) {
  let x = "<note>";
  if (o.chord) x += "<chord/>";
  if (midi == null) x += "<rest/>";
  else { const [st, al] = STEPS[midi % 12]; x += `<pitch><step>${st}</step>${al ? "<alter>1</alter>" : ""}<octave>${Math.floor(midi / 12) - 1}</octave></pitch>`; }
  x += `<duration>${q * 4}</duration><voice>${o.voice || 1}</voice>`;
  if (o.staff) x += `<staff>${o.staff}</staff>`;
  return x + "</note>";
}
function score(parts, beats = 4) {
  let list = "", body = "";
  parts.forEach((p, i) => {
    const id = "P" + (i + 1);
    list += `<score-part id="${id}"><part-name>${p.name || ""}</part-name></score-part>`;
    body += `<part id="${id}">`;
    p.measures.forEach((m, k) => {
      body += `<measure number="${k + 1}">`;
      if (k === 0) {
        body += `<attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>${beats}</beats><beat-type>4</beat-type></time>`;
        if (p.staves === 2) body += "<staves>2</staves><clef number=\"1\"><sign>G</sign><line>2</line></clef><clef number=\"2\"><sign>F</sign><line>4</line></clef>";
        else body += `<clef><sign>${p.clef || "G"}</sign><line>${p.clef === "F" ? 4 : 2}</line></clef>`;
        body += "</attributes>";
      }
      // Each staff / voice is written after a <backup> to the start of the measure
      let pos = 0;
      for (const n of m) {
        if (n[2] && n[2].backup) { body += `<backup><duration>${pos}</duration></backup>`; pos = 0; }
        body += noteXml(n);
        if (!(n[2] && n[2].chord)) pos += n[1] * 4;
      }
      body += "</measure>";
    });
    body += "</part>";
  });
  return `<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0"><part-list>${list}</part-list>${body}</score-partwise>`;
}
// A melody of quarter notes in a measure
const q4 = (pitches, o) => pitches.map((p) => [p, 1, o]);
// The same, written after a <backup> to the start of the measure (the second staff or voice)
const back = (notes) => notes.map((n, i) => (i === 0 ? [n[0], n[1], { ...(n[2] || {}), backup: true }] : n));
// Notes of a part of the result, as "start:midi"
function notesOfPart(xml, index) {
  const m = SM.parseScore(xml);
  const tracks = m.tracks.map((t, i) => (t.part === index ? i : -1)).filter((i) => i >= 0);
  return m.notes.filter((n) => tracks.includes(n.track)).sort((a, b) => a.start - b.start || b.midi - a.midi).map((n) => `${n.start / SM.PPQ}:${n.midi}`);
}

// ---------- Tests ----------
test("mergeFragments: a piano-only intro, then the choir joins — parts line up, the choir rests in the intro", () => {
  const piano = (n) => ({ name: "Piano", staves: 2, measures: Array.from({ length: n }, () => [...q4([72, 74, 76, 77], { staff: 1 }), [48, 4, { staff: 2, voice: 5, backup: true }]]) });
  const intro = score([piano(2)]);
  const choir = score([{ name: "Voice", measures: [q4([72, 72, 72, 72]), q4([74, 74, 74, 74])] }, { name: "Voice", clef: "F", measures: [q4([48, 48, 48, 48]), q4([50, 50, 50, 50])] }, piano(2)]);
  const merged = P.mergeFragments([intro, choir]);
  const parts = SM.parseScore(merged).parts;
  assert.equal(parts.length, 3);
  assert.equal(parts[2].staves, 2);
  const m = SM.parseScore(merged);
  assert.equal(m.measures.length, 4);
  assert.equal(m.measures.filter((x) => x.flagged).length, 0, "every measure has the right length");
  assert.deepEqual(notesOfPart(merged, 0), ["8:72", "9:72", "10:72", "11:72", "12:74", "13:74", "14:74", "15:74"]);
  assert.equal(notesOfPart(merged, 2).filter((s) => s.endsWith(":48")).length, 4, "the piano plays in every measure");
});

test("mergeFragments: two pages with the same parts are joined in order", () => {
  const page = (p) => score([{ name: "Voice", measures: [q4(p)] }, { name: "Voice", clef: "F", measures: [q4(p.map((x) => x - 24))] }]);
  const merged = P.mergeFragments([page([60, 62, 64, 65]), page([67, 69, 71, 72])]);
  assert.deepEqual(notesOfPart(merged, 0), ["0:60", "1:62", "2:64", "3:65", "4:67", "5:69", "6:71", "7:72"]);
  assert.match(merged, /new-system="yes"/);
});

test("splitFragments cuts the engine's output at FRAGMENT_MARK", () => {
  assert.deepEqual(P.splitFragments(`<a/>\n${P.FRAGMENT_MARK}\n<b/>`), ["<a/>", "<b/>"]);
  assert.deepEqual(P.splitFragments("<a/>"), ["<a/>"]);
});
