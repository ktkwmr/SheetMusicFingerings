// Joining the pages of a score, and the groups of systems of one page, into one score.
// Copied from Part Practice Player (ktkwmr/PartPracticePlayer, public/partpracticeplayer/parts.mjs: splitFragments,
// mergeFragments and the helpers they use). Fix bugs in both.
//
//   splitFragments(text)  the engine writes the groups of systems of one page whose systems have different
//                         numbers of staves as several scores joined with FRAGMENT_MARK (engine/python/smp_omr.py)
//   mergeFragments(xmls)  pages and groups -> one score. The parts of each are matched to the parts of the one
//                         with the most parts (a grand staff to a grand staff, the other staves in order by
//                         range); a part missing from one gets whole-measure rests there.

const kids = (el, name) => Array.from(el.children).filter((c) => c.localName === name);
const text = (el, sel) => { const x = el && el.querySelector(sel); return x ? x.textContent.trim() : null; };
const STEP_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const parse = (xml) => new DOMParser().parseFromString(xml, "application/xml");
const serialize = (doc) => new XMLSerializer().serializeToString(doc);

// The engine writes the groups of systems of one page as several scores, separated by this
export const FRAGMENT_MARK = "<!--ppp-fragment-->";
export const splitFragments = (text) => String(text).split(FRAGMENT_MARK).map((s) => s.trim()).filter(Boolean);

// ---------- Notes of a <part>: average pitch, used to match and name parts ----------
function pitchOf(n) {
  const step = text(n, "pitch step");
  if (!step) return null;
  return (+(text(n, "pitch octave")) + 1) * 12 + STEP_PC[step] + Math.round(+(text(n, "pitch alter") || 0));
}

function partStats(partEl) {
  let staves = 1, sum = 0, count = 0;
  partEl.querySelectorAll("attributes staves").forEach((x) => { staves = Math.max(staves, +x.textContent || 1); });
  partEl.querySelectorAll("note").forEach((n) => { const p = pitchOf(n); if (p != null) { sum += p; count++; } });
  return { staves, mean: count ? sum / count : null, count };
}

// Length of a measure in its divisions (the furthest point any note or forward reaches)
function measureLength(m) {
  let pos = 0, max = 0, last = 0;
  for (const el of Array.from(m.children)) {
    const name = el.localName;
    if (name === "backup") pos -= +(text(el, "duration") || 0);
    else if (name === "forward") { pos += +(text(el, "duration") || 0); max = Math.max(max, pos); }
    else if (name === "note") {
      if (el.querySelector("grace")) continue;
      const d = +(text(el, "duration") || 0);
      if (el.querySelector("chord")) { max = Math.max(max, last + d); continue; }
      last = pos; pos += d; max = Math.max(max, pos);
    }
  }
  return max;
}
function divisionsBefore(partEl, index) {
  let d = 1;
  kids(partEl, "measure").slice(0, index + 1).forEach((m) => { m.querySelectorAll("attributes divisions").forEach((x) => { d = +x.textContent || d; }); });
  return d;
}

// Order-preserving match of k parts into n slots (k <= n), cheapest in type and range
function matchParts(frag, ref) {
  const k = frag.length, n = ref.length;
  const cost = (a, b) => (a.staves !== b.staves ? 1000 : a.mean == null || b.mean == null ? 6 : Math.abs(a.mean - b.mean));
  // best[i][j]: the first i parts in the first j slots
  const best = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(Infinity));
  const from = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(null));
  for (let j = 0; j <= n; j++) best[0][j] = 0;
  for (let i = 1; i <= k; i++) {
    for (let j = i; j <= n; j++) {
      const skip = best[i][j - 1], take = best[i - 1][j - 1] + cost(frag[i - 1], ref[j - 1]);
      if (take <= skip) { best[i][j] = take; from[i][j] = "take"; } else { best[i][j] = skip; from[i][j] = "skip"; }
    }
  }
  const map = new Array(k);
  for (let i = k, j = n; i > 0; j--) { if (from[i][j] === "take") { map[i - 1] = j - 1; i--; } }
  return map; // fragment part -> slot
}

export function mergeFragments(xmls) {
  const docs = xmls.map(parse);
  const partsOf = (d) => Array.from(d.querySelectorAll("score-partwise > part"));
  const stats = docs.map((d) => partsOf(d).map(partStats));
  let refIndex = 0;
  stats.forEach((s, i) => { if (s.length > stats[refIndex].length) refIndex = i; });
  if (docs.length === 1) return xmls[0];
  const ref = docs[refIndex], refParts = partsOf(ref), refStats = stats[refIndex];
  // The slots' own measures are collected first, then written into the reference score
  const slotMeasures = refParts.map(() => []);
  const firstAttrs = refParts.map((p) => { const m = kids(p, "measure")[0]; const a = m && kids(m, "attributes")[0]; return a ? a.cloneNode(true) : null; });
  let number = 0;
  docs.forEach((d, di) => {
    const parts = partsOf(d), map = di === refIndex ? parts.map((_, i) => i) : matchParts(stats[di], refStats);
    const count = parts.length ? kids(parts[0], "measure").length : 0;
    const slotOf = new Array(refParts.length).fill(-1);
    map.forEach((slot, i) => { if (slot != null) slotOf[slot] = i; });
    for (let k = 0; k < count; k++) {
      // The length of this measure, and the divisions it is counted in, from the fragment's parts
      let len = 0, div = 1;
      parts.forEach((p) => { const m = kids(p, "measure")[k]; if (!m) return; const dv = divisionsBefore(p, k), l = measureLength(m); if (l / dv > len / div) { len = l; div = dv; } });
      refParts.forEach((_, slot) => {
        const src = slotOf[slot] >= 0 ? kids(parts[slotOf[slot]], "measure")[k] : null;
        let m;
        if (src) m = ref.importNode(src, true);
        else {
          // Not in this fragment: whole-measure rests (with the slot's attributes when it is its first measure)
          m = ref.createElement("measure");
          const first = slotMeasures[slot].length === 0 && firstAttrs[slot];
          const refDiv = first ? +(text(firstAttrs[slot], "divisions") || div) : null;
          let xml = "";
          const dur = Math.max(1, Math.round(first ? len * refDiv / div : len));
          if (!first) xml += `<attributes><divisions>${div}</divisions></attributes>`;
          const staves = refStats[slot].staves;
          for (let s = 1; s <= staves; s++) {
            if (s > 1) xml += `<backup><duration>${dur}</duration></backup>`;
            xml += `<note><rest measure="yes"/><duration>${dur}</duration><voice>${(s - 1) * 4 + 1}</voice>${staves > 1 ? `<staff>${s}</staff>` : ""}</note>`;
          }
          m.innerHTML = xml;
          if (first) m.insertBefore(firstAttrs[slot].cloneNode(true), m.firstChild);
        }
        m.setAttribute("number", String(number + k + 1));
        // Each fragment starts a new system
        if (k === 0 && number > 0) {
          const pr = kids(m, "print")[0] || ref.createElement("print");
          pr.setAttribute("new-system", "yes");
          if (!pr.parentNode) m.insertBefore(pr, m.firstChild);
        }
        slotMeasures[slot].push(m);
      });
    }
    number += count;
  });
  refParts.forEach((p, slot) => {
    kids(p, "measure").forEach((m) => m.remove());
    slotMeasures[slot].forEach((m) => p.appendChild(m));
  });
  return serialize(ref);
}
