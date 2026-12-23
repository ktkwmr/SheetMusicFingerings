// How to photograph / scan sheet music. The comparison table comes from scripts/pages/data/photo-results.json,
// written by scripts/render-guide-images.mjs (the same page made tilted, blurred, … and read by the app).
import { readFileSync } from "node:fs";
import { image, link, DEFAULT_BPM } from "./parts.mjs";

const DATA = JSON.parse(readFileSync(new URL("./data/photo-results.json", import.meta.url), "utf8"));
const R = DATA.results;
const ORDER = ["clean", "tilt", "perspective", "shadow", "blur", "small"];
for (const k of ORDER) if (!R[k]) throw new Error(`photo-results.json: "${k}" is missing (run scripts/render-guide-images.mjs)`);
const TOTAL = R.clean.originalNotes;

const LABEL = {
  clean: { en: "Straight, sharp, even light", ja: "まっすぐ・くっきり・明るさが均一", ko: "똑바로·선명하게·고른 밝기" },
  tilt: { en: "Page tilted by 10°", ja: "ページが 10° 傾いている", ko: "페이지가 10° 기울어짐" },
  perspective: { en: "Taken at an angle (top narrower)", ja: "斜めから撮った（上がすぼまる）", ko: "비스듬히 찍음 (위가 좁아짐)" },
  shadow: { en: "Shadow over the top of the page", ja: "ページの上に影がかかる", ko: "페이지 위쪽에 그림자" },
  blur: { en: "Out of focus", ja: "ピントが合っていない", ko: "초점이 맞지 않음" },
  small: { en: "Page small in the photo (465 px wide)", ja: "写真の中でページが小さい（幅 465 ピクセル）", ko: "사진 속 페이지가 작음 (폭 465픽셀)" },
};

// Cards on phones (table.stack), a table on wider screens
function resultTable(lang) {
  const L = {
    en: { photo: "Photo", match: "Notes right", notes: `Notes read (of ${TOTAL})`, flagged: "“!” measures", tempo: "Tempo (♩ = 108 on the page)", right: (b) => `♩ = ${b} (right)`, missed: `not found (♩ = ${DEFAULT_BPM})`, failed: "could not be read" },
    ja: { photo: "写真", match: "音符の一致率", notes: `読み取った音符（元は ${TOTAL}）`, flagged: "「!」の小節", tempo: "テンポ（元は ♩ = 108）", right: (b) => `♩ = ${b}（正しい）`, missed: `見つからず（♩ = ${DEFAULT_BPM}）`, failed: "読み取れず" },
    ko: { photo: "사진", match: "음표 일치율", notes: `읽은 음표 (원래 ${TOTAL})`, flagged: "“!” 마디", tempo: "템포 (원래 ♩ = 108)", right: (b) => `♩ = ${b} (정확)`, missed: `찾지 못함 (♩ = ${DEFAULT_BPM})`, failed: "읽지 못함" },
  }[lang];
  const tempo = (r) => (r.tempoSource === "ocr" ? L.right(r.bpm) : L.missed);
  const rows = ORDER.map((k) => {
    const r = R[k];
    if (r.error) return `<tr><th scope="row">${LABEL[k][lang]}</th><td colspan="4">${L.failed}</td></tr>`;
    return `<tr><th scope="row">${LABEL[k][lang]}</th><td data-label="${L.match}"><b>${r.match}%</b></td><td data-label="${L.notes}">${r.notes}</td><td data-label="${L.flagged}">${r.flagged}</td><td data-label="${L.tempo}">${tempo(r)}</td></tr>`;
  });
  return `<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">${L.photo}</th><th scope="col">${L.match}</th><th scope="col">${L.notes}</th><th scope="col">${L.flagged}</th><th scope="col">${L.tempo}</th></tr></thead>
<tbody>
${rows.join("\n")}
</tbody>
</table>
</div>`;
}

const gallery = (lang) => `<div class="gallery">
${ORDER.map((k) => image(`photo-${k}.webp`, 360, 509, LABEL[k][lang], `${LABEL[k][lang]}${lang === "ja" ? "：" : ": "}${R[k].match}%`, "shot small")).join("\n")}
</div>`;

const worstTilt = R.tilt.match, worstBlur = R.blur.match;
// The text below describes these results; if a new run changes them, rewrite the text
const check = (ok, what) => { if (!ok) throw new Error(`photo-tips.mjs: the results changed (${what}); update the article text`); };
check(R.clean.match === 100 && R.clean.tempoSource === "ocr", "clean is not perfect");
check(ORDER.every((k) => R[k].match >= worstBlur), "blur is not the worst");
check(worstTilt < 100, "tilt reads every note");
check(R.shadow.match === 100 && R.shadow.tempoSource !== "ocr", "shadow");
check(R.perspective.match === 100 && R.small.match === 100, "perspective / small");

export default {
  slug: "photo-tips",
  // The same article as Sheet Music Player's (see sharedWith in layout.mjs). Only Korean is Note Namer's own.
  sharedWith: { app: "Sheet Music Player", paths: { en: "/sheetmusicplayer/photo-tips/", ja: "/sheetmusicplayer/ja/photo-tips/" } },
  published: "2026-10-24",
  en: {
    title: "How to Photograph or Scan Sheet Music for Better Recognition",
    heading: "How to photograph or scan sheet music for better results",
    nav: "Photo tips for sheet music",
    description: "We read the same page photographed six ways (tilted, at an angle, shadowed, blurred, small) and compared the results note by note. Tips for taking photos and scans of sheet music that read correctly.",
    body: () => `
<p class="lead">How well the app reads your sheet music depends more on the photo than on anything else. To show how much, we made six versions of the same page, with the usual problems of a quick phone photo, read each of them in the app, and compared the result with the original note by note.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol>
  <li><a href="#test">The test: one page, six photos</a></li>
  <li><a href="#tips">Tips for a good photo</a></li>
  <li><a href="#scan">Scans and PDFs</a></li>
  <li><a href="#after">After reading</a></li>
</ol></nav>

<h2 id="test">The test: one page, six photos</h2>
<p>The page is a two-staff arrangement of <i>Ode to Joy</i> (${TOTAL} notes in 16 measures, marked Moderato ♩ = 108). The tilt, angle, shadow, blur, and small size were made from the same picture, so the only difference is the problem itself.</p>
${gallery("en")}
${resultTable("en")}
<p class="cap">“Notes right” is the share of notes read with the right pitch and length, in the right order, on each staff (extra notes count against it). Measured with this app's reading engine.</p>
<p>What the results show:</p>
<ul>
  <li><b>Blur is the worst problem</b> (${worstBlur}%): note heads run into the staff lines, so the pitch and the rhythm both go wrong, and several measures no longer add up.</li>
  <li><b>A tilted page loses notes</b> (${worstTilt}%). Straightening the page in the photo, or holding the camera parallel to it, avoids this.</li>
  <li><b>A shadow did not hurt the notes here, but the tempo marking in the shadow was missed.</b> Text is more fragile than notes.</li>
  <li>A moderate angle and a small but sharp page were read correctly. The engine straightens the staves and adjusts the contrast by itself, but only up to a point.</li>
</ul>
<p>This is one simple page; a dense piano score or a real photo with several problems at once loses more. The order of the problems, though, is a good guide.</p>

<h2 id="tips">Tips for a good photo</h2>
<ol>
  <li><b>Focus first.</b> Tap the music on the screen to focus, hold still, and check that the note heads are sharp when you zoom in. Use both hands or rest your elbows on the table.</li>
  <li><b>Hold the camera parallel to the page.</b> Look straight down from above the middle of the page, so the page is a rectangle and the staves are horizontal.</li>
  <li><b>Fill the frame with one page.</b> The whole page should be in the photo, but with little else around it. Take one page per photo; a book's two facing pages in one photo also works.</li>
  <li><b>Use even light.</b> Daylight from a window or a ceiling light works well. Avoid your own shadow and the shadow of the phone; move so the light comes from the side. Avoid the flash, which leaves a bright spot.</li>
  <li><b>Flatten the page.</b> Press a book open at the edges, or put a sheet on the table. Curved staves near the spine are harder to read.</li>
  <li><b>Keep the top of the first page in the photo.</b> That is where the tempo marking is.</li>
</ol>
<p>The app reads printed music. Handwritten scores, tablature, and very small notes (such as a pocket score) are not read reliably.</p>

<h2 id="scan">Scans and PDFs</h2>
<p>A flat scan avoids almost every problem above, so use one when you can. 300 dpi in grayscale or black and white is plenty. A PDF from a scanner app on a phone (which straightens and crops the page) also works well. If you have a PDF made by a notation program, open it directly: it is sharper than any photo.</p>

<h2 id="after">After reading</h2>
<p>Compare the names with the page, and play the result while you follow it. If a few notes are wrong, fix them in the editor (see ${link("en", "fix-errors", "how to fix reading mistakes")}); if many are wrong, a new photo is usually faster. If the tempo was missed, set it by hand.</p>
`,
  },
  ja: {
    title: "楽譜をきれいに読み取る撮り方・スキャンのコツ（6通りの写真で比較）",
    heading: "楽譜をきれいに読み取る撮り方・スキャンのコツ",
    nav: "楽譜の撮り方のコツ",
    description: "同じ楽譜を、傾き・斜め・影・ピンぼけ・小さく写る、の 6 通りで撮った画像をアプリで読み取り、音符ごとに比べました。正しく読み取れる楽譜の写真・スキャンの撮り方を解説します。",
    body: () => `
<p class="lead">アプリが楽譜を正しく読み取れるかは、何より写真で決まります。どのくらい差が出るかを確かめるため、同じ楽譜からスマホでさっと撮ったときによくある失敗を再現した 6 通りの画像を作り、アプリで読み取って、元の楽譜と音符ごとに比べました。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol>
  <li><a href="#test">実験：同じ楽譜を 6 通りの写真で</a></li>
  <li><a href="#tips">うまく撮るコツ</a></li>
  <li><a href="#scan">スキャンと PDF</a></li>
  <li><a href="#after">読み取ったあとで</a></li>
</ol></nav>

<h2 id="test">実験：同じ楽譜を 6 通りの写真で</h2>
<p>使ったのは「歓喜の歌」を 2 段の楽譜にしたもの（16 小節・${TOTAL} 音、Moderato ♩ = 108）です。傾き・斜め・影・ぼけ・小ささは同じ画像から作ったので、違いはその失敗だけです。</p>
${gallery("ja")}
${resultTable("ja")}
<p class="cap">「音符の一致率」は、段ごとに、音の高さと長さが正しい音符が正しい順番で読めた割合（余分な音符も減点）。このアプリの読み取りエンジンで測定。</p>
<p>結果から分かること：</p>
<ul>
  <li><b>いちばん悪いのはピンぼけ</b>（${worstBlur}%）。符頭が五線とにじんで、音の高さもリズムも崩れ、拍の合わない小節がいくつもできました。</li>
  <li><b>ページが傾くと音符を落とします</b>（${worstTilt}%）。カメラをページと平行に構えれば防げます。</li>
  <li><b>影は音符には影響しませんでしたが、影の中のテンポの指定は見落としました。</b>文字は音符より崩れやすいようです。</li>
  <li>ほどほどの斜めや、小さくてもくっきりした写真は正しく読めました。エンジンは段のゆがみやコントラストをある程度は自分で補正しますが、限度があります。</li>
</ul>
<p>これは簡単な 1 ページでの結果で、音の多いピアノ曲や、いくつもの失敗が重なった実際の写真ではもっと崩れます。それでも、どの失敗が効くかの目安にはなります。</p>

<h2 id="tips">うまく撮るコツ</h2>
<ol>
  <li><b>まずピントを合わせる。</b>画面の楽譜をタップしてピントを合わせ、手を止めて撮ります。拡大して符頭がくっきりしているか確かめてください。両手で持つか、ひじを机につくとぶれません。</li>
  <li><b>カメラをページと平行に。</b>ページの真ん中の真上から見下ろして、ページが長方形に、五線が水平に写るようにします。</li>
  <li><b>1 ページで画面を埋める。</b>ページ全体を入れつつ、まわりはなるべく写さないようにします。1 枚に 1 ページが基本で、本の見開き 2 ページを 1 枚に撮っても読めます。</li>
  <li><b>明るさを均一に。</b>窓からの昼の光や天井の照明が向いています。自分やスマホの影が落ちないよう、光が横から来る位置で撮ります。フラッシュは光が反射するので避けます。</li>
  <li><b>ページを平らに。</b>本は端を押さえて開き、1 枚の楽譜は机に置きます。綴じ目の近くで曲がった五線は読みにくくなります。</li>
  <li><b>1 ページ目の上の部分も入れる。</b>テンポの指定はそこに書かれています。</li>
</ol>
<p>読み取れるのは印刷された楽譜です。手書きの楽譜、タブ譜、ポケットスコアのような音符がとても小さい楽譜はうまく読めません。</p>

<h2 id="scan">スキャンと PDF</h2>
<p>平らに置いてスキャンすれば、上の失敗はほとんど起きないので、できればスキャンを使ってください。グレースケールか白黒で 300dpi あれば十分です。スマホのスキャンアプリ（ページをまっすぐに直して切り抜いてくれるもの）で作った PDF もよく読めます。楽譜ソフトで作った PDF があれば、どんな写真よりくっきりしているので、そのまま開いてください。</p>

<h2 id="after">読み取ったあとで</h2>
<p>音名を元の楽譜と見比べ、目で追いながら再生してみてください。間違いが少しなら編集画面で直し（${link("ja", "fix-errors", "読み取りミスの直し方")}）、たくさんあるなら撮り直すほうがたいてい早く済みます。テンポを見落としたときは手で設定してください。</p>
`,
  },
  ko: {
    title: "악보를 잘 읽히게 찍는 법·스캔 요령 (6가지 사진으로 비교)",
    heading: "악보를 잘 읽히게 찍는 법·스캔 요령",
    nav: "악보 촬영 요령",
    description: "같은 악보를 기울어짐·비스듬함·그림자·흐림·작게 찍힘 등 6가지로 찍은 이미지를 앱으로 읽어 음표 하나하나 비교했습니다. 정확하게 읽히는 악보 사진·스캔 찍는 법을 설명합니다.",
    body: () => `
<p class="lead">앱이 악보를 정확하게 읽을 수 있는지는 무엇보다 사진에 달려 있습니다. 얼마나 차이가 나는지 확인하려고, 같은 악보로 휴대폰으로 급히 찍을 때 흔한 실수를 재현한 6가지 이미지를 만들어 앱으로 읽고, 원래 악보와 음표 하나하나 비교했습니다.</p>

<nav class="toc" aria-label="목차"><b>목차</b><ol>
  <li><a href="#test">실험: 같은 악보를 6가지 사진으로</a></li>
  <li><a href="#tips">잘 찍는 요령</a></li>
  <li><a href="#scan">스캔과 PDF</a></li>
  <li><a href="#after">읽은 다음에</a></li>
</ol></nav>

<h2 id="test">실험: 같은 악보를 6가지 사진으로</h2>
<p>사용한 것은 “환희의 송가”를 두 단 악보로 만든 것입니다(16마디·${TOTAL}음, Moderato ♩ = 108). 기울어짐·비스듬함·그림자·흐림·작음은 같은 이미지에서 만들었으므로, 차이는 그 실수뿐입니다.</p>
${gallery("ko")}
${resultTable("ko")}
<p class="cap">“음표 일치율”은 보표마다 음 높이와 길이가 맞는 음표를 올바른 순서로 읽은 비율입니다(남는 음표도 감점). 이 앱의 인식 엔진으로 측정했습니다.</p>
<p>결과에서 알 수 있는 것:</p>
<ul>
  <li><b>가장 나쁜 것은 흐린 사진</b>(${worstBlur}%). 음표 머리가 오선과 번져 음 높이도 리듬도 무너지고, 박이 맞지 않는 마디가 여럿 생겼습니다.</li>
  <li><b>페이지가 기울면 음표를 놓칩니다</b>(${worstTilt}%). 카메라를 페이지와 평행하게 들면 막을 수 있습니다.</li>
  <li><b>그림자는 음표에는 영향이 없었지만, 그림자 속의 템포 표시는 놓쳤습니다.</b> 글자는 음표보다 무너지기 쉬운 듯합니다.</li>
  <li>적당히 비스듬한 사진이나, 작아도 선명한 사진은 정확하게 읽었습니다. 엔진은 보표의 비뚤어짐이나 대비를 어느 정도 스스로 보정하지만 한계가 있습니다.</li>
</ul>
<p>이것은 간단한 한 페이지의 결과이며, 음이 많은 피아노 곡이나 여러 실수가 겹친 실제 사진에서는 더 많이 무너집니다. 그래도 어떤 실수가 크게 영향을 주는지 가늠하는 데는 도움이 됩니다.</p>

<h2 id="tips">잘 찍는 요령</h2>
<ol>
  <li><b>먼저 초점을 맞춘다.</b> 화면의 악보를 눌러 초점을 맞추고, 손을 멈춘 채 찍습니다. 확대해서 음표 머리가 선명한지 확인하세요. 두 손으로 들거나 팔꿈치를 책상에 대면 흔들리지 않습니다.</li>
  <li><b>카메라를 페이지와 평행하게.</b> 페이지 한가운데 바로 위에서 내려다보며, 페이지가 직사각형으로, 오선이 수평으로 찍히게 합니다.</li>
  <li><b>한 페이지로 화면을 채운다.</b> 페이지 전체를 넣되, 주변은 되도록 찍히지 않게 합니다. 한 장에 한 페이지가 기본이며, 책의 펼친 두 페이지를 한 장에 찍어도 읽을 수 있습니다.</li>
  <li><b>밝기를 고르게.</b> 창으로 들어오는 낮의 빛이나 천장 조명이 좋습니다. 내 그림자나 휴대폰 그림자가 지지 않도록 빛이 옆에서 오는 자리에서 찍습니다. 플래시는 빛이 반사되므로 피합니다.</li>
  <li><b>페이지를 평평하게.</b> 책은 가장자리를 눌러 펴고, 낱장 악보는 책상에 놓습니다. 제본 부분 가까이에서 휜 오선은 읽기 어려워집니다.</li>
  <li><b>첫 페이지의 윗부분도 넣는다.</b> 템포 표시는 거기에 적혀 있습니다.</li>
</ol>
<p>읽을 수 있는 것은 인쇄된 악보입니다. 손으로 쓴 악보, 타브 악보, 포켓 스코어처럼 음표가 아주 작은 악보는 잘 읽지 못합니다.</p>

<h2 id="scan">스캔과 PDF</h2>
<p>평평하게 놓고 스캔하면 위의 실수는 거의 생기지 않으므로, 할 수 있다면 스캔을 쓰세요. 회색조나 흑백으로 300dpi면 충분합니다. 휴대폰의 스캔 앱(페이지를 똑바로 펴서 잘라 주는 것)으로 만든 PDF도 잘 읽힙니다. 악보 프로그램으로 만든 PDF가 있다면 어떤 사진보다 선명하니 그대로 여세요.</p>

<h2 id="after">읽은 다음에</h2>
<p>계이름을 원래 악보와 비교하고, 눈으로 따라가며 재생해 보세요. 틀린 곳이 조금이면 편집 화면에서 고치고(${link("ko", "fix-errors", "인식 실수 고치는 법")}), 많으면 다시 찍는 편이 대개 빠릅니다. 템포를 놓쳤을 때는 직접 설정하세요.</p>
`,
  },
};
