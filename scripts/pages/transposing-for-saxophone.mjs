// Rewriting piano and vocal music for alto and tenor saxophone. The tables are computed.
import { link } from "./parts.mjs";
import { chart, instrument, noteName, must, table } from "./charts.mjs";

const UP = { alto: instrument("alto-sax").fromConcert, tenor: instrument("tenor-sax").fromConcert };
must(UP.alto === 9 && UP.tenor === 14, "alto up 9 semitones, tenor up 14");
const [LOW, HIGH] = instrument("alto-sax").range;

const noteTable = (lang) => table(`<table>
<thead><tr><th scope="col">${lang === "ja" ? "元の楽譜" : "Original"}</th><th scope="col">${lang === "ja" ? "アルト" : "Alto"}</th><th scope="col">${lang === "ja" ? "テナー" : "Tenor"}</th></tr></thead>
<tbody>
${Array.from({ length: 12 }, (_, i) => 60 + i).map((m) => `<tr><th scope="row">${noteName(lang, m)}</th><td>${noteName(lang, m + UP.alto)}</td><td>${noteName(lang, m + UP.tenor)}</td></tr>`).join("\n")}
</tbody>
</table>`);

// Major keys by the number of sharps (+) or flats (−)
const KEYS = {
  en: { "-6": "G♭", "-5": "D♭", "-4": "A♭", "-3": "E♭", "-2": "B♭", "-1": "F", 0: "C", 1: "G", 2: "D", 3: "A", 4: "E", 5: "B", 6: "F♯" },
  ja: { "-6": "変ト長調", "-5": "変ニ長調", "-4": "変イ長調", "-3": "変ホ長調", "-2": "変ロ長調", "-1": "ヘ長調", 0: "ハ長調", 1: "ト長調", 2: "ニ長調", 3: "イ長調", 4: "ホ長調", 5: "ロ長調", 6: "嬰ヘ長調" },
};
const near = (f) => (f > 6 ? f - 12 : f);
const sig = (lang, f) => `${KEYS[lang][f]} <small>${f ? (f > 0 ? "♯" : "♭") + Math.abs(f) : lang === "ja" ? "なし" : "none"}</small>`;
const keyTable = (lang) => table(`<table>
<thead><tr><th scope="col">${lang === "ja" ? "元の調" : "Original key"}</th><th scope="col">${lang === "ja" ? "アルト" : "Alto"}</th><th scope="col">${lang === "ja" ? "テナー" : "Tenor"}</th></tr></thead>
<tbody>
${[0, 1, 2, 3, 4, 5, -1, -2, -3, -4, -5].map((f) => `<tr><th scope="row">${sig(lang, f)}</th><td>${sig(lang, near(f + 3))}</td><td>${sig(lang, near(f + 2))}</td></tr>`).join("\n")}
</tbody>
</table>`);

// "Twinkle, Twinkle": C C G G A A G in C major
const TUNE = [60, 60, 67, 67, 69, 69, 67];
const example = (lang) => `<div class="table-wrap">
<table>
<tbody>
${[[lang === "ja" ? "元" : "Original", 0], [lang === "ja" ? "アルト" : "Alto", UP.alto], [lang === "ja" ? "テナー" : "Tenor", UP.tenor]].map(([name, by]) => `<tr><th scope="row">${name}</th>${TUNE.map((m) => `<td>${tuneName(lang, m + by)}</td>`).join("")}</tr>`).join("\n")}
</tbody>
</table>
</div>`;
const tuneName = (lang, m) => {
  const n = noteName(lang, m).split(lang === "ja" ? "・" : " / ")[0]; // A and D major: sharps
  return n;
};
const octave = (m) => Math.floor(m / 12) - 1;
const pitch = (lang, m) => { const n = noteName(lang, m).split(lang === "ja" ? "・" : " / "); return n[n.length - 1] + (lang === "ja" ? `（${noteName("en", m).split(" / ").pop()}${octave(m)}）` : octave(m)); };

export default {
  slug: "transposing-for-saxophone",
  published: "2026-12-30",
  modified: "2026-12-30",
  en: {
    title: "How to Transpose Piano and Vocal Music for Alto and Tenor Saxophone",
    heading: "How to transpose piano and vocal music for saxophone",
    nav: "Transposing music for saxophone",
    description: "Play a piano, vocal, or guitar melody on alto or tenor sax at the right pitch: tables of the notes and key signatures to change, a worked example, what to do when it goes too high, and how to let the app rewrite the score.",
    body: () => `
<p class="lead">Play a vocal score as it stands on an alto saxophone, with a pianist beside you, and the two clash. The saxophone sounds lower than its music is written. To sound at the original pitch, the score has to be rewritten: a major sixth higher for the alto, a major ninth higher for the tenor.</p>

<h2 id="need">When you need it, and when you don't</h2>
<ul>
  <li><b>You need it</b> to play from a piano, vocal, flute, or violin score together with those instruments, a singer, or a recording.</li>
  <li><b>You don't</b> if the music is already written for your saxophone (“Alto Sax”, “E♭”, “Tenor Sax”, “B♭” is usually printed at the top).</li>
  <li><b>You don't</b> if you play alone and the pitch does not matter. The tune is the same, only lower.</li>
</ul>

<h2 id="notes">Which note becomes which</h2>
<p>Alto: go up a major sixth (${UP.alto} semitones). Tenor: go up a major ninth, an octave and a whole step (${UP.tenor} semitones).</p>
${noteTable("en")}

<h2 id="keys">The key signature</h2>
<p>For the alto, add three sharps. For the tenor, add two. A flat cancels a sharp, so F major (one flat) becomes D major (two sharps) on the alto and G major (one sharp) on the tenor. When that would give more than six sharps, use the flat key that sounds the same.</p>
${keyTable("en")}
<p>For a minor key, count the sharps and flats in the same way.</p>

<h2 id="example">An example</h2>
<p>The beginning of “Twinkle, Twinkle, Little Star” in C major. The alto plays it in A major, the tenor in D major:</p>
${example("en")}
<p>Do it in this order: write the new key signature first, then move every note by the same number of lines and spaces (five steps up for the alto, eight for the tenor). Notes without an accidental are then right by themselves. Only notes that had an accidental in the original need checking one by one.</p>

<h2 id="range">If it goes too high</h2>
<p>The usual range of the saxophone, without the high F♯ key, reaches from low B♭ to high F. At the original pitch, an alto can therefore play ${pitch("en", LOW - UP.alto)} to ${pitch("en", HIGH - UP.alto)} of the piano, and a tenor ${pitch("en", LOW - UP.tenor)} to ${pitch("en", HIGH - UP.tenor)}. High vocal lines are too high for comfort on the tenor in particular. Then write everything an octave lower: it still fits the harmony. Tenor players often move a melody up just a whole step instead of a ninth, which does exactly that.</p>

<h2 id="between">Between alto and tenor</h2>
<p>To play an alto part on a tenor at the same pitch, go up a perfect fourth (C becomes F). To play a tenor part on an alto, go down a perfect fourth. If you play the alto part on the tenor without changing it, the fingers are the same but it sounds a fourth lower.</p>

<h2 id="app">Let the app do it</h2>
<ol>
  <li>Open the score in <a href="/sheetmusicfingerings/">Sheet Music Fingerings</a>: a photo, an image, a PDF, or a MusicXML file.</li>
  <li>Choose <b>Alto sax</b> or <b>Tenor sax</b> above the score.</li>
  <li>At <b>This score is written for</b>, choose <b>Piano, voice, etc.</b> The notes and the key signature are rewritten, and every note gets its fingering.</li>
  <li>Press ▶ to compare: it plays at the pitch your saxophone will sound, the same as the original.</li>
  <li>If notes are marked “!”, press <b>Down an octave</b>.</li>
</ol>
<p>A MusicXML file that contains its transposition is recognized without asking. For the fingerings themselves, see the ${link("en", "saxophone-fingering-chart", "saxophone fingering chart")}. To change the key of chord symbols, use <a href="/chordtransposer/">Chord Transposer</a>.</p>
`,
  },
  ja: {
    title: "ピアノ・歌の楽譜をアルトサックス・テナーサックス用に移調する方法",
    heading: "ピアノ・歌の楽譜をサックス用に移調する方法",
    nav: "サックス用に移調する方法",
    description: "ピアノや歌の楽譜を、アルトサックス・テナーサックスで元と同じ高さで吹くための移調の方法。音と調号の対応表、きらきら星の例、高すぎるときの直し方、アプリで自動的に書き直す手順を紹介します。",
    body: () => `
<p class="lead">歌の楽譜をそのままアルトサックスで吹くと、ピアノの伴奏と音が合いません。サックスは、楽譜に書いた音より低く鳴る楽器だからです。元と同じ高さで鳴らすには、アルトなら長 6 度、テナーなら長 9 度高く書き直します。</p>

<h2 id="need">移調がいるとき、いらないとき</h2>
<ul>
  <li><b>いる</b>：ピアノ・歌・フルート・バイオリンなどの楽譜を見て、その楽器や歌、音源に合わせて吹くとき。</li>
  <li><b>いらない</b>：楽譜がはじめからサックス用のとき（たいてい上のほうに「Alto Sax」「E♭」「Tenor Sax」「B♭」などと書いてあります）。</li>
  <li><b>いらない</b>：ひとりで吹いて、高さが変わってもかまわないとき。メロディーの形は同じで、全体が低く鳴るだけです。</li>
</ul>

<h2 id="notes">音の対応表</h2>
<p>アルトは長 6 度（半音 ${UP.alto} 個分）、テナーは長 9 度（1 オクターブと 1 音、半音 ${UP.tenor} 個分）上げます。</p>
${noteTable("ja")}

<h2 id="keys">調号の対応表</h2>
<p>アルトは調号の ♯ を 3 つ、テナーは 2 つ増やします。♭ は ♯ と打ち消し合うので、ヘ長調（♭1 つ）はアルトではニ長調（♯2 つ）、テナーではト長調（♯1 つ）になります。♯ が 6 つを超えるときは、同じ高さの ♭ の調で書きます。</p>
${keyTable("ja")}
<p>短調のときも、♯・♭ の数の増やし方は同じです。</p>

<h2 id="example">例：きらきら星</h2>
<p>ハ長調の「きらきら星」の出だしです。アルトはイ長調、テナーはニ長調で吹きます。</p>
${example("ja")}
<p>手で書き直すときは、先に新しい調号を書き、それから全部の音符を同じ数だけ上に動かします（線と間を 1 つずつ数えて、アルトは 5 つ、テナーは 8 つ上）。臨時記号のない音符は、これだけで正しい音になります。元の楽譜で ♯・♭・♮ が付いていた音符だけ、1 つずつ確かめます。</p>

<h2 id="range">高すぎるとき</h2>
<p>サックスでふつうに使うのは、低いシ♭ から高いファまでです（高い F♯ キーを除く）。元と同じ高さで吹けるのは、ピアノの音でいうと、アルトが ${pitch("ja", LOW - UP.alto)}〜${pitch("ja", HIGH - UP.alto)}、テナーが ${pitch("ja", LOW - UP.tenor)}〜${pitch("ja", HIGH - UP.tenor)} です。とくにテナーでは、歌の高いところが苦しくなります。そのときは全体を 1 オクターブ下げてください。伴奏の和音とも合います。テナーで「長 9 度ではなく 1 音だけ上げる」のは、この 1 オクターブ下げた形です。</p>

<h2 id="between">アルトの楽譜をテナーで吹くとき</h2>
<p>アルト用の楽譜をテナーで同じ高さで吹くには、完全 4 度上げます（ド→ファ）。テナー用をアルトで吹くときは、完全 4 度下げます。アルト用をそのままテナーで吹くと、指は同じですが 4 度低く鳴ります。</p>

<h2 id="app">アプリで書き直す</h2>
<ol>
  <li><a href="/sheetmusicfingerings/ja/">Sheet Music Fingerings</a> で楽譜を開きます（写真・画像・PDF・MusicXML）。</li>
  <li>楽譜の上で<b>アルトサックス</b>か<b>テナーサックス</b>を選びます。</li>
  <li><b>楽譜の種類</b>で<b>ピアノ・歌などの楽譜</b>を選びます。音符と調号が書き直され、すべての音符に運指図が付きます。</li>
  <li>▶ を押して確かめます。サックスで実際に鳴る高さ、つまり元の楽譜と同じ高さで鳴ります。</li>
  <li>「!」の付いた音があるときは、<b>1オクターブ下げる</b>を押します。</li>
</ol>
<p>移調の情報が入った MusicXML ファイルは、選ばなくても自動で合わせます。指の押さえ方は${link("ja", "saxophone-fingering-chart", "サックスの運指表")}をご覧ください。コード譜のキーを変えたいときは、<a href="/chordtransposer/ja/">Chord Transposer</a> が使えます。</p>
`,
  },
};
