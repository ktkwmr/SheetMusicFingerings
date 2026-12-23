// Note names in different languages: a chart made from the app's own tables (note-names.mjs) plus
// systems the app does not write (Japanese ハニホ, German).
import { link } from "./parts.mjs";
import { SYSTEMS } from "../../public/notenamer/note-names.mjs";

const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
// Systems shown in the chart that the app does not offer
const IROHA = ["ハ", "ニ", "ホ", "ヘ", "ト", "イ", "ロ"];
const GERMAN = ["C", "D", "E", "F", "G", "A", "H"];
const KOREAN_LETTERS = ["다", "라", "마", "바", "사", "가", "나"];

const row = (head, cells, lang) => `<tr><th scope="row">${head}</th>${cells.map((c) => `<td${lang ? ` lang="${lang}"` : ""}>${c}</td>`).join("")}</tr>`;
function chart(L) {
  const rows = [
    [L.solfege, SYSTEMS.solfege.names, "it"],
    [L.katakana, SYSTEMS.katakana.names, "ja"],
    [L.iroha, IROHA, "ja"],
    [L.korean, SYSTEMS.korean.names, "ko"],
    [L.koreanLetters, KOREAN_LETTERS, "ko"],
    [L.german, GERMAN, "de"],
    [L.cyrillic, SYSTEMS.cyrillic.names, "ru"],
    [L.jianpu, SYSTEMS.jianpu.names, "zh"],
    [L.sargam, SYSTEMS.sargam.names, "hi"],
  ];
  return `<div class="table-wrap"><table class="num">
<thead><tr><th scope="col">${L.letter}</th>${LETTERS.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead>
<tbody>
${rows.map(([h, c, lang]) => row(h, c, lang)).join("\n")}
</tbody></table></div>`;
}
// Sharps and flats in each language: F♯ and B♭ as examples
function accidentals(L) {
  return `<div class="table-wrap"><table class="text">
<thead><tr><th scope="col">${L.system}</th><th scope="col">♯ (F♯)</th><th scope="col">♭ (B♭)</th></tr></thead>
<tbody>
${L.acc.map(([h, s, f]) => `<tr><th scope="row">${h}</th><td>${s}</td><td>${f}</td></tr>`).join("\n")}
</tbody></table></div>`;
}

const EN = {
  system: "System", letter: "Letters (English)", solfege: "Do Re Mi (fixed Do)", katakana: "Japanese ドレミ (katakana)",
  iroha: "Japanese ハニホ", korean: "Korean 도레미", koreanLetters: "Korean 다라마", german: "German", cyrillic: "Russian и др. (Cyrillic)", jianpu: "Chinese numbered (jianpu), in C major", sargam: "Indian sargam, in C major",
  acc: [
    ["English", "F sharp", "B flat"],
    ["Italian", "Fa diesis", "Si bemolle"],
    ["French", "Fa dièse", "Si bémol"],
    ["Spanish", "Fa sostenido", "Si bemol"],
    ["Japanese ドレミ", "ファ♯（ファのシャープ）", "シ♭（シのフラット）"],
    ["Japanese ハニホ", "嬰ヘ (ei-he)", "変ロ (hen-ro)"],
    ["Korean", "올림바 (ollim-ba)", "내림나 (naerim-na)"],
    ["German", "Fis", "B (not Hes)"],
    ["Russian", "Фа-диез (fa-diez)", "Си-бемоль (si-bemol)"],
    ["Chinese numbered, in C major", "♯4", "♭7"],
  ],
};
const JA = {
  system: "書き方", letter: "英語（アルファベット）", solfege: "イタリア語（固定ド）", katakana: "ドレミ（カタカナ）",
  iroha: "日本語（ハニホ）", korean: "韓国語（도레미）", koreanLetters: "韓国語（다라마）", german: "ドイツ語", cyrillic: "ロシア語など（キリル文字）", jianpu: "中国の数字譜（ハ長調のとき）", sargam: "インドの音名（ハ長調のとき）",
  acc: [
    ["英語", "F sharp（エフ・シャープ）", "B flat（ビー・フラット）"],
    ["イタリア語", "Fa diesis（ファ・ディエズィス）", "Si bemolle（シ・ベモッレ）"],
    ["フランス語", "Fa dièse（ファ・ディエーズ）", "Si bémol（シ・ベモル）"],
    ["スペイン語", "Fa sostenido", "Si bemol"],
    ["ドレミ", "ファ♯（ファのシャープ）", "シ♭（シのフラット）"],
    ["日本語（ハニホ）", "嬰ヘ（えいへ）", "変ロ（へんろ）"],
    ["韓国語", "올림바（オルリムバ）", "내림나（ネリムナ）"],
    ["ドイツ語", "Fis（フィス）", "B（ベー）"],
    ["ロシア語", "Фа-диез（ファ・ディエス）", "Си-бемоль（シ・ベモリ）"],
    ["数字譜（ハ長調のとき）", "♯4", "♭7"],
  ],
};

const KO = {
  system: "표기", letter: "영어 (알파벳)", solfege: "이탈리아어 (고정도)", katakana: "일본어 ドレミ (가타카나)",
  iroha: "일본어 ハニホ", korean: "한국어 도레미", koreanLetters: "한국어 음이름 (다라마)", german: "독일어", cyrillic: "러시아어 등 (키릴 문자)", jianpu: "중국 숫자보 (다장조일 때)", sargam: "인도 음이름 (다장조일 때)",
  acc: [
    ["영어", "F sharp (에프 샤프)", "B flat (비 플랫)"],
    ["이탈리아어", "Fa diesis (파 디에시스)", "Si bemolle (시 베몰레)"],
    ["프랑스어", "Fa dièse (파 디에즈)", "Si bémol (시 베몰)"],
    ["스페인어", "Fa sostenido", "Si bemol"],
    ["도레미", "파♯ (파 샤프)", "시♭ (시 플랫)"],
    ["한국어 음이름", "올림바", "내림나"],
    ["일본어 ハニホ", "嬰ヘ (에이헤)", "変ロ (헨로)"],
    ["독일어", "Fis (피스)", "B (베)"],
    ["러시아어", "Фа-диез (파 디에스)", "Си-бемоль (시 베몰)"],
    ["숫자보 (다장조일 때)", "♯4", "♭7"],
  ],
};

export default {
  slug: "note-name-chart",
  published: "2026-11-08",
  en: {
    title: "Note Names in Different Languages: C D E, Do Re Mi, German H, До Ре Ми, 1 2 3 (Chart)",
    heading: "Note names in different languages",
    nav: "Note name chart",
    description: "A chart of the note names C D E F G A B in English, Do Re Mi, Japanese ドレミ and ハニホ, Korean 도레미, German (where B is H), Russian До Ре Ми, Chinese numbered notation, and Indian sargam, with sharps and flats in each language, and fixed vs movable Do.",
    body: () => `
<p class="lead">The same seven notes have different names around the world. English uses the letters C to B; Italy, France, Spain, Latin America, and many other countries sing Do Re Mi; Japan and Korea use both Do Re Mi and their own names. This chart lines them up, so you can read a score written for another country, or follow a teacher who uses another system.</p>

<h2 id="chart">The seven notes</h2>
${chart(EN)}
<p class="cap">Each column is the same note (the white keys of a piano from C upward).</p>
<ul>
  <li><b>German</b> calls B “H”, and uses “B” for B flat. A German score that says “B” means B♭.</li>
  <li><b>Japanese ハニホ</b> (ha-ni-ho) comes from the Japanese syllable order いろは. It is used mainly for key names: ハ長調 is C major, ト長調 is G major.</li>
  <li><b>Korean 다라마</b> works the same way for key names: 다장조 is C major.</li>
  <li><b>Sol</b> is sometimes written “So”, and <b>Si</b> is “Ti” in the English-speaking tonic sol-fa tradition.</li>
  <li><b>Chinese numbered notation</b> (jianpu, 简谱) and the <b>Indian sargam</b> (Sa Re Ga Ma Pa Dha Ni) count from the first note of the key, like movable Do; the row shows them in C major.</li>
</ul>

<h2 id="accidentals">Sharps and flats</h2>
${accidentals(EN)}
<p class="cap">How F sharp and B flat are said. German adds “-is” for a sharp and “-es” for a flat (Cis, Es, As), with B for B♭.</p>
<p>A sharp (♯) raises a note by a semitone, and a flat (♭) lowers it. In Note Namer the sign is written after the name: F♯, ファ♯, 파♯. For how the key signature changes the names, see ${link("en", "sharps-and-flats", "sharps, flats, and key signatures")}.</p>

<h2 id="fixed-movable">Fixed Do and movable Do</h2>
<p>Do Re Mi is used in two ways:</p>
<ul>
  <li><b>Fixed Do</b>: Do is always C, whatever the key. This is how note names are used in Italy, France, Spain, and in many piano lessons in Japan.</li>
  <li><b>Movable Do</b>: Do is the first note of the key (in G major, G is Do). It shows how notes relate in the scale, and is common in singing classes and in Japanese and Korean school music.</li>
</ul>
<p>Note Namer offers both. With a fixed system, C is always Do (ド, 도, До). With movable Do (and with the numbered and sargam names), the first note of the major key of the key signature is Do (1, Sa), so a minor key starts on La (6, Dha), the way it is taught in Kodály-style classes and in Japanese schools; notes outside the key get a sharp or flat. When the key signature changes in the middle of a piece, the names follow it.</p>

<h2 id="app">Choosing the names in Note Namer</h2>
<p>Above the score, <b>Note names</b> offers fixed names (ドレミ in katakana, C D E, Do Re Mi, 도레미, German C D E … H, and Cyrillic До Ре Ми) and names in the key (ドレミ or Do Re Mi with movable Do, Chinese numbered 1 2 3, and Indian Sa Re Ga). At first it is ドレミ on the Japanese page and C D E otherwise, and the app remembers your choice. ハニホ and 다라마 are not offered. See ${link("en", "guide", "the guide")} for the steps.</p>
`,
  },
  ja: {
    title: "音名の対応表：ドレミ・CDE・ハニホ・ドイツ音名・도레미・数字譜",
    heading: "音名の対応表（ドレミ・CDE・ハニホ・ドイツ音名）",
    nav: "音名の対応表",
    description: "ドレミと C D E、日本語のハニホ、ドイツ音名（シは H）、韓国語の도레미の対応表。♯・♭ の呼び方（嬰・変、シャープ・フラット、Fis・B）と、固定ドと移動ドの違いもまとめました。",
    body: () => `
<p class="lead">同じ 7 つの音でも、国や場面によって呼び方が違います。英語は C〜B のアルファベット、イタリア・フランス・スペインなどはドレミ、日本と韓国ではドレミと自分の国の呼び方の両方を使います。外国の楽譜を読むときや、先生と呼び方が違うときのために、対応表にまとめました。</p>

<h2 id="chart">7 つの音の呼び方</h2>
${chart(JA)}
<p class="cap">縦の列が同じ音です（ピアノの白鍵を C から順に）。</p>
<ul>
  <li><b>ドイツ音名</b>では、シを「H（ハー）」と呼び、「B（ベー）」はシ♭のことです。ドイツの楽譜の「B」はシ♭なので注意してください。</li>
  <li><b>ハニホ</b>は、いろは順を音に当てたものです。主に調の名前に使います（ハ長調 = ドから始まる長調、ト長調 = ソから始まる長調）。</li>
  <li><b>韓国語の다라마</b>も同じように調の名前に使います（다장조 = ハ長調）。</li>
  <li>ソは「Sol」、シは英語圏の階名では「Ti」と書くこともあります。</li>
  <li><b>中国の数字譜</b>（簡譜）と<b>インドの音名</b>（Sa Re Ga Ma Pa Dha Ni）は、移動ドと同じように調の主音から数えます。表はハ長調のときです。</li>
</ul>

<h2 id="accidentals">♯・♭ の呼び方</h2>
${accidentals(JA)}
<p class="cap">ファ♯ とシ♭ の呼び方。ドイツ語では ♯ に「-is」、♭ に「-es」を付けます（Cis、Es、As）。シ♭だけは B です。</p>
<p>♯（シャープ）は半音上げ、♭（フラット）は半音下げる記号です。Note Namer では音名のうしろに記号を付けて「ファ♯」「シ♭」のように書きます。調号で音名がどう変わるかは、${link("ja", "sharps-and-flats", "♯・♭と調号の読み方")}をご覧ください。</p>

<h2 id="fixed-movable">固定ドと移動ド</h2>
<p>ドレミには 2 つの使い方があります。</p>
<ul>
  <li><b>固定ド</b>：調に関係なく、C をいつもドと呼びます。イタリア・フランス・スペインの音名や、日本のピアノ教室で多い使い方です。</li>
  <li><b>移動ド</b>：その調の主音をドと呼びます（ト長調ならソの音がド）。音階の中での役割がわかるので、歌の練習や日本・韓国の学校の音楽でよく使われます。</li>
</ul>
<p>Note Namer はどちらも書けます。固定の書き方では C はいつも「ド」です。移動ド（と数字譜・インドの音名）では、調号から決まる長調の主音をド（1・Sa）にします。短調はラ（6・Dha）から始まる形で、日本の学校の音楽やコダーイ式と同じです。調にない音には ♯・♭ を付け、曲の途中で調号が変わると、そこから音名も変わります。</p>

<h2 id="app">Note Namer での書き方の選び方</h2>
<p>楽譜の上の<b>音名</b>で、音名（ドレミ（カタカナ）・C D E・Do Re Mi・도레미・ドイツ式・До Ре Ми）と、調に合わせた書き方（ドレミの移動ド・Do Re Mi の移動ド・数字譜・インドの Sa Re Ga）から選べます。最初は日本語のページではドレミ（カタカナ）、ほかは C D E で、選んだ書き方は次に開いたときも残ります。ハニホと다라마には対応していません。手順は${link("ja", "guide", "使い方ガイド")}をご覧ください。</p>
`,
  },
  ko: {
    title: "계이름·음이름 대조표: 도레미·CDE·다라마·독일 음이름·숫자보",
    heading: "계이름·음이름 대조표 (도레미·CDE·다라마·독일 음이름)",
    nav: "계이름 대조표",
    description: "도레미와 C D E, 한국어 음이름 다라마, 독일 음이름(시는 H), 일본어 ドレミ·ハニホ, 러시아어 До Ре Ми, 숫자보의 대조표. ♯·♭ 읽는 법(올림·내림, 샤프·플랫, Fis·B)과 고정도·이동도의 차이도 정리했습니다.",
    body: () => `
<p class="lead">같은 일곱 음이라도 나라와 상황에 따라 부르는 이름이 다릅니다. 영어는 C~B의 알파벳, 이탈리아·프랑스·스페인 등은 도레미를 쓰고, 한국과 일본은 도레미와 자기 나라의 이름을 함께 씁니다. 외국 악보를 읽을 때나 선생님과 부르는 법이 다를 때를 위해 대조표로 정리했습니다.</p>

<h2 id="chart">일곱 음의 이름</h2>
${chart(KO)}
<p class="cap">세로 열이 같은 음입니다(피아노의 흰 건반을 C부터 차례로).</p>
<ul>
  <li><b>음이름과 계이름</b>: 한국의 음악 교과에서는 음의 절대적인 높이를 <b>음이름</b>(다라마바사가나, C D E…), 조 안에서의 위치를 <b>계이름</b>(도레미, 으뜸음이 도)이라고 구별합니다. 일상에서는 도레미를 음이름처럼(C = 도) 쓰는 경우도 많습니다.</li>
  <li><b>다라마</b>는 주로 조 이름에 씁니다(다장조 = C장조, 사장조 = G장조, 가단조 = A단조).</li>
  <li><b>독일 음이름</b>에서는 시를 “H(하)”라고 부르고, “B(베)”는 시♭을 뜻합니다. 독일 악보의 “B”는 시♭이니 주의하세요.</li>
  <li><b>일본어 ハニホ</b>(하니호)는 일본의 이로하 순서를 음에 붙인 것으로, 다라마처럼 조 이름에 씁니다(ハ長調 = 다장조).</li>
  <li>솔은 “So”, 시는 영어권 계이름에서 “Ti”라고 쓰기도 합니다.</li>
  <li><b>중국의 숫자보</b>(간보)와 <b>인도의 음이름</b>(Sa Re Ga Ma Pa Dha Ni)은 이동도처럼 조의 으뜸음부터 셉니다. 표는 다장조일 때입니다.</li>
</ul>

<h2 id="accidentals">♯·♭ 읽는 법</h2>
${accidentals(KO)}
<p class="cap">파♯과 시♭을 부르는 법. 독일어에서는 ♯에 “-is”, ♭에 “-es”를 붙입니다(Cis, Es, As). 시♭만 B입니다.</p>
<p>♯(올림표, 샤프)는 반음 올리고, ♭(내림표, 플랫)은 반음 내리는 기호입니다. Note Namer에서는 계이름 뒤에 기호를 붙여 “파♯”, “시♭”처럼 적습니다. 조표에 따라 계이름이 어떻게 바뀌는지는 ${link("ko", "sharps-and-flats", "♯·♭과 조표 읽는 법")}을 보세요.</p>

<h2 id="fixed-movable">고정도와 이동도</h2>
<p>도레미에는 두 가지 쓰는 법이 있습니다.</p>
<ul>
  <li><b>고정도</b>: 조와 상관없이 C를 항상 도라고 부릅니다. 이탈리아·프랑스·스페인의 음이름이나, 피아노 학원에서 흔한 방식입니다.</li>
  <li><b>이동도</b>: 그 조의 으뜸음을 도라고 부릅니다(사장조라면 솔 음이 도). 음계 안에서의 역할을 알 수 있어, 한국과 일본의 학교 음악(계이름)이나 노래 연습에서 많이 씁니다.</li>
</ul>
<p>Note Namer는 둘 다 적을 수 있습니다. 고정 표기에서는 C가 항상 “도”입니다. 이동도(와 숫자보·인도 음이름)에서는 조표로 정해지는 장조의 으뜸음을 도(1, Sa)로 합니다. 단조는 라(6, Dha)에서 시작하는 형태로, 한국·일본의 학교 음악이나 코다이식과 같습니다. 조에 없는 음에는 ♯·♭을 붙이고, 곡 중간에 조표가 바뀌면 거기서부터 계이름도 바뀝니다.</p>

<h2 id="app">Note Namer에서 표기 고르기</h2>
<p>악보 위의 <b>계이름</b>에서 고정 표기(도레미·C D E·Do Re Mi·ドレミ·독일식 C D E … H·키릴 문자 До Ре Ми)와 조에 맞춘 표기(Do Re Mi의 이동도·ドレミ의 이동도·숫자보 1 2 3·인도의 Sa Re Ga) 중에서 고를 수 있습니다. 처음에는 한국어 페이지에서는 도레미(고정도), 일본어 페이지에서는 ドレミ, 그 밖에는 C D E이며, 고른 표기는 다음에 열 때도 남아 있습니다. 한글 이동도 표기와 다라마, ハニホ는 지원하지 않습니다. 이동도로 보고 싶으면 “Do Re Mi (이동도)”를 고르세요. 사용법은 ${link("ko", "guide", "사용 가이드")}를 보세요.</p>
`,
  },
};
