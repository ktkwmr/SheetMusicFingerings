// Sharps, flats, naturals, and key signatures, and how the app turns them into note names.
// The key signature table is computed (order of sharps / flats, the key names).
import { link } from "./parts.mjs";
import { noteName } from "../../public/notenamer/note-names.mjs";

const SHARP_ORDER = ["F", "C", "G", "D", "A", "E", "B"];
const FLAT_ORDER = ["B", "E", "A", "D", "G", "C", "F"];
// Major key for 0..7 sharps / flats, as [step, alter]; its relative minor is a minor third below
const MAJOR_SHARP = [["C", 0], ["G", 0], ["D", 0], ["A", 0], ["E", 0], ["B", 0], ["F", 1], ["C", 1]];
const MAJOR_FLAT = [["C", 0], ["F", 0], ["B", -1], ["E", -1], ["A", -1], ["D", -1], ["G", -1], ["C", -1]];
const MINOR_SHARP = [["A", 0], ["E", 0], ["B", 0], ["F", 1], ["C", 1], ["G", 1], ["D", 1], ["A", 1]];
const MINOR_FLAT = [["A", 0], ["D", 0], ["G", 0], ["C", 0], ["F", 0], ["B", -1], ["E", -1], ["A", -1]];
const IROHA = { C: "ハ", D: "ニ", E: "ホ", F: "ヘ", G: "ト", A: "イ", B: "ロ" };
const DARAMA = { C: "다", D: "라", E: "마", F: "바", G: "사", A: "가", B: "나" };

const enKey = ([s, a], minor) => noteName(s, a, "letter") + (minor ? " minor" : " major");
const jaKey = ([s, a], minor) => (a > 0 ? "嬰" : a < 0 ? "変" : "") + IROHA[s] + (minor ? "短調" : "長調");
const koKey = ([s, a], minor) => (a > 0 ? "올림" : a < 0 ? "내림" : "") + DARAMA[s] + (minor ? "단조" : "장조");

// Rows: number of sharps / flats, the notes it changes (as names), and the keys
function keyTable(lang) {
  const L = lang === "ja"
    ? { sig: "調号", changed: "変わる音", major: "長調", minor: "短調", none: "なし", sharp: (n) => `♯ ${n} 個`, flat: (n) => `♭ ${n} 個`, sys: "katakana", key: jaKey }
    : lang === "ko"
    ? { sig: "조표", changed: "바뀌는 음", major: "장조", minor: "단조", none: "없음", sharp: (n) => `♯ ${n}개`, flat: (n) => `♭ ${n}개`, sys: "korean", key: koKey }
    : { sig: "Key signature", changed: "Notes it changes", major: "Major key", minor: "Minor key", none: "none", sharp: (n) => `${n} sharp${n > 1 ? "s" : ""}`, flat: (n) => `${n} flat${n > 1 ? "s" : ""}`, sys: "letter", key: enKey };
  const rows = [];
  for (const [kind, order, majors, minors] of [["sharp", SHARP_ORDER, MAJOR_SHARP, MINOR_SHARP], ["flat", FLAT_ORDER, MAJOR_FLAT, MINOR_FLAT]]) {
    for (let n = kind === "sharp" ? 0 : 1; n <= 7; n++) {
      const changed = order.slice(0, n).map((s) => noteName(s, kind === "sharp" ? 1 : -1, L.sys)).join(" ");
      rows.push(`<tr><th scope="row">${n ? L[kind](n) : L.none}</th><td>${changed || "—"}</td><td style="white-space:nowrap">${L.key(majors[n], false)}</td><td style="white-space:nowrap">${L.key(minors[n], true)}</td></tr>`);
    }
  }
  return `<div class="table-wrap"><table class="text">
<thead><tr><th scope="col">${L.sig}</th><th scope="col">${L.changed}</th><th scope="col">${L.major}</th><th scope="col">${L.minor}</th></tr></thead>
<tbody>
${rows.join("\n")}
</tbody></table></div>`;
}

export default {
  slug: "sharps-and-flats",
  published: "2026-11-08",
  en: {
    title: "Sharps, Flats, and Key Signatures: How to Name the Notes",
    heading: "Sharps, flats, and key signatures",
    nav: "Sharps, flats, and key signatures",
    description: "What sharps (♯), flats (♭), and naturals (♮) do, how long an accidental lasts, how to read a key signature, and a table of every key signature with the notes it changes.",
    body: () => `
<p class="lead">A sharp or a flat changes a note by a semitone, and the key signature at the start of each line changes some notes for the whole piece. If you name the notes without them, many names come out wrong: in G major every F is F♯. This page explains the signs and the rules for how far they reach.</p>

<h2 id="signs">The signs</h2>
<div class="table-wrap"><table class="text">
<thead><tr><th scope="col">Sign</th><th scope="col">Name</th><th scope="col">What it does</th><th scope="col">Example</th></tr></thead>
<tbody>
<tr><th scope="row">♯</th><td>Sharp</td><td>Raises the note a semitone</td><td>F → F♯</td></tr>
<tr><th scope="row">♭</th><td>Flat</td><td>Lowers the note a semitone</td><td>B → B♭</td></tr>
<tr><th scope="row">♮</th><td>Natural</td><td>Cancels a sharp or flat (from the key signature or earlier in the measure)</td><td>F♯ → F</td></tr>
<tr><th scope="row">𝄪</th><td>Double sharp</td><td>Raises the note two semitones</td><td>F → F𝄪 (sounds as G)</td></tr>
<tr><th scope="row">𝄫</th><td>Double flat</td><td>Lowers the note two semitones</td><td>B → B𝄫 (sounds as A)</td></tr>
</tbody></table></div>

<h2 id="key-signature">Key signatures</h2>
<p>The sharps or flats right after the clef are the <b>key signature</b>. They apply to every note with that name, in every octave, on every line, until a new key signature appears. They are always written in the same order: sharps <b>F C G D A E B</b>, flats <b>B E A D G C F</b>. So one sharp is always F♯, and two flats are always B♭ and E♭.</p>
${keyTable("en")}
<p class="cap">Every key signature, the notes it changes, and the major and minor key that use it.</p>
<p>A quick way to name the key: with sharps, the major key is one semitone above the last sharp (last sharp F♯ → G major). With flats, it is the second-to-last flat (B♭ E♭ → B♭ major); one flat is F major.</p>

<h2 id="accidentals">Accidentals: until the bar line</h2>
<p>A sharp, flat, or natural written in front of a note (an <b>accidental</b>) lasts until the end of the measure, for that note at that height. After the bar line the key signature applies again. Two exceptions catch many readers:</p>
<ul>
  <li><b>Ties</b>: a note tied over the bar line keeps its accidental. The note after the bar line is the same sound continued.</li>
  <li><b>Courtesy accidentals</b>: many scores repeat a sign in the next measure, sometimes in brackets, as a reminder. It changes nothing.</li>
</ul>

<h2 id="names">How the names are written</h2>
<p>The sign goes after the name: F♯ (“F sharp”), B♭ (“B flat”). In Do Re Mi it is Fa♯ and Si♭, in Japanese ファ♯ and シ♭. F♯ and G♭ sound the same on a piano but are written differently; the name follows what is written. See the ${link("en", "note-name-chart", "note name chart")} for other languages.</p>

<h2 id="app">In Note Namer</h2>
<p>Note Namer names each note with its sharp or flat already applied: the key signature, the accidentals earlier in the measure, and ties are all taken into account, so a G major score gets F♯ everywhere. When you transpose, the key signature changes and the names follow the new key. If the key signature itself was read wrong, every name in the piece changes with it; check the first line against the paper (see ${link("en", "fix-errors", "how to fix reading mistakes")}).</p>
`,
  },
  ja: {
    title: "♯・♭と調号の読み方：ドレミの付け方と調号の一覧",
    heading: "♯・♭と調号の読み方",
    nav: "♯・♭と調号の読み方",
    description: "シャープ（♯）・フラット（♭）・ナチュラル（♮）の意味と、臨時記号が効く範囲、調号の読み方。すべての調号と変わる音・長調・短調の一覧表つき。ドレミを振るときの注意も。",
    body: () => `
<p class="lead">♯・♭ は音を半音変える記号で、各段のはじめの調号は曲全体でいくつかの音を変えます。これを見落としてドレミを振ると、多くの音名が間違いになります（たとえばト長調では、ファはすべてファ♯）。このページでは、記号の意味と、どこまで効くかのルールを説明します。</p>

<h2 id="signs">記号の意味</h2>
<div class="table-wrap"><table class="text">
<thead><tr><th scope="col">記号</th><th scope="col">名前</th><th scope="col">意味</th><th scope="col">例</th></tr></thead>
<tbody>
<tr><th scope="row">♯</th><td>シャープ（嬰記号）</td><td>半音上げる</td><td>ファ → ファ♯</td></tr>
<tr><th scope="row">♭</th><td>フラット（変記号）</td><td>半音下げる</td><td>シ → シ♭</td></tr>
<tr><th scope="row">♮</th><td>ナチュラル（本位記号）</td><td>♯・♭ を取り消す（調号やその小節の前の臨時記号）</td><td>ファ♯ → ファ</td></tr>
<tr><th scope="row">𝄪</th><td>ダブルシャープ</td><td>半音 2 つ上げる</td><td>ファ → ファ𝄪（ソと同じ高さ）</td></tr>
<tr><th scope="row">𝄫</th><td>ダブルフラット</td><td>半音 2 つ下げる</td><td>シ → シ𝄫（ラと同じ高さ）</td></tr>
</tbody></table></div>

<h2 id="key-signature">調号</h2>
<p>音部記号のすぐ右にある ♯・♭ を<b>調号</b>といいます。調号は、その音名のすべての音に、どのオクターブでも、どの段でも、次に調号が変わるまで効きます。書く順番は決まっていて、♯ は <b>ファ・ド・ソ・レ・ラ・ミ・シ</b>、♭ は <b>シ・ミ・ラ・レ・ソ・ド・ファ</b> の順です。♯ が 1 つならいつもファ♯、♭ が 2 つならいつもシ♭とミ♭です。</p>
${keyTable("ja")}
<p class="cap">すべての調号と、変わる音、その調号を使う長調・短調。</p>
<p>調の見分け方：♯ の調は、最後の ♯ の半音上の音が長調の主音です（最後がファ♯ → ト長調）。♭ の調は、最後から 2 つ目の ♭ が主音です（シ♭・ミ♭ → 変ロ長調）。♭ 1 つはヘ長調です。</p>

<h2 id="accidentals">臨時記号は小節の終わりまで</h2>
<p>音符の前に書かれた ♯・♭・♮（<b>臨時記号</b>）は、その小節の終わりまで、同じ高さの音に効きます。小節線を越えると、また調号どおりに戻ります。まちがえやすいのは次の 2 つです。</p>
<ul>
  <li><b>タイ</b>：小節線をまたいでタイでつながった音は、臨時記号が付いたままです。次の小節の音は、同じ音をのばしているだけです。</li>
  <li><b>念のための臨時記号</b>：次の小節に、確認のために（かっこ付きで）同じ記号を書く楽譜もあります。意味は変わりません。</li>
</ul>

<h2 id="names">音名の書き方</h2>
<p>音名のうしろに記号を付けて「ファ♯（ファのシャープ）」「シ♭（シのフラット）」と書きます。日本語の音名（ハニホ）では、♯ を「嬰」、♭ を「変」と言い、ファ♯は嬰ヘ、シ♭は変ロです。ファ♯とソ♭はピアノでは同じ鍵盤ですが、書き方が違い、音名は楽譜に書かれたとおりに付けます。ほかの言語の呼び方は${link("ja", "note-name-chart", "音名の対応表")}をご覧ください。</p>

<h2 id="app">Note Namer では</h2>
<p>Note Namer は、調号・その小節の前の臨時記号・タイをすべて反映した高さで音名を書きます。ト長調の楽譜なら、ファはすべて「ファ♯」になります。移調すると調号も変わり、音名も新しい調に合わせて書き直します。調号そのものを読み違えると曲全体の音名が変わってしまうので、最初の段は元の楽譜と見比べてください（${link("ja", "fix-errors", "読み取りミスの見つけ方と直し方")}）。</p>
`,
  },
  ko: {
    title: "♯·♭과 조표 읽는 법: 계이름 붙이는 법과 조표 일람표",
    heading: "♯·♭과 조표 읽는 법",
    nav: "♯·♭과 조표 읽는 법",
    description: "올림표(♯)·내림표(♭)·제자리표(♮)의 뜻과 임시표가 적용되는 범위, 조표 읽는 법. 모든 조표와 바뀌는 음·장조·단조 일람표 포함. 계이름을 붙일 때 주의할 점도.",
    body: () => `
<p class="lead">♯·♭은 음을 반음 바꾸는 기호이고, 각 줄 처음의 조표는 곡 전체에서 몇몇 음을 바꿉니다. 이것을 놓치고 계이름을 붙이면 많은 계이름이 틀리게 됩니다(예를 들어 사장조에서는 파가 모두 파♯). 이 페이지에서는 기호의 뜻과 어디까지 적용되는지의 규칙을 설명합니다.</p>

<h2 id="signs">기호의 뜻</h2>
<div class="table-wrap"><table class="text">
<thead><tr><th scope="col">기호</th><th scope="col">이름</th><th scope="col">뜻</th><th scope="col">예</th></tr></thead>
<tbody>
<tr><th scope="row">♯</th><td>올림표 (샤프)</td><td>반음 올린다</td><td>파 → 파♯</td></tr>
<tr><th scope="row">♭</th><td>내림표 (플랫)</td><td>반음 내린다</td><td>시 → 시♭</td></tr>
<tr><th scope="row">♮</th><td>제자리표 (내추럴)</td><td>♯·♭을 취소한다(조표나 그 마디 앞쪽의 임시표)</td><td>파♯ → 파</td></tr>
<tr><th scope="row">𝄪</th><td>겹올림표 (더블 샤프)</td><td>반음 두 개 올린다</td><td>파 → 파𝄪 (솔과 같은 높이)</td></tr>
<tr><th scope="row">𝄫</th><td>겹내림표 (더블 플랫)</td><td>반음 두 개 내린다</td><td>시 → 시𝄫 (라와 같은 높이)</td></tr>
</tbody></table></div>

<h2 id="key-signature">조표</h2>
<p>음자리표 바로 오른쪽에 있는 ♯·♭을 <b>조표</b>라고 합니다. 조표는 그 이름의 모든 음에, 어느 옥타브에서든, 어느 줄에서든, 다음에 조표가 바뀔 때까지 적용됩니다. 적는 순서는 정해져 있어서 ♯은 <b>파·도·솔·레·라·미·시</b>, ♭은 <b>시·미·라·레·솔·도·파</b> 순서입니다. ♯이 하나면 언제나 파♯, ♭이 둘이면 언제나 시♭과 미♭입니다.</p>
${keyTable("ko")}
<p class="cap">모든 조표와 바뀌는 음, 그 조표를 쓰는 장조·단조. 조 이름은 음이름(다라마)으로 적었습니다(다장조 = C장조).</p>
<p>조를 알아보는 법: ♯ 조는 마지막 ♯의 반음 위 음이 장조의 으뜸음입니다(마지막이 파♯ → 사장조). ♭ 조는 끝에서 두 번째 ♭이 으뜸음입니다(시♭·미♭ → 내림나장조). ♭ 하나는 바장조입니다.</p>

<h2 id="accidentals">임시표는 마디 끝까지</h2>
<p>음표 앞에 적힌 ♯·♭·♮(<b>임시표</b>)은 그 마디가 끝날 때까지 같은 높이의 음에 적용됩니다. 세로줄(마디줄)을 넘으면 다시 조표대로 돌아갑니다. 틀리기 쉬운 것은 다음 두 가지입니다.</p>
<ul>
  <li><b>붙임줄</b>: 세로줄을 넘어 붙임줄로 이어진 음은 임시표가 그대로 유지됩니다. 다음 마디의 음은 같은 음을 늘이는 것일 뿐입니다.</li>
  <li><b>확인용 임시표</b>: 다음 마디에 확인을 위해 (괄호를 쳐서) 같은 기호를 적는 악보도 있습니다. 뜻은 바뀌지 않습니다.</li>
</ul>

<h2 id="names">계이름 적는 법</h2>
<p>계이름 뒤에 기호를 붙여 “파♯(파 샤프)”, “시♭(시 플랫)”처럼 적습니다. 한국어 음이름(다라마)에서는 ♯을 “올림”, ♭을 “내림”이라고 하여 파♯은 올림바, 시♭은 내림나입니다. 파♯과 솔♭은 피아노에서는 같은 건반이지만 적는 법이 다르며, 계이름은 악보에 적힌 대로 붙입니다. 다른 언어의 부르는 법은 ${link("ko", "note-name-chart", "계이름 대조표")}를 보세요.</p>

<h2 id="app">Note Namer에서는</h2>
<p>Note Namer는 조표·그 마디 앞쪽의 임시표·붙임줄을 모두 반영한 높이로 계이름을 적습니다. 사장조 악보라면 파는 모두 “파♯”이 됩니다. 조옮김하면 조표도 바뀌고, 계이름도 새 조에 맞춰 다시 적습니다. 조표 자체를 잘못 읽으면 곡 전체의 계이름이 바뀌므로, 첫 줄은 원래 악보와 비교해 보세요(${link("ko", "fix-errors", "인식 실수 찾는 법과 고치는 법")}).</p>
`,
  },
};
