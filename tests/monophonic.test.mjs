// Unit tests for public/sheetmusicfingerings/monophonic.mjs. Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { monophonic } from "../public/sheetmusicfingerings/monophonic.mjs";

const ns = (...list) => list.map(([start, dur, midi]) => ({ start, dur, midi }));
const show = (r) => r.notes.map((n) => [n.start, n.dur, n.midi]);

test("a chord keeps its top or bottom note", () => {
  const c = ns([0, 24, 60], [0, 24, 67], [0, 24, 64], [24, 24, 65]);
  const top = monophonic(c, "top"), bottom = monophonic(c, "bottom");
  assert.deepEqual(show(top), [[0, 24, 67], [24, 24, 65]]);
  assert.deepEqual(show(bottom), [[0, 24, 60], [24, 24, 65]]);
  assert.equal(top.dropped.length, 2);
  assert.equal(top.chordCount, 1);
});
test("a note that starts while another is held", () => {
  const up = ns([0, 48, 60], [24, 24, 67]), down = ns([0, 48, 67], [24, 24, 60]);
  assert.deepEqual(show(monophonic(up, "top")), [[0, 24, 60], [24, 24, 67]]);
  assert.equal(monophonic(up, "top").changed, true);
  assert.equal(monophonic(up, "top").chordCount, 0, "both are played");
  assert.deepEqual(show(monophonic(down, "top")), [[0, 48, 67]]);
  assert.equal(monophonic(down, "top").chordCount, 1);
  assert.deepEqual(show(monophonic(down, "bottom")), [[0, 24, 67], [24, 24, 60]]);
  assert.deepEqual(show(monophonic(up, "bottom")), [[0, 48, 60]]);
});
test("notes one after another are left as they are", () => {
  const r = monophonic(ns([24, 24, 62], [0, 24, 60], [48, 48, 59]));
  assert.deepEqual(show(r), [[0, 24, 60], [24, 24, 62], [48, 48, 59]]);
  assert.deepEqual([r.changed, r.dropped.length, r.chordCount], [false, 0, 0]);
});
test("the same note in two voices is one note, the longer one", () => {
  const r = monophonic(ns([0, 24, 60], [0, 48, 60]));
  assert.deepEqual(show(r), [[0, 48, 60]]);
  assert.deepEqual([r.changed, r.chordCount], [true, 0]);
});
