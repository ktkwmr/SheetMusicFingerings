// From the pitch written in the score to the pitch the player reads.
//
// A saxophone sounds lower than its notes say (alto: 9 semitones, tenor: 14) and a soprano recorder an octave
// higher. The keys of fingerings.json are written pitches, so a score for piano or voice is moved up for a
// saxophone; a score for that saxophone is used as it is.
//
//   pitchInfo(xml, i)   what the file says about part i (all its parts still in the score):
//                         transpose  semitones from its <pitch> to the sound, from <transpose>; null when no part
//                                    of the score has one. A part without it next to one that has is at concert
//                                    pitch: 0
//                         octaveOnly the transposition is by whole octaves (guitar, soprano recorder …)
//                         clef8      its first clef is a treble clef with an 8 above: <pitch> is an octave above
//                                    what the staff shows
//   writtenShift(info, instrument, scoreFor)  { semis, how }: how far to move the notes. instrument is an entry of
//                       fingerings.json; scoreFor is the player's answer, "instrument" or "concert" (piano, voice).
//                       how: "file" (<transpose> was used), "concert" or "instrument"
//   asWritten(xml, low) the score after it was moved: no <transpose>, and on a treble clef (unless most notes are
//                       below low, the lowest note of the instrument: they cannot be played anyway)
//   withTransposition(xml, soundingOffset)  for the saved file: says how the instrument sounds, so other apps play
//                       it at the right pitch
//
// Only for scores from MusicXML files: the reader (homr) writes neither <transpose> nor the 8 of a clef.
const kids = (el, name) => Array.from(el.children).filter((c) => c.localName === name);
const text = (el, sel) => { const x = el && el.querySelector(sel); return x ? x.textContent.trim() : null; };
const parse = (xml) => new DOMParser().parseFromString(xml, "application/xml");
const serialize = (doc) => new XMLSerializer().serializeToString(doc);
const partsOf = (doc) => Array.from(doc.querySelectorAll("score-partwise > part"));

export function pitchInfo(xml, index) {
  const parts = partsOf(parse(xml)), part = parts[index] || parts[0];
  const tr = part && part.querySelector("attributes > transpose"), clef = part && part.querySelector("attributes > clef");
  const chromatic = Math.round(+(text(tr, "chromatic") || 0)) || 0, octaves = Math.round(+(text(tr, "octave-change") || 0)) || 0;
  const semis = chromatic + 12 * octaves;
  return {
    transpose: parts.some((p) => p.querySelector("attributes > transpose")) ? semis : null,
    octaveOnly: semis !== 0 && semis % 12 === 0,
    clef8: !!clef && text(clef, "sign") === "G" && +(text(clef, "clef-octave-change") || 0) === 1,
  };
}

export function writtenShift(info, instrument, scoreFor) {
  const clef = info.clef8 ? -12 : 0;
  if (info.transpose != null) {
    // A recorder reads a part written for a guitar or another recorder as it is, whatever octave that sounds in
    const own = info.octaveOnly && !instrument.fromConcert ? 0 : info.transpose;
    return { semis: own + instrument.fromConcert + clef, how: "file" };
  }
  if (scoreFor === "concert" && instrument.fromConcert) return { semis: instrument.fromConcert + clef, how: "concert" };
  return { semis: clef, how: "instrument" };
}

const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function asWritten(xml, low) {
  const doc = parse(xml);
  for (const part of partsOf(doc)) {
    part.querySelectorAll("attributes > transpose").forEach((x) => x.remove());
    const clefs = Array.from(part.querySelectorAll("attributes > clef"));
    if (!clefs.length || clefs.some((c) => text(c, "sign") === "percussion" || +(c.getAttribute("number") || 1) > 1)) continue;
    const midis = Array.from(part.querySelectorAll("note > pitch")).map((p) =>
      (+text(p, "octave") + 1) * 12 + SEMI[text(p, "step")] + (+text(p, "alter") || 0)).sort((a, b) => a - b);
    if (midis.length && midis[midis.length >> 1] < low) continue;
    clefs.forEach((c, i) => {
      if (i) { c.remove(); return; }
      c.textContent = "";
      for (const [name, value] of [["sign", "G"], ["line", "2"]]) {
        const el = doc.createElement(name); el.textContent = value; c.appendChild(el);
      }
    });
  }
  return serialize(doc);
}

// Letters (diatonic steps) for the semitones left after whole octaves
const DIATONIC = [0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6];
export function withTransposition(xml, soundingOffset) {
  if (!soundingOffset) return xml;
  const doc = parse(xml), sign = Math.sign(soundingOffset), size = Math.abs(soundingOffset);
  for (const part of partsOf(doc)) {
    const a = part.querySelector("measure > attributes");
    if (!a) continue;
    kids(a, "transpose").forEach((x) => x.remove());
    const tr = doc.createElement("transpose");
    const add = (name, value) => { const el = doc.createElement(name); el.textContent = String(value); tr.appendChild(el); };
    add("diatonic", sign * DIATONIC[size % 12] || 0);
    add("chromatic", sign * (size % 12) || 0);
    if (size >= 12) add("octave-change", sign * Math.floor(size / 12));
    // After the clef and <staff-details>, before <directive> and <measure-style>
    a.insertBefore(tr, kids(a, "directive")[0] || kids(a, "measure-style")[0] || null);
  }
  return serialize(doc);
}
