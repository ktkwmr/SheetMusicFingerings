// Unit tests for public/sheetmusicfingerings/written.mjs (the pitch an instrument reads). Run: npm install && npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

const { window } = new JSDOM("");
globalThis.DOMParser = window.DOMParser;
globalThis.XMLSerializer = window.XMLSerializer;
const W = await import("../public/sheetmusicfingerings/written.mjs");
const SM = await import("../public/sheetmusicfingerings/score-model.mjs");
const P = await import("../public/sheetmusicfingerings/parts.mjs");
const data = JSON.parse(await readFile(new URL("../docs/fingerings.json", import.meta.url), "utf8"));
const inst = (id) => data.instruments.find((x) => x.id === id);

const note = (step, octave, more = "") => `<note><pitch><step>${step}</step><octave>${octave}</octave></pitch><duration>4</duration><voice>1</voice><type>whole</type>${more}</note>`;
const G = "<clef><sign>G</sign><line>2</line></clef>", G8 = "<clef><sign>G</sign><line>2</line><clef-octave-change>1</clef-octave-change></clef>";
const F = "<clef><sign>F</sign><line>4</line></clef>";
const tr = (chromatic, octave) => `<transpose><chromatic>${chromatic}</chromatic>${octave ? `<octave-change>${octave}</octave-change>` : ""}</transpose>`;
const ALTO = tr(-9), TENOR = tr(-2, -1);
const part = (attrs, notes) => ({ attrs, notes });
const score = (...parts) => `<score-partwise version="4.0"><part-list>${parts.map((_, i) => `<score-part id="P${i + 1}"><part-name>X${i + 1}</part-name></score-part>`).join("")}</part-list>${parts.map((p, i) =>
  `<part id="P${i + 1}"><measure number="1"><attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time>${p.attrs}</attributes>${p.notes}</measure></part>`).join("")}</score-partwise>`;
const midis = (xml) => SM.parseScore(xml).notes.map((n) => n.midi);
// As in index.html: shownXml()
const shown = (xml, id, scoreFor = "instrument", i = 0) => {
  const w = W.writtenShift(W.pitchInfo(xml, i), inst(id), scoreFor);
  return { ...w, xml: W.asWritten(SM.transposeXml(P.extractPart(xml, i), w.semis), inst(id).range[0]) };
};

test("a piano or vocal score is moved for the saxophone and sounds as before", () => {
  const xml = score(part(G, note("C", 4)));
  assert.deepEqual(midis(shown(xml, "alto-sax", "concert").xml), [69]);  // A4
  assert.deepEqual(midis(shown(xml, "tenor-sax", "concert").xml), [74]); // D5
  for (const id of ["alto-sax", "tenor-sax"]) assert.equal(midis(shown(xml, id, "concert").xml)[0] + inst(id).soundingOffset, 60);
  assert.match(shown(xml, "alto-sax", "concert").xml, /<fifths>3</);
  // A score for the instrument stays; so does any score for a recorder
  assert.deepEqual(midis(shown(xml, "alto-sax").xml), [60]);
  assert.deepEqual(midis(shown(xml, "soprano-recorder", "concert").xml), [60]);
});

test("<transpose> in the file comes before the player's choice", () => {
  const xml = score(part(G + ALTO, note("C", 5)));
  for (const choice of ["instrument", "concert"]) {
    const r = shown(xml, "alto-sax", choice);
    assert.equal(r.how, "file"); assert.equal(r.semis, 0);
    assert.ok(!/<transpose>/.test(r.xml));
  }
  assert.deepEqual(midis(shown(xml, "tenor-sax").xml), [77]);        // sounds E♭4 on both
  assert.deepEqual(midis(shown(xml, "alto-recorder").xml), [63]);
  assert.equal(shown(score(part(G + TENOR, note("C", 5))), "tenor-sax").semis, 0);
  // The piano next to a saxophone part is at concert pitch
  assert.equal(shown(score(part(G + ALTO, note("C", 5)), part(G, note("C", 4))), "alto-sax", "instrument", 1).semis, 9);
});

test("a part that sounds in another octave is read as written on a recorder", () => {
  const guitar = score(part(G + tr(0, -1), note("C", 5)));
  assert.equal(shown(guitar, "soprano-recorder").semis, 0);
  assert.equal(shown(guitar, "alto-sax").semis, -3);
});

test("a treble clef with an 8 above is written an octave lower, on a plain clef", () => {
  const r = shown(score(part(G8, note("C", 5))), "soprano-recorder");
  assert.deepEqual(midis(r.xml), [60]);
  assert.ok(!/clef-octave-change/.test(r.xml));
});

test("a bass clef becomes a treble clef when the instrument can reach the notes", () => {
  const low = score(part(F, note("C", 3)));
  assert.match(shown(low, "alto-sax").xml, /<sign>F</);
  assert.match(shown(low, "tenor-sax", "concert").xml, /<sign>G</);
});

test("splitting into parts and editing keep <transpose>", () => {
  // Two saxophones on one staff of a grand staff part, next to a piano: the parts are written again
  const two = score(part(`<staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>G</sign><line>2</line></clef>${ALTO}`,
    note("C", 5, "<staff>1</staff>") + "<backup><duration>4</duration></backup>" + note("E", 4, "<staff>2</staff>").replace("<voice>1", "<voice>2")), part(G, note("C", 4)));
  const r = P.splitParts(two, { mode: "instrument", lang: "en", fromOmr: false });
  assert.deepEqual(r.parts.map((_, i) => W.pitchInfo(r.xml, i).transpose), [-9, -9, 0]);
  const edited = SM.buildXml(SM.parseScore(r.xml), r.xml);
  assert.deepEqual(r.parts.map((_, i) => W.pitchInfo(edited, i).transpose), [-9, -9, 0]);
});

test("the saved file says how the instrument sounds, and opens again unchanged", () => {
  const xml = score(part(G, note("C", 5)));
  for (const x of data.instruments) {
    const saved = W.withTransposition(xml, x.soundingOffset);
    if (x.soundingOffset) assert.equal(W.pitchInfo(saved, 0).transpose, x.soundingOffset);
    else assert.equal(saved, xml);
    assert.equal(shown(saved, x.id).semis, 0);
  }
  assert.match(W.withTransposition(xml, -14), /<diatonic>-1<\/diatonic><chromatic>-2<\/chromatic><octave-change>-1</);
});
