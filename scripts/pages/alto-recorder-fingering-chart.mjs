// Alto recorder: all the notes of the app, and how it relates to the soprano. The charts come from docs/fingerings.json.
import { link } from "./parts.mjs";
import { chart, cards, jump, picture, noteName, shortName, anchor, staffDefs, must, table, CSS } from "./charts.mjs";
import { describe } from "../../public/sheetmusicfingerings/fingerings.mjs";

const A = chart("recorder-f-baroque"), S = chart("recorder-c-baroque");
must(Object.keys(A.notes).length === 27 && A.notes[65] && A.notes[91], "alto: 27 notes, F4 to G6");
// The same fingers, written a fourth (5 semitones) higher
const sameHoles = (m) => JSON.stringify(S.notes[m].holes) === JSON.stringify(A.notes[+m + 5].holes);
must(Object.keys(S.notes).every(sameHoles), "alto = soprano fingering, a fourth higher on paper");
must(A.notes[90].bell === "closed" && Object.values(A.notes).filter((n) => n.bell).length === 1, "alto: only F#6 closes the bell");
must(A.notes[80].holes[0] === undefined && A.notes[81].holes[0] === "pinch", "the thumb is pinched from A5");

const sameTable = (lang) => table(`<table class="pics">
<thead><tr><th scope="col">${lang === "ja" ? "ソプラノ" : "Soprano"}</th><th scope="col">${lang === "ja" ? "同じ指" : "Same fingers"}</th><th scope="col">${lang === "ja" ? "アルト" : "Alto"}</th><th scope="col" class="words">${lang === "ja" ? "押さえる穴" : "Holes"}</th></tr></thead>
<tbody>
${[60, 62, 64, 65, 66, 67, 69, 71, 72, 74].map((m) => `<tr><th scope="row">${noteName(lang, m)} <small>${shortName(S.notes[m].note)}</small></th><td>${picture("recorder", S.notes[m], 72)}</td><td><a href="#${anchor(A.notes[m + 5].note)}">${noteName(lang, m + 5)}</a> <small>${shortName(A.notes[m + 5].note)}</small></td><td class="wrap words">${describe("recorder", S.notes[m], lang)}</td></tr>`).join("\n")}
</tbody>
</table>`);

const chartHtml = (lang) => {
  const ja = lang === "ja";
  return `${staffDefs}
${jump(lang, A)}
<h3>${ja ? "低い音（ファ〜ミ）" : "Low notes (F to E)"}</h3>
${cards(lang, A, 65, 76)}
<h3>${ja ? "真ん中の音（高いファ〜ミ）" : "Middle notes (F to E, one octave up)"}</h3>
${cards(lang, A, 77, 88)}
<h3>${ja ? "いちばん高い音" : "The highest notes"}</h3>
${cards(lang, A, 89, 91, null, { 90: ja ? "足部管の先は、いすに座ってひざに当てるとふさげます。" : "Close the end against your knee while sitting." })}`;
};

export default {
  slug: "alto-recorder-fingering-chart",
  published: "2026-12-30",
  modified: "2026-12-30",
  css: CSS,
  en: {
    title: "Alto Recorder Fingering Chart: All 27 Notes, and Switching from Soprano",
    heading: "Alto recorder fingering chart",
    nav: "Alto recorder fingering chart",
    description: "Fingering chart for the alto (treble) recorder with Baroque fingering, from low F to high G with every sharp and flat, plus a table for soprano players: which note the fingers you already know give on the alto.",
    body: () => `
<p class="lead">Every note of the alto (treble) recorder with Baroque fingering, from low F to high G, with all the sharps and flats. If you already play the soprano, start with the comparison: you know all these fingerings, they only have new names.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol>
  <li><a href="#soprano">Coming from the soprano</a></li>
  <li><a href="#read">How to read the pictures</a></li>
  <li><a href="#chart">The chart</a></li>
  <li><a href="#tips">Notes that often go wrong</a></li>
</ol></nav>

<h2 id="soprano">Coming from the soprano</h2>
<p>With all holes closed, the soprano plays C and the alto plays F. Every fingering keeps that distance: the note is <b>written a fourth higher</b> on the alto (C becomes F, D becomes G), and it <b>sounds a fifth lower</b>, because soprano music sounds an octave higher than it is written and alto music sounds as written.</p>
<p>With Baroque fingering on both:</p>
${sameTable("en")}
<p>Two rows need attention. The soprano's forked <b>F</b> is <b>B♭</b> on the alto, and the soprano's <b>F♯</b> is the alto's plain <b>B</b>. So even in a piece without sharps or flats, every B uses the “F♯ fingering”.</p>
<p>It helps to learn the alto by reading its own notes from the start, not by translating from the soprano note by note. Translating works at a slow tempo and falls apart at a fast one.</p>

<h2 id="read">How to read the pictures</h2>
<ul>
  <li><b>Black</b> is a covered hole and <b>white</b> an open one. The hole on the left is the <b>thumb hole</b> (0). The others are 1 to 7 from the top: 1, 2, 3 for the left hand and 4, 5, 6, 7 for the right.</li>
  <li><b>A half-black thumb hole</b> means “slightly open” (pinching).</li>
  <li><b>Holes 6 and 7</b> are two small holes. When only one is black, cover just that one.</li>
  <li><b>A black bar at the bottom</b> means the end of the recorder is closed.</li>
</ul>
<p>This chart is for Baroque (English) fingering, the usual kind for the alto.</p>

<h2 id="chart">The chart</h2>
${chartHtml("en")}

<h2 id="tips">Notes that often go wrong</h2>
<ul>
  <li><b>Low F and G do not speak.</b> The holes are farther apart than on the soprano, and a small leak is enough to spoil the low notes. Turn the foot joint so that hole 7 lies under your little finger, and blow slowly.</li>
  <li><b>B♭ and B.</b> <a href="#bb4">B♭4</a> is 0 1 2 3 4 · 6 7, and <a href="#b4">B4</a> is 0 1 2 3 · 5 6. In F major, a common key for the alto, every B is flat.</li>
  <li><b>High A and above.</b> From <a href="#a5">A5</a> up, the thumb hole is slightly open. Keep the gap narrow.</li>
  <li><b><a href="#fs6">F♯6</a></b> is the hardest note here: it needs the end of the recorder closed. Beginner's music rarely uses it.</li>
</ul>
<p>The soprano's notes, with Baroque and German fingering, are in the ${link("en", "soprano-recorder-fingering-chart", "soprano recorder chart")}.</p>
<p>The fingerings were checked against <a href="${A.source}" rel="noopener">Yamaha's chart</a> (PDF in Japanese). The best fingering for a high note can vary from one recorder to another, so follow the chart that came with yours if it differs.</p>
`,
  },
  ja: {
    title: "アルトリコーダーの運指表：全27音（♯・♭つき）とソプラノとの違い",
    heading: "アルトリコーダーの運指表",
    nav: "アルトリコーダーの運指表",
    description: "アルトリコーダー（バロック式）の運指表。低いファから高いソまで、♯・♭ を含む全 27 音を図で紹介。ソプラノリコーダーと同じ指でどの音が出るかの対応表と、シ♭・シなどつまずきやすい音のコツもまとめました。",
    body: () => `
<p class="lead">アルトリコーダー（バロック式）の低いファから高いソまで、♯・♭ を含む全 27 音の押さえ方です。ソプラノリコーダーを吹いたことがあれば、指はもう知っているものばかりです。同じ指で出る音の名前がちがうだけなので、まず対応表を見てください。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol>
  <li><a href="#soprano">ソプラノリコーダーとの違い</a></li>
  <li><a href="#read">図の見方</a></li>
  <li><a href="#chart">運指表</a></li>
  <li><a href="#tips">つまずきやすい音</a></li>
</ol></nav>

<h2 id="soprano">ソプラノリコーダーとの違い</h2>
<p>穴を全部ふさぐと、ソプラノは「ド」、アルトは「ファ」になります。ほかの指も同じ関係で、アルトでは<b>楽譜の上で 4 度高い音</b>（ド→ファ、レ→ソ）として書きます。実際に鳴る音は、ソプラノより<b>5 度低く</b>なります。ソプラノの楽譜は鳴る音より 1 オクターブ低く書き、アルトの楽譜は鳴る高さのまま書くためです。</p>
<p>どちらもバロック式の場合です。</p>
${sameTable("ja")}
<p>気を付けたいのは 2 つです。ソプラノの<b>ファ</b>の指はアルトでは<b>シ♭</b>に、ソプラノの<b>ファ♯</b>の指はアルトの<b>シ</b>になります。♯ も ♭ もない曲でも、シが出てくるたびに「ファ♯ の指」を使います。</p>
<p>ソプラノの音に置きかえて考えるより、はじめからアルトの楽譜の音と指を結び付けて覚えるのがおすすめです。置きかえる方法は、速い曲になると間に合わなくなります。</p>

<h2 id="read">図の見方</h2>
<ul>
  <li><b>黒</b>がふさぐ穴、<b>白</b>があける穴です。左にある穴は、裏側の<b>親指の穴</b>（0）です。ほかは上から 1〜7 で、1・2・3 は左手、4・5・6・7 は右手で押さえます。</li>
  <li><b>親指の穴が半分だけ黒い</b>ときは、少しだけあけます（サミング）。</li>
  <li><b>6 と 7 は、小さい穴が 2 つ</b>並んだ形です。片方だけ黒いときは、その 1 つだけをふさぎます。</li>
  <li><b>いちばん下の黒い線</b>は、足部管の先をふさぐ印です。</li>
</ul>
<p>この表は、アルトで一般的なバロック式（イギリス式）のものです。</p>

<h2 id="chart">運指表</h2>
${chartHtml("ja")}

<h2 id="tips">つまずきやすい音</h2>
<ul>
  <li><b>低いファやソが出ない</b>：ソプラノより穴の間が広く、少しのすきまでも低い音は出なくなります。足部管を回して 7 の穴を小指の下に合わせ、ゆっくり息を入れてください。</li>
  <li><b>シ♭ とシ</b>：<a href="#bb4">シ♭（B♭4）</a>は「0・1・2・3・4 と 6・7」、<a href="#b4">シ（B4）</a>は「0・1・2・3 と 5・6」です。アルトでよく使うヘ長調では、シにいつも ♭ が付きます。</li>
  <li><b>高いラから上</b>：<a href="#a5">高いラ（A5）</a>からは、親指の穴を少しだけあけます。すきまはせまくします。</li>
  <li><b><a href="#fs6">高いファ♯（F♯6）</a></b>：足部管の先もふさぐ、この表でいちばん難しい音です。はじめのうちの曲にはほとんど出てきません。</li>
</ul>
<p>ソプラノの押さえ方は、${link("ja", "soprano-recorder-fingering-chart", "ソプラノリコーダーの運指表")}（バロック式・ジャーマン式）をご覧ください。</p>
<p>運指は、<a href="${A.source}" rel="noopener">ヤマハの運指表</a>（PDF）と照らし合わせました。高い音は楽器によって出やすい指がちがうことがあります。お使いのリコーダーに付いている運指表とちがうときは、そちらを優先してください。</p>
`,
  },
};
