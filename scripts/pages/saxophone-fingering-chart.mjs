// Alto and tenor saxophone: all the notes of the app, the keys, the sounding pitches, and the alternates.
// The charts come from docs/fingerings.json.
import { link } from "./parts.mjs";
import { chart, instrument, cards, jump, picture, noteName, anchor, staffDefs, must, table, CSS } from "./charts.mjs";
import { describe, fingeringsOf } from "../../public/sheetmusicfingerings/fingerings.mjs";

const X = chart("sax"), ALTO = instrument("alto-sax").soundingOffset, TENOR = instrument("tenor-sax").soundingOffset;
const keys = (m) => X.notes[m].keys.join(" ");
must(Object.keys(X.notes).length === 33 && X.notes[58] && X.notes[90].requires === "highFs", "sax: 33 notes, B♭3 to F#6");
must(ALTO === -9 && TENOR === -14, "alto a major sixth lower, tenor a major ninth lower");
for (let m = 62; m <= 73; m++) must(keys(m + 12) === ("octave " + keys(m)).trim(), "the octave key repeats " + X.notes[m].note);
must(keys(73) === "" && keys(74) === "octave L1 L2 L3 R1 R2 R3", "C#5 all open, D5 six fingers and the octave key");

const KEYS = [
  ["octave", "左手の親指。基本的にレ（D5）から上の音で使う", "Left thumb. Used, as a rule, for D5 and above"],
  ["Gs", "左手の小指", "Left little finger"],
  ["lowCs", "左手の小指", "Left little finger"],
  ["lowB", "左手の小指", "Left little finger"],
  ["lowBb", "左手の小指", "Left little finger"],
  ["Eb", "右手の小指（上のキー）", "Right little finger, the upper key"],
  ["lowC", "右手の小指（下のキー）", "Right little finger, the lower key"],
  ["bis", "左手の人さし指で、1 と一緒に押す小さいキー", "The small key pressed by the left index finger together with 1"],
  ["sideBb", "右手の人さし指の付け根のあたり（いちばん下）", "Side of the right hand, the lowest of the three"],
  ["sideC", "右手の人さし指の付け根のあたり（真ん中）", "Side of the right hand, the middle one"],
  ["highE", "右手の人さし指の付け根のあたり（いちばん上）", "Side of the right hand, the highest one"],
  ["palmD", "左手の手のひら", "Left palm"],
  ["palmEb", "左手の手のひら", "Left palm"],
  ["palmF", "左手の手のひら", "Left palm"],
  ["frontF", "左手の人さし指", "Left index finger"],
  ["sideFs", "右手", "Right hand"],
  ["highFs", "右手（ない楽器もある）", "Right hand (not on every saxophone)"],
];
const keyTable = (lang) => `<ul class="fing">
${KEYS.map(([k, ja, en]) => `<li>${picture("sax", { keys: [k] }, 84)}<h4>${describe("sax", { keys: [k] }, lang)}</h4><p>${lang === "ja" ? ja : en}</p></li>`).join("\n")}
</ul>`;

const soundTable = (lang) => table(`<table>
<thead><tr><th scope="col">${lang === "ja" ? "楽譜の音" : "Written"}</th><th scope="col">${lang === "ja" ? "アルト" : "Alto sounds"}</th><th scope="col">${lang === "ja" ? "テナー" : "Tenor sounds"}</th></tr></thead>
<tbody>
${Array.from({ length: 12 }, (_, i) => 60 + i).map((m) => `<tr><th scope="row">${noteName(lang, m)}</th><td>${noteName(lang, m + ALTO)}</td><td>${noteName(lang, m + TENOR)}</td></tr>`).join("\n")}
</tbody>
</table>`);

const WHEN = {
  66: ["ファとファ♯ を続けて動くとき（半音階など）", "Moving straight between F and F♯, as in a chromatic scale"],
  70: ["ビスキーは、シやドが前後にないとき（ヘ長調・変ロ長調の曲や、跳ぶ動き）。左手 1＋右手 1 は、ファと行き来するとき", "Bis when no B or C comes right before or after (pieces in F or B♭, leaps). Left 1 + right 1 when going to and from F"],
  72: ["シとドを速く行き来するとき（トリルなど）", "Moving quickly between B and C, as in a trill"],
  88: ["高いラ・シ・ドから跳ぶとき", "Leaping from high A, B, or C"],
  89: ["高いラ・シ・ドから跳ぶとき", "Leaping from high A, B, or C"],
};
const altNotes = Object.keys(X.notes).filter((m) => X.notes[m].alternates.length);
for (const m of altNotes) must(WHEN[m] || WHEN[m - 12], "an alternate without advice: " + X.notes[m].note);
const altTable = (lang) => table(`<table class="pics stack">
<thead><tr><th scope="col">${lang === "ja" ? "音" : "Note"}</th><th scope="col">${lang === "ja" ? "運指" : "Fingerings"}</th><th scope="col">${lang === "ja" ? "替え指が便利なとき" : "When the alternate helps"}</th></tr></thead>
<tbody>
${Object.keys(WHEN).map((m) => {
  const label = (i) => (lang === "ja" ? ["ふつう", "替え指"] : ["Usual", "Alternate"])[i ? 1 : 0];
  const all = fingeringsOf(X, m).map((f, i) => `<div class="way"><b>${label(i)}</b>${picture("sax", f, 96)}<small>${describe("sax", f, lang)}</small></div>`);
  return `<tr><th scope="row"><a href="#${anchor(X.notes[m].note)}">${noteName(lang, +m)}</a></th><td><div class="alts">${all.join("")}</div></td><td class="wrap">${WHEN[m][lang === "ja" ? 0 : 1]}</td></tr>`;
}).join("\n")}
</tbody>
</table>`);

const chartHtml = (lang) => {
  const ja = lang === "ja";
  return `${staffDefs}
${jump(lang, X)}
<h3>${ja ? "低い音（シ♭〜ド♯）" : "Low notes (B♭ to C♯)"}</h3>
${cards(lang, X, 58, 61)}
<h3>${ja ? "オクターブキーを使わない音（レ〜ド♯）" : "Without the octave key (D to C♯)"}</h3>
${cards(lang, X, 62, 73)}
<h3>${ja ? "オクターブキーを押す音（レ〜ド♯）" : "With the octave key (D to C♯)"}</h3>
${cards(lang, X, 74, 85)}
<h3>${ja ? "パームキーを使う高い音（レ〜ファ♯）" : "High notes with the palm keys (D to F♯)"}</h3>
${cards(lang, X, 86, 90, null, { 90: ja ? "この指は、高い F♯ キーのある楽器用です。キーがない楽器では、フロントFキーを使う替え指があります。先生や楽器の運指表で確かめてください。" : "This fingering is for saxophones with a high F♯ key. Without it, there are alternates that use the front F key: ask a teacher or see the chart for your instrument." })}`;
};
const css = CSS + `
    .alts { display: flex; gap: 10px; }
    .alts .way { flex: 1; min-width: 84px; white-space: normal; text-align: center; }
    .alts .way b { display: block; margin-bottom: 4px; font-size: 12px; }`;

export default {
  slug: "saxophone-fingering-chart",
  published: "2026-12-30",
  modified: "2026-12-30",
  css,
  en: {
    title: "Saxophone Fingering Chart for Alto and Tenor: All 33 Notes with Alternates",
    heading: "Saxophone fingering chart (alto and tenor)",
    nav: "Saxophone fingering chart",
    description: "Saxophone fingering chart from low B♭ to high F♯, the same for alto and tenor sax. With a picture of every key, the notes that really sound (concert pitch), and when to use alternate fingerings such as bis B♭ and side C.",
    body: () => `
<p class="lead">All the notes from low B♭ to high F♯. The alto and the tenor saxophone use the same fingerings for the same written notes, so one chart serves both. What differs is the pitch that comes out: see the table below the chart.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol>
  <li><a href="#read">How to read the pictures</a></li>
  <li><a href="#chart">The chart</a></li>
  <li><a href="#sound">Which note really sounds</a></li>
  <li><a href="#alternates">Alternate fingerings</a></li>
  <li><a href="#tips">Notes that often go wrong</a></li>
</ol></nav>

<h2 id="read">How to read the pictures</h2>
<p>The six circles are the main keys: 1, 2, 3 of the left hand above the line and 1, 2, 3 of the right hand below it. <b>Black</b> is pressed, <b>white</b> is not. The other keys are drawn where the hand finds them, and only when one of their group is used:</p>
${keyTable("en")}

<h2 id="chart">The chart</h2>
<p>The names are the written notes, as you read them in saxophone music. C4 is the C on the first ledger line below the staff.</p>
${chartHtml("en")}

<h2 id="sound">Which note really sounds</h2>
<p>When you finger C, a piano has to play E♭ to match an alto, and B♭ to match a tenor. The alto sounds a major sixth lower than written, the tenor a major ninth (an octave and a whole step).</p>
${soundTable("en")}
<p>That is why a piano or vocal score has to be rewritten before you play it together with others: see ${link("en", "transposing-for-saxophone", "how to transpose piano and vocal music for saxophone")}.</p>

<h2 id="alternates">Alternate fingerings</h2>
<p>Some notes can be played in more than one way. The usual fingering is always correct. An alternate is worth learning when it saves an awkward movement. The same alternates work an octave higher with the octave key.</p>
${altTable("en")}
<p>For B♭, a common rule of thumb is: side key when the line moves by step through B or C, bis key otherwise. Teachers differ on this, so ask yours which one to learn first.</p>

<h2 id="tips">Notes that often go wrong</h2>
<ul>
  <li><b>From C♯ to D.</b> <a href="#cs5">C♯5</a> is played with no keys at all, and the next note, <a href="#d5">D5</a>, with six fingers and the octave key. Practice the two slowly until all the fingers land together.</li>
  <li><b>Low notes jump up an octave.</b> For <a href="#bb3">B♭3</a> to <a href="#cs4">C♯4</a> every key must close completely. Press gently but fully, and loosen the jaw a little instead of blowing harder. If it still fails, ask for the pads to be checked for leaks.</li>
  <li><b>D and above with the octave key.</b> From D to C♯ the fingers are the same as an octave lower, so the octave key is the only new thing to remember.</li>
  <li><b>High D and above.</b> The palm keys open one after another: D, E♭, then F. Keep the other fingers close to their keys.</li>
</ul>
<p>The reference for this chart is <a href="${X.source}" rel="noopener">MuseScore's saxophone fingering chart</a>. Some notes have further alternates that are not listed here. The best fingering for a high note can vary with the make and model of the saxophone and with the player, so follow the chart that came with yours if it differs.</p>
`,
  },
  ja: {
    title: "サックスの運指表：アルト・テナー共通の全33音と替え指（実音の対応表つき）",
    heading: "サックスの運指表（アルト・テナー共通）",
    nav: "サックスの運指表",
    description: "アルトサックス・テナーサックス共通の運指表。低いシ♭から高いファ♯まで全 33 音を図で紹介。キーの名前と場所、実際に鳴る音（実音）の対応表、ビスキー・サイドキーなど替え指の使い分けもまとめました。",
    body: () => `
<p class="lead">低いシ♭ から高いファ♯ までの全 33 音です。アルトサックスとテナーサックスは、楽譜の同じ音を同じ指で吹くので、1 つの表で両方に使えます。ちがうのは実際に鳴る高さで、運指表の下に対応表があります。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol>
  <li><a href="#read">図の見方とキーの名前</a></li>
  <li><a href="#chart">運指表</a></li>
  <li><a href="#sound">実際に鳴る音（実音）</a></li>
  <li><a href="#alternates">替え指の使い分け</a></li>
  <li><a href="#tips">つまずきやすい音</a></li>
</ol></nav>

<h2 id="read">図の見方とキーの名前</h2>
<p>6 つの丸が主なキーです。線の上が左手の 1・2・3、線の下が右手の 1・2・3 です。<b>黒</b>が押すキー、<b>白</b>が離すキーです。ほかのキーは、手の位置に合わせた場所に、同じ組のどれかを使うときだけ描いています。</p>
${keyTable("ja")}

<h2 id="chart">運指表</h2>
<p>音名は、サックスの楽譜に書かれた音です。C4 は、五線の下の 1 本目の加線のドです。</p>
${chartHtml("ja")}

<h2 id="sound">実際に鳴る音（実音）</h2>
<p>サックスでドの指を押さえて吹くと、アルトではピアノのミ♭、テナーではピアノのシ♭ の音が鳴ります。アルトは楽譜より長 6 度、テナーは長 9 度（1 オクターブと 1 音）低く鳴る楽器です。</p>
${soundTable("ja")}
<p>そのため、ピアノや歌の楽譜をほかの人と一緒に吹くには、サックス用に書き直す必要があります。やり方は${link("ja", "transposing-for-saxophone", "ピアノ・歌の楽譜をサックス用に移調する方法")}をご覧ください。</p>

<h2 id="alternates">替え指の使い分け</h2>
<p>同じ音を、ちがう指で出せることがあります。ふつうの運指で吹いて間違いではありません。指の動きが楽になるところで使います。オクターブキーを押す高い音でも、同じ替え指が使えます。</p>
${altTable("ja")}
<p>シ♭ は、「シやドへ順番に動くときはサイドキー、それ以外はビスキー」がひとつの目安です。どちらを先に覚えるかは先生によって考えがちがうので、習っている人は聞いてみてください。</p>

<h2 id="tips">つまずきやすい音</h2>
<ul>
  <li><b>ド♯ からレへ</b>：<a href="#cs5">ド♯（C♯5）</a>はどのキーも押さず、次の<a href="#d5">レ（D5）</a>は 6 本の指とオクターブキーを全部押します。指が同時に下りるまで、ゆっくり行き来して練習します。</li>
  <li><b>低い音がひっくり返る</b>：<a href="#bb3">シ♭（B♭3）</a>から<a href="#cs4">ド♯（C♯4）</a>は、すべてのキーがきちんと閉じないと出ません。力まずに最後まで押さえ、息を強くするより、あごの力を少しゆるめてみてください。それでも出ないときは、タンポ（キーの裏のふた）にすきまがないか、楽器店で見てもらいましょう。</li>
  <li><b>オクターブキーを押す音</b>：レからド♯ までは、1 オクターブ下と同じ指です。オクターブキーを足すだけ、と覚えられます。</li>
  <li><b>高いレから上</b>：左手のパームキーを、D・E♭・F の順に足していきます。使わない指もキーの近くに置いておきます。</li>
</ul>
<p>この表は、<a href="${X.source}" rel="noopener">MuseScore のサックスの運指表</a>を参考にしました。ここに載せていない替え指もあります。高い音は、楽器のメーカーや機種、吹く人によって出やすい指がちがうことがあります。お使いの楽器に付いている運指表とちがうときは、そちらを優先してください。</p>
`,
  },
};
