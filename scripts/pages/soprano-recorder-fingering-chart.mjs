// Soprano recorder: all the notes of the app, Baroque and German fingering. The charts come from docs/fingerings.json.
import { link } from "./parts.mjs";
import { chart, cards, jump, differing, picture, noteName, shortName, anchor, staffDefs, must, table, CSS } from "./charts.mjs";
import { describe } from "../../public/sheetmusicfingerings/fingerings.mjs";

const B = chart("recorder-c-baroque"), G = chart("recorder-c-german");
const holes = (c, m) => Object.keys(c.notes[m].holes).join("");
must(Object.keys(B.notes).length === 27 && B.notes[60] && B.notes[86], "soprano: 27 notes, C4 to D6");
must(holes(G, 65) === "01234" && holes(B, 65) === "0123467", "F on a German and a Baroque recorder");
must(B.notes[75].holes[0] === undefined && B.notes[76].holes[0] === "pinch", "the thumb is pinched from E5");
must(["62", "64", "67", "69", "71", "72"].every((m) => !differing(B, G).includes(m)), "the other low natural notes are the same");

const diffTable = (lang) => table(`<table class="pics">
<thead><tr><th scope="col">${lang === "ja" ? "音" : "Note"}</th><th scope="col">${lang === "ja" ? "バロック式" : "Baroque"}</th><th class="words"></th><th scope="col">${lang === "ja" ? "ジャーマン式" : "German"}</th><th class="words"></th></tr></thead>
<tbody>
${differing(B, G).map((m) => `<tr><th scope="row"><a href="#${anchor(B.notes[m].note)}">${noteName(lang, +m)}</a> <small>${shortName(B.notes[m].note)}</small></th>${[B, G].map((c) => `<td>${picture("recorder", c.notes[m], 84)}</td><td class="wrap words">${describe("recorder", c.notes[m], lang)}</td>`).join("")}</tr>`).join("\n")}
</tbody>
</table>`);

const chartHtml = (lang) => {
  const ja = lang === "ja";
  return `${staffDefs}
<input class="sys" type="radio" name="sys" id="sys-first" checked><input class="sys" type="radio" name="sys" id="sys-second">
<div class="sys-pick"><label for="sys-first">${ja ? "バロック式" : "Baroque"}</label><label for="sys-second">${ja ? "ジャーマン式" : "German"}</label></div>
${jump(lang, B)}
<h3>${ja ? "低い音（ド〜シ）" : "Low notes (C to B)"}</h3>
${cards(lang, B, 60, 71, G)}
<h3>${ja ? "真ん中の音（高いド〜シ）" : "Middle notes (C to B, one octave up)"}</h3>
${cards(lang, B, 72, 83, G)}
<h3>${ja ? "いちばん高い音" : "The highest notes"}</h3>
${cards(lang, B, 84, 86, G, { 85: ja ? "足部管の先もふさぐとする資料があります。" : "Some charts also close the end of the recorder." })}`;
};

export default {
  slug: "soprano-recorder-fingering-chart",
  published: "2026-12-30",
  modified: "2026-12-30",
  css: CSS,
  en: {
    title: "Soprano Recorder Fingering Chart: Baroque and German, All 27 Notes",
    heading: "Soprano recorder fingering chart (Baroque and German)",
    nav: "Soprano recorder fingering chart",
    description: "Fingering chart for the soprano (descant) recorder from low C to high D with every sharp and flat. Switch between Baroque (English) and German fingering, see which notes differ, and find out which recorder you have.",
    body: () => `
<p class="lead">Every note of the soprano (descant) recorder, from low C to high D, with all the sharps and flats. Baroque and German recorders finger some notes differently, F above all, so first find out which one you have.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol>
  <li><a href="#which">Baroque or German?</a></li>
  <li><a href="#read">How to read the pictures</a></li>
  <li><a href="#chart">The chart</a></li>
  <li><a href="#differ">The notes that differ</a></li>
  <li><a href="#tips">Notes that often go wrong</a></li>
</ol></nav>

<h2 id="which">Baroque or German?</h2>
<p>Play F with the thumb and fingers 1, 2, 3, 4, and compare it with F on a piano or a tuner app.</p>
<ul>
  <li><b>It is in tune: German.</b> F is simply the next finger lifted after E.</li>
  <li><b>It is too high: Baroque</b> (also called English). F also needs fingers 6 and 7, with 5 open.</li>
</ul>
<p>There are often other signs. Some makers print a <b>G</b> (German) or <b>B</b> (Baroque) on the back near the thumb hole, and on many recorders the fourth hole is larger than the fifth on a German one and smaller on a Baroque one. If you are buying one for school, ask the teacher which kind the class uses.</p>
<p>German fingering dates from the 1920s and makes the first scale, C major, easier. The price is paid later: F♯ and some other notes need more fingers.</p>

<h2 id="read">How to read the pictures</h2>
<ul>
  <li><b>Black</b> is a covered hole and <b>white</b> an open one. The hole on the left is the <b>thumb hole</b> on the back (0). The others are 1 to 7 from the top: 1, 2, 3 for the left hand and 4, 5, 6, 7 for the right.</li>
  <li><b>A half-black thumb hole</b> means “slightly open” (pinching). Bend the thumb so that its nail leaves a narrow gap.</li>
  <li><b>Holes 6 and 7</b> are drawn as two small holes, as on most recorders. When only one is black, cover just that one.</li>
  <li>The number after a name is the octave: C4 is the lowest C as it is written on the staff. The soprano recorder sounds an octave higher than written.</li>
</ul>

<h2 id="chart">The chart</h2>
<p>Choose your recorder. Notes marked “differs” are not the same on the two kinds.</p>
${chartHtml("en")}

<h2 id="differ">The notes that differ</h2>
<p>Of the 27 notes, ${differing(B, G).length} are fingered differently. The others are the same on both recorders.</p>
${diffTable("en")}

<h2 id="tips">Notes that often go wrong</h2>
<ul>
  <li><b>Low C and D squeak.</b> Either a hole is not quite closed or you are blowing too hard. Cover the holes with the soft pads of the fingers, not the tips, and blow gently, as if warming your hands.</li>
  <li><b>High E and above do not speak.</b> From <a href="#e5">E5</a> up, the thumb hole is slightly open. If the gap is too wide the note breaks, so make it smaller before you blow harder.</li>
  <li><b>High E♭ (<a href="#eb5">E♭5</a>) feels upside down.</b> The thumb and finger 1 are open and 2 to 6 are down. Practice moving from <a href="#d5">D5</a>, where only finger 2 is down.</li>
  <li><b>F and F♯ get mixed up.</b> On a Baroque recorder, F is 0 1 2 3 4 · 6 7 and F♯ is 0 1 2 3 · 5 6: the open hole moves up by one.</li>
</ul>
<p>If a note in your music has a sharp or flat you did not expect, look at the key signature: see ${link("en", "sharps-and-flats", "sharps, flats, and key signatures")}. For the alto recorder the same fingers give other notes: see the ${link("en", "alto-recorder-fingering-chart", "alto recorder chart")}.</p>
<p>The fingerings were checked against Yamaha's charts (<a href="${B.source}" rel="noopener">Baroque</a>, <a href="${G.source}" rel="noopener">German</a>, PDF in Japanese). The best fingering for a high note can vary from one recorder to another, so follow the chart that came with yours if it differs.</p>
`,
  },
  ja: {
    title: "ソプラノリコーダーの運指表：バロック式・ジャーマン式の全27音（♯・♭つき）",
    heading: "ソプラノリコーダーの運指表（バロック式・ジャーマン式）",
    nav: "ソプラノリコーダーの運指表",
    description: "ソプラノリコーダーの運指表。低いドから高いレまで、♯・♭ を含む全 27 音を図で紹介。バロック式とジャーマン式を切り替えて見られ、指がちがう音の一覧、見分け方、音が出にくいときのコツもまとめました。",
    body: () => `
<p class="lead">ソプラノリコーダーの低いドから高いレまで、♯・♭ を含む全 27 音の押さえ方です。リコーダーにはバロック式とジャーマン式があり、ファなどの指がちがいます。先に、自分のリコーダーがどちらかを確かめてください。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol>
  <li><a href="#which">バロック式とジャーマン式の見分け方</a></li>
  <li><a href="#read">図の見方</a></li>
  <li><a href="#chart">運指表</a></li>
  <li><a href="#differ">指がちがう音</a></li>
  <li><a href="#tips">つまずきやすい音</a></li>
</ol></nav>

<h2 id="which">バロック式とジャーマン式の見分け方</h2>
<p>親指と 1・2・3・4 だけをふさいで吹き、ピアノやチューナーアプリの「ファ」と比べます。</p>
<ul>
  <li><b>ファの高さに合う → ジャーマン式</b>（ドイツ式）。ミから指を 1 本はなすだけでファになります。</li>
  <li><b>ファより高い → バロック式</b>（イギリス式）。5 をあけたまま、6・7 もふさぐとファになります。</li>
</ul>
<p>ほかにも手がかりがあります。裏の親指の穴の近くに <b>G</b>（ジャーマン式）か <b>B</b>（バロック式）と書いてある製品があります。また、表の 4 番目の穴が 5 番目より大きければジャーマン式、小さければバロック式のことが多いです。学校で使うものを買うときは、どちらを使うか先生に確かめてください。</p>
<p>ジャーマン式は 1920 年代にドイツで生まれた方式で、最初に習うハ長調の音階が吹きやすくなっています。その代わり、ファ♯ などは押さえる指が増えます。</p>

<h2 id="read">図の見方</h2>
<ul>
  <li><b>黒</b>がふさぐ穴、<b>白</b>があける穴です。左にある穴は、裏側の<b>親指の穴</b>（0）です。ほかは上から 1〜7 で、1・2・3 は左手、4・5・6・7 は右手で押さえます。</li>
  <li><b>親指の穴が半分だけ黒い</b>ときは、少しだけあけます（サミング）。親指を曲げて、つめの先に細いすきまを作ります。</li>
  <li><b>6 と 7 は、小さい穴が 2 つ</b>並んだ形で描いています。片方だけ黒いときは、その 1 つだけをふさぎます。</li>
  <li>音名のあとの数字はオクターブです。C4 は、楽譜でいちばん低い位置に書くドです。ソプラノリコーダーは、楽譜より 1 オクターブ高い音が出ます。</li>
</ul>

<h2 id="chart">運指表</h2>
<p>自分のリコーダーの方式を選んでください。「ちがう」の付いた音は、2 つの方式で指がちがいます。</p>
${chartHtml("ja")}

<h2 id="differ">指がちがう音</h2>
<p>27 音のうち、指がちがうのは次の ${differing(B, G).length} 音です。ほかの音は、どちらの方式でも同じです。</p>
${diffTable("ja")}

<h2 id="tips">つまずきやすい音</h2>
<ul>
  <li><b>低いドやレが裏返る</b>：穴にすきまがあるか、息が強すぎます。指先ではなく指の腹のやわらかいところでふさぎ、手をあたためるときのように、そっと息を入れます。</li>
  <li><b>高いミから上が出ない</b>：<a href="#e5">高いミ（E5）</a>からは、親指の穴を少しだけあけます。あけすぎると音が割れるので、息を強くする前に、すきまをせまくしてみてください。</li>
  <li><b>高いミ♭（<a href="#eb5">E♭5</a>）の指に迷う</b>：親指と 1 をはなし、2〜6 をふさぎます。2 だけをふさぐ<a href="#d5">高いレ（D5）</a>と行き来して慣れましょう。</li>
  <li><b>ファとファ♯ を取りちがえる</b>：バロック式のファは「0・1・2・3・4 と 6・7」、ファ♯ は「0・1・2・3 と 5・6」です。あける穴が 1 つ上に動く、と覚えると区別できます。</li>
</ul>
<p>楽譜の思わぬところに ♯・♭ が付くときは、調号を確かめてください（${link("ja", "sharps-and-flats", "♯・♭と調号の読み方")}）。アルトリコーダーは、同じ指でもちがう音が出ます（${link("ja", "alto-recorder-fingering-chart", "アルトリコーダーの運指表")}）。</p>
<p>運指は、ヤマハの運指表（<a href="${B.source}" rel="noopener">バロック式</a>・<a href="${G.source}" rel="noopener">ジャーマン式</a>、PDF）と照らし合わせました。高い音は楽器によって出やすい指がちがうことがあります。お使いのリコーダーに付いている運指表とちがうときは、そちらを優先してください。</p>
`,
  },
};
