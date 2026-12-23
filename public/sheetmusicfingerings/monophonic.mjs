// One note at a time: a recorder or a saxophone cannot play chords, so of the notes that sound together
// one is kept (the top or the bottom one). Needs no DOM.
//
// notes: [{ start, dur, midi, … }] in any order (score-model.mjs; one part) · pick: "top" or "bottom"
//  - Notes that start together: the highest ("top") or the lowest ("bottom") stays
//  - A note that starts while another is held: if it is further that way (higher for "top"), the held one is cut
//    there; otherwise the new one is left out
//  - A note that starts where the one before ends does not overlap it
// Returns { notes, dropped, chordCount, changed }: the notes kept (copies, by start), the ones left out,
// at how many places something was left out, and whether anything is different (a cut note counts too)
export function monophonic(notes, pick = "top") {
  const better = pick === "bottom" ? (a, b) => a < b : (a, b) => a > b;
  const sorted = notes.map((n) => ({ ...n })).sort((a, b) => a.start - b.start || (better(a.midi, b.midi) ? -1 : a.midi === b.midi ? b.dur - a.dur : 1));
  const out = [], dropped = [];
  let changed = false;
  for (const n of sorted) {
    const last = out[out.length - 1];
    if (last && n.start < last.start + last.dur) {
      changed = true;
      // The same note in two voices is one note: nothing is lost
      if (n.start === last.start && n.midi === last.midi) continue;
      if (n.start === last.start || !better(n.midi, last.midi)) { dropped.push(n); continue; }
      last.dur = n.start - last.start;
    }
    out.push(n);
  }
  return { notes: out, dropped: dropped, chordCount: new Set(dropped.map((n) => n.start)).size, changed: changed };
}
