// Finding and fixing reading mistakes in the editor.
import { shot, link } from "./parts.mjs";

export default {
  slug: "fix-errors",
  // The same article as Sheet Music Player's (see sharedWith in layout.mjs). Only Korean is Note Namer's own.
  sharedWith: { app: "Sheet Music Player", paths: { en: "/sheetmusicplayer/fix-errors/", ja: "/sheetmusicplayer/ja/fix-errors/" } },
  published: "2026-10-24",
  en: {
    title: "How to Find and Fix Sheet Music Reading (OMR) Mistakes",
    heading: "How to find and fix reading mistakes",
    nav: "Fixing reading mistakes",
    description: "Optical music recognition is never perfect. How to find wrong notes quickly by listening, what the “!” measures mean, and how to fix wrong pitches, rhythms, missing notes, and multi-measure rests in the piano-roll editor.",
    body: () => `
<p class="lead">Reading sheet music automatically (optical music recognition) is never perfect: a sharp can be missed, a dotted note can lose its dot, or a note can end up one step too high. This page shows how to find those mistakes quickly and fix them in the app's editor.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol>
  <li><a href="#find">Find mistakes by listening</a></li>
  <li><a href="#flag">Start with the measures marked “!”</a></li>
  <li><a href="#editor">How the editor works</a></li>
  <li><a href="#common">Common mistakes and how to fix them</a></li>
  <li><a href="#names">When the names are wrong</a></li>
  <li><a href="#limits">What the editor cannot change</a></li>
  <li><a href="#save">Save your corrections</a></li>
</ol></nav>

<h2 id="find">Find mistakes by listening</h2>
<p>Play the score while following the printed page. A wrong pitch or rhythm is much easier to hear than to see.</p>
<ul>
  <li><b>Slow down.</b> Lower the tempo (−5 or the slider) so that you can follow every note.</li>
  <li><b>Click a note</b> to move the cursor there, then press Play to listen from that point. Use it to repeat a suspicious passage.</li>
  <li><b>Compare measure by measure.</b> The measure numbers on the score help you find the same place on the page.</li>
</ul>
<p>If almost everything is wrong, fixing note by note takes longer than taking a better photo. See ${link("en", "photo-tips", "how to photograph sheet music")}.</p>

<h2 id="flag">Start with the measures marked “!”</h2>
${shot("en", "app-edit", "The editor with measure 4 highlighted and marked with an exclamation mark because one note is missing", "Measure 4 is marked “!”: one note is missing, so the measure is a quarter note short.")}
<p>Every measure must add up to the time signature: four quarter notes in 4/4, three in 3/4, and so on. When a measure the app read has too many or too few beats, it is highlighted and marked <b>!</b> in the editor. This almost always means a note was missed, added, or given the wrong length. One exception: a piece that starts with a pickup (an upbeat before the first full measure) has a short first measure on purpose, and often a short last measure too, so a “!” there can be correct. Measures that add up can still have a wrong pitch, so listen to those too.</p>

<h2 id="editor">How the editor works</h2>
<p>Switch to <b>Edit</b>. Each note is a box on a piano roll: the keyboard on the left shows the pitch, and time runs from left to right. For a piano score, choose the <b>upper</b> or <b>lower</b> staff at the top.</p>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">To do this</th><th scope="col">Do this</th></tr></thead>
<tbody>
<tr><th scope="row">Change the pitch</th><td>Drag the note up or down, or select it and press <kbd>↑</kbd> <kbd>↓</kbd> (with <kbd>Shift</kbd>: one octave)</td></tr>
<tr><th scope="row">Move it in time</th><td>Drag it left or right, or press <kbd>←</kbd> <kbd>→</kbd></td></tr>
<tr><th scope="row">Change the length</th><td>Drag its right edge</td></tr>
<tr><th scope="row">Add a note</th><td>Click an empty spot</td></tr>
<tr><th scope="row">Delete a note</th><td>Right-click it, or select it and press <kbd>Delete</kbd></td></tr>
<tr><th scope="row">Select several</th><td>Drag across an empty area, then move or delete them together</td></tr>
<tr><th scope="row">Snap to</th><td>Grid: quarter, eighth, sixteenth notes, or eighth-note triplets</td></tr>
<tr><th scope="row">Add or delete measures</th><td>Click a measure number at the top, then “Add after” (with the number of measures) or “Delete”. Click anywhere else to deselect the measure</td></tr>
<tr><th scope="row">Repeat signs and endings</th><td>Click a measure number, then <b>|:</b> (start of a repeat), <b>:|</b> (end of a repeat), <b>1.</b> or <b>2.</b> (1st or 2nd ending). Click again to remove. For an ending of several measures, mark each of them</td></tr>
<tr><th scope="row">Scroll and zoom</th><td>Mouse: the wheel scrolls (<kbd>Shift</kbd>: sideways), <kbd>Ctrl</kbd> + wheel zooms in time. Touch screen: drag an empty spot to scroll, pinch to zoom, and hold a moment before dragging to select several</td></tr>
<tr><th scope="row">Undo / redo</th><td>The arrow buttons, or <kbd>Ctrl</kbd>+<kbd>Z</kbd></td></tr>
</tbody>
</table>
</div>
<p>Switch back to <b>Score</b> to see the corrected staff and play it again.</p>

<h2 id="common">Common mistakes and how to fix them</h2>
<p>These are the kinds of mistakes music recognition programs often make, and the quickest fix for each.</p>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">Mistake</th><th scope="col">Typical cause</th><th scope="col">Fix</th></tr></thead>
<tbody>
<tr><th scope="row">A note one step too high or low</th><td>Notes on ledger lines far above or below the staff, or a note head between lines in a blurred photo</td><td>Drag it up or down to the right key</td></tr>
<tr><th scope="row">A missing sharp, flat, or natural</th><td>Small accidentals; an accidental also applies to the rest of the measure</td><td>Select the note and press <kbd>↑</kbd> or <kbd>↓</kbd> once (one semitone)</td></tr>
<tr><th scope="row">Every F (or every B, …) is wrong</th><td>The key signature was misread</td><td>Fix the notes, or correct the key signature in a notation program</td></tr>
<tr><th scope="row">Wrong length; the measure is marked “!”</th><td>A missed dot, flag, or beam, or a triplet read as plain eighths</td><td>Drag the right edge; use the triplet grid for triplets</td></tr>
<tr><th scope="row">A note is missing or extra</th><td>Notes in a dense chord, or a mark on the paper taken for a note</td><td>Click to add, right-click to delete</td></tr>
<tr><th scope="row">Too few measures after a long rest</th><td>A multi-measure rest (a thick bar with a number) read as a single measure</td><td>Click that measure's number and “Add after” the missing number of measures</td></tr>
<tr><th scope="row">One octave off</th><td>An 8va line, or a clef change that was missed</td><td>Select the notes and press <kbd>Shift</kbd>+<kbd>↑</kbd> or <kbd>↓</kbd></td></tr>
<tr><th scope="row">The 1st ending plays again after the repeat</th><td>The brackets of the 1st and 2nd endings were missed (they are thin lines above the staff)</td><td>Click the measure numbers and mark them <b>1.</b> and <b>2.</b></td></tr>
</tbody>
</table>
</div>

<h2 id="names">When the names are wrong</h2>
<p>A name is wrong when the note under it was read wrong, so fix the note and the name follows. Two patterns are worth knowing:</p>
<ul>
  <li><b>One note has the wrong name</b>: a missed or extra sharp, flat, or natural in front of it, or the note is a step too high or low. Drag the note to the right pitch in the editor.</li>
  <li><b>Many names are a sharp or flat off</b>, all on the same note name (for example every F named F instead of F♯): the <b>key signature</b> was read wrong. Compare the sharps or flats after the clef with the paper. The editor cannot change the key signature (see below); fix the notes one by one, or fix the key in a notation program.</li>
</ul>
<p>See ${link("en", "sharps-and-flats", "sharps, flats, and key signatures")} for how the signs work.</p>

<h2 id="limits">What the editor cannot change</h2>
<p>The editor changes notes, measures, repeat signs, and 1st / 2nd endings. It does not change the key signature, the time signature, clefs, other bar lines, or text. If those are wrong, save the score as MusicXML, fix them in a notation program such as MuseScore, and open the corrected file in this app again. Lyrics and chord symbols are not read in the first place.</p>

<h2 id="save">Save your corrections</h2>
<p>When you switch back to Score (or save), the corrections are kept in the browser along with the score. To keep a copy as a file, press <b>Save as MusicXML (with note names)</b> under the score. When the notes are edited, the score is rebuilt from the notes, so slurs, articulations, and similar markings are not kept in the saved file.</p>
`,
  },
  ja: {
    title: "楽譜の読み取りミス（OMR）の見つけ方と直し方",
    heading: "読み取りミスの見つけ方と直し方",
    nav: "読み取りミスの直し方",
    description: "楽譜の自動読み取り（光学楽譜認識）に間違いはつきもの。聴いて素早く見つけるコツ、「!」の付いた小節の意味、音の高さ・長さの間違いや音符の抜け、複数小節休符を編集画面で直す方法を解説します。",
    body: () => `
<p class="lead">楽譜の自動読み取り（光学楽譜認識）は完璧ではありません。シャープを見落としたり、付点が消えたり、音が 1 つ高くなったりすることがあります。このページでは、そうした間違いを素早く見つけて、アプリの編集画面で直す方法を説明します。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol>
  <li><a href="#find">聴いて間違いを見つける</a></li>
  <li><a href="#flag">「!」の付いた小節から確かめる</a></li>
  <li><a href="#editor">編集画面の使い方</a></li>
  <li><a href="#common">よくある間違いと直し方</a></li>
  <li><a href="#names">音名が違うとき</a></li>
  <li><a href="#limits">編集画面で直せないもの</a></li>
  <li><a href="#save">直した楽譜を保存する</a></li>
</ol></nav>

<h2 id="find">聴いて間違いを見つける</h2>
<p>元の楽譜を目で追いながら再生してください。音の高さやリズムの間違いは、見るより聴くほうがずっと見つけやすいものです。</p>
<ul>
  <li><b>テンポを落とす。</b>−5 やスライダーでテンポを下げると、1 音ずつ追えます。</li>
  <li><b>音符をクリックする。</b>カーソルがそこに移り、「再生」でそこから聴けます。怪しいところを繰り返し聴くのに使えます。</li>
  <li><b>小節ごとに見比べる。</b>楽譜に出る小節番号で、元の楽譜の同じ場所を探せます。</li>
</ul>
<p>ほとんど全部が違っているときは、1 音ずつ直すより撮り直すほうが早く済みます。${link("ja", "photo-tips", "楽譜の撮り方のコツ")}をご覧ください。</p>

<h2 id="flag">「!」の付いた小節から確かめる</h2>
${shot("ja", "app-edit", "4 小節目の音符が 1 つ抜けているため、4 小節目が色づけされ「!」が付いた編集画面", "4 小節目に「!」が付いています。音符が 1 つ抜けて、4分音符 1 つ分足りません。")}
<p>どの小節も、拍の合計は拍子と同じになるはずです（4/4 拍子なら 4分音符 4 つ分、3/4 拍子なら 3 つ分）。読み取った小節の拍が多すぎたり少なすぎたりすると、編集画面でその小節に色が付き、<b>!</b> が表示されます。たいていは、音符の見落とし・余分な音符・長さの読み違いのどれかです。ただし、弱起（アウフタクト）で始まる曲は、最初の小節がもともと短く、最後の小節も短いことが多いので、そこに「!」が付くのは正しい場合があります。拍が合っている小節にも音の高さの間違いはあり得るので、そちらも聴いて確かめてください。</p>

<h2 id="editor">編集画面の使い方</h2>
<p><b>編集</b>に切り替えると、音符がピアノロールの上の四角で表示されます。左の鍵盤が音の高さ、左から右が時間です。ピアノの楽譜では、上の「段」で<b>上段</b>・<b>下段</b>を切り替えます。</p>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">したいこと</th><th scope="col">操作</th></tr></thead>
<tbody>
<tr><th scope="row">音の高さを変える</th><td>音符を上下にドラッグ。または選んで <kbd>↑</kbd> <kbd>↓</kbd>（<kbd>Shift</kbd> を押しながらで 1 オクターブ）</td></tr>
<tr><th scope="row">タイミングをずらす</th><td>左右にドラッグ。または <kbd>←</kbd> <kbd>→</kbd></td></tr>
<tr><th scope="row">長さを変える</th><td>四角の右端をドラッグ</td></tr>
<tr><th scope="row">音符を追加する</th><td>空いている所をクリック</td></tr>
<tr><th scope="row">音符を削除する</th><td>右クリック。または選んで <kbd>Delete</kbd></td></tr>
<tr><th scope="row">まとめて選ぶ</th><td>空いている所をドラッグして囲み、まとめて移動・削除</td></tr>
<tr><th scope="row">マス目</th><td>4分音符・8分音符・16分音符・3連8分音符から選ぶ</td></tr>
<tr><th scope="row">小節を追加・削除する</th><td>上の小節番号をクリックし、数を入れて「後ろに追加」、または「削除」。ほかの所をクリックすると小節の選択が外れる</td></tr>
<tr><th scope="row">繰り返し記号・かっこ</th><td>小節番号をクリックし、<b>|:</b>（繰り返しの始まり）・<b>:|</b>（繰り返しの終わり）・<b>1.</b>・<b>2.</b>（1番かっこ・2番かっこ）。もう一度押すと外れる。何小節もあるかっこは、その小節すべてに付ける</td></tr>
<tr><th scope="row">スクロール・拡大縮小</th><td>マウス：ホイールでスクロール（<kbd>Shift</kbd> で横）、<kbd>Ctrl</kbd>＋ホイールで横方向に拡大・縮小。タッチ操作：空いている所をドラッグでスクロール、ピンチで拡大・縮小。まとめて選ぶときは少し長押ししてからドラッグ</td></tr>
<tr><th scope="row">元に戻す・やり直す</th><td>矢印のボタン。または <kbd>Ctrl</kbd>+<kbd>Z</kbd></td></tr>
</tbody>
</table>
</div>
<p><b>楽譜</b>に戻ると、直した五線譜が表示され、そのまま再生できます。</p>

<h2 id="common">よくある間違いと直し方</h2>
<p>楽譜の読み取りソフトで起こりやすい間違いと、いちばん早い直し方です。</p>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">間違い</th><th scope="col">よくある原因</th><th scope="col">直し方</th></tr></thead>
<tbody>
<tr><th scope="row">音が 1 つ高い・低い</th><td>五線から離れた加線の音符や、ぼけた写真で線と線の間にある符頭</td><td>上下にドラッグして正しい鍵盤へ</td></tr>
<tr><th scope="row">シャープ・フラット・ナチュラルが抜ける</th><td>臨時記号が小さい。臨時記号はその小節の終わりまで効く</td><td>音符を選んで <kbd>↑</kbd> か <kbd>↓</kbd> を 1 回（半音）</td></tr>
<tr><th scope="row">ファ（またはシなど）がすべて違う</th><td>調号の読み違い</td><td>音符を直すか、楽譜ソフトで調号を直す</td></tr>
<tr><th scope="row">長さが違い、小節に「!」が付く</th><td>付点・旗・連桁の見落とし、3連符をふつうの 8分音符と読んだ</td><td>右端をドラッグ。3連符はマス目を「3連8分音符」に</td></tr>
<tr><th scope="row">音符が足りない・多い</th><td>音の多い和音、紙の汚れを音符と読んだ</td><td>クリックで追加、右クリックで削除</td></tr>
<tr><th scope="row">長い休みの後で小節が足りない</th><td>複数小節休符（数字の付いた太い横線）を 1 小節として読んだ</td><td>その小節番号をクリックし、足りない数だけ「後ろに追加」</td></tr>
<tr><th scope="row">1 オクターブずれる</th><td>8va の線や、途中の音部記号の変更の見落とし</td><td>音符を選んで <kbd>Shift</kbd>+<kbd>↑</kbd> か <kbd>↓</kbd></td></tr>
<tr><th scope="row">繰り返しのあとも 1番かっこを弾く</th><td>1番・2番かっこ（五線の上の細い線）の見落とし</td><td>小節番号をクリックし、<b>1.</b>・<b>2.</b> を付ける</td></tr>
</tbody>
</table>
</div>

<h2 id="names">音名が違うとき</h2>
<p>音名が違うのは、その音符を読み違えたときです。音符を直せば、音名も直ります。知っておくと早いパターンが 2 つあります。</p>
<ul>
  <li><b>1 つだけ音名が違う</b>：その音符の前の ♯・♭・♮ の見落としや読み過ぎ、または音符が 1 つ高い・低い。編集画面で音符を正しい高さにドラッグしてください。</li>
  <li><b>同じ音名がどれも ♯・♭ の分だけ違う</b>（たとえばファがすべて「ファ♯」ではなく「ファ」）：<b>調号</b>を読み違えています。音部記号のすぐ右の ♯・♭ を元の楽譜と見比べてください。調号は編集画面では直せないので（下の項目）、音符を 1 つずつ直すか、楽譜ソフトで調号を直してください。</li>
</ul>
<p>記号の意味は${link("ja", "sharps-and-flats", "♯・♭と調号の読み方")}をご覧ください。</p>

<h2 id="limits">編集画面で直せないもの</h2>
<p>編集画面で直せるのは音符・小節・繰り返し記号・1番／2番かっこです。調号・拍子記号・音部記号・そのほかの小節線・文字は直せません。これらが違うときは、MusicXML で保存して MuseScore などの楽譜ソフトで直し、直したファイルをこのアプリでもう一度開いてください。歌詞とコードネームは、もともと読み取りません。</p>

<h2 id="save">直した楽譜を保存する</h2>
<p>「楽譜」に戻ったとき（または保存したとき）に、直した内容が楽譜と一緒にブラウザに保存されます。ファイルとして残すときは 楽譜の下の <b>MusicXML（音名入り）で保存</b>を押してください。音符を編集すると、音符から楽譜を作り直すので、スラーやアーティキュレーションなどの記号は保存したファイルに残りません。</p>
`,
  },
  ko: {
    title: "악보 인식(OMR) 실수 찾는 법과 고치는 법",
    heading: "인식 실수 찾는 법과 고치는 법",
    nav: "인식 실수 고치는 법",
    description: "악보 자동 인식(광학 악보 인식)에 실수는 따르기 마련입니다. 들어서 빨리 찾는 요령, “!”가 붙은 마디의 뜻, 음 높이·길이 실수나 빠진 음표, 여러 마디 쉼표를 편집 화면에서 고치는 법을 설명합니다.",
    body: () => `
<p class="lead">악보 자동 인식(광학 악보 인식, OMR)은 완벽하지 않습니다. 샤프를 놓치거나, 점이 사라지거나, 음이 하나 높아지기도 합니다. 이 페이지에서는 그런 실수를 빨리 찾아 앱의 편집 화면에서 고치는 법을 설명합니다.</p>

<nav class="toc" aria-label="목차"><b>목차</b><ol>
  <li><a href="#find">들어서 실수 찾기</a></li>
  <li><a href="#flag">“!”가 붙은 마디부터 확인하기</a></li>
  <li><a href="#editor">편집 화면 사용법</a></li>
  <li><a href="#common">흔한 실수와 고치는 법</a></li>
  <li><a href="#names">계이름이 틀릴 때</a></li>
  <li><a href="#limits">편집 화면에서 고칠 수 없는 것</a></li>
  <li><a href="#save">고친 악보 저장하기</a></li>
</ol></nav>

<h2 id="find">들어서 실수 찾기</h2>
<p>원래 악보를 눈으로 따라가면서 재생해 보세요. 음 높이나 리듬이 틀린 곳은 눈으로 보는 것보다 귀로 듣는 편이 훨씬 찾기 쉽습니다.</p>
<ul>
  <li><b>템포를 늦춘다.</b> −5나 슬라이더로 템포를 낮추면 한 음씩 따라갈 수 있습니다.</li>
  <li><b>음표를 클릭한다.</b> 커서가 그곳으로 옮겨 가고, ▶로 거기서부터 들을 수 있습니다. 의심스러운 곳을 반복해서 듣는 데 씁니다.</li>
  <li><b>마디마다 비교한다.</b> 악보에 나오는 마디 번호로 원래 악보의 같은 곳을 찾을 수 있습니다.</li>
</ul>
<p>거의 전부가 틀렸다면 한 음씩 고치는 것보다 다시 찍는 편이 빠릅니다. ${link("ko", "photo-tips", "악보 촬영 요령")}을 보세요.</p>

<h2 id="flag">“!”가 붙은 마디부터 확인하기</h2>
${shot("ko", "app-edit", "4마디의 음표가 하나 빠져서 4마디가 색칠되고 “!”가 붙은 편집 화면", "4마디에 “!”가 붙어 있습니다. 음표가 하나 빠져서 4분음표 하나만큼 모자랍니다.")}
<p>어느 마디든 박의 합은 박자표와 같아야 합니다(4/4박자라면 4분음표 4개만큼, 3/4박자라면 3개만큼). 읽은 마디의 박이 너무 많거나 적으면, 편집 화면에서 그 마디에 색이 칠해지고 <b>!</b>가 표시됩니다. 대개는 음표를 놓쳤거나, 남는 음표가 있거나, 길이를 잘못 읽은 것입니다. 다만 못갖춘마디로 시작하는 곡은 첫 마디가 원래 짧고 마지막 마디도 짧은 경우가 많아서, 거기에 “!”가 붙는 것은 맞을 수 있습니다. 박이 맞는 마디에도 음 높이 실수는 있을 수 있으니 그쪽도 들어서 확인하세요.</p>

<h2 id="editor">편집 화면 사용법</h2>
<p><b>편집</b>으로 바꾸면 음표가 피아노 롤 위의 네모로 표시됩니다. 왼쪽의 건반이 음 높이, 왼쪽에서 오른쪽이 시간입니다. 피아노 악보에서는 위쪽의 “보표”에서 <b>위</b>·<b>아래</b>를 바꿉니다.</p>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">하고 싶은 것</th><th scope="col">조작</th></tr></thead>
<tbody>
<tr><th scope="row">음 높이 바꾸기</th><td>음표를 위아래로 끌기. 또는 골라서 <kbd>↑</kbd> <kbd>↓</kbd>(<kbd>Shift</kbd>를 누른 채로 한 옥타브)</td></tr>
<tr><th scope="row">타이밍 옮기기</th><td>좌우로 끌기. 또는 <kbd>←</kbd> <kbd>→</kbd></td></tr>
<tr><th scope="row">길이 바꾸기</th><td>네모의 오른쪽 끝을 끌기</td></tr>
<tr><th scope="row">음표 추가</th><td>빈 곳을 클릭</td></tr>
<tr><th scope="row">음표 삭제</th><td>오른쪽 클릭. 또는 골라서 <kbd>Delete</kbd></td></tr>
<tr><th scope="row">여러 개 고르기</th><td>빈 곳을 끌어서 감싸고, 한꺼번에 이동·삭제</td></tr>
<tr><th scope="row">격자</th><td>4분음표·8분음표·16분음표·8분음표 셋잇단 중에서 고르기</td></tr>
<tr><th scope="row">마디 추가·삭제</th><td>위의 마디 번호를 클릭하고, 개수를 넣어 “뒤에 추가”, 또는 “삭제”. 다른 곳을 클릭하면 마디 선택이 풀린다</td></tr>
<tr><th scope="row">도돌이표·괄호</th><td>마디 번호를 클릭하고 <b>|:</b>(도돌이 시작)·<b>:|</b>(도돌이 끝)·<b>1.</b>·<b>2.</b>(1번 괄호·2번 괄호). 한 번 더 누르면 빠진다. 여러 마디에 걸친 괄호는 그 마디 모두에 붙인다</td></tr>
<tr><th scope="row">스크롤·확대 축소</th><td>마우스: 휠로 스크롤(<kbd>Shift</kbd>로 가로), <kbd>Ctrl</kbd>+휠로 가로 방향 확대·축소. 터치: 빈 곳을 끌어서 스크롤, 두 손가락으로 확대·축소. 여러 개를 고를 때는 잠깐 길게 누른 다음 끌기</td></tr>
<tr><th scope="row">실행 취소·다시 실행</th><td>화살표 버튼. 또는 <kbd>Ctrl</kbd>+<kbd>Z</kbd></td></tr>
</tbody>
</table>
</div>
<p><b>악보</b>로 돌아가면 고친 오선보가 나오고, 그대로 재생할 수 있습니다.</p>

<h2 id="common">흔한 실수와 고치는 법</h2>
<p>악보 인식 프로그램에서 생기기 쉬운 실수와, 가장 빨리 고치는 법입니다.</p>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">실수</th><th scope="col">흔한 원인</th><th scope="col">고치는 법</th></tr></thead>
<tbody>
<tr><th scope="row">음이 하나 높거나 낮다</th><td>오선에서 먼 덧줄의 음표나, 흐린 사진에서 줄과 줄 사이에 걸친 음표 머리</td><td>위아래로 끌어서 올바른 건반으로</td></tr>
<tr><th scope="row">올림표·내림표·제자리표가 빠진다</th><td>임시표가 작다. 임시표는 그 마디 끝까지 적용된다</td><td>음표를 골라 <kbd>↑</kbd>나 <kbd>↓</kbd>를 한 번(반음)</td></tr>
<tr><th scope="row">파(또는 시 등)가 모두 틀리다</th><td>조표를 잘못 읽음</td><td>음표를 고치거나, 악보 프로그램에서 조표를 고친다</td></tr>
<tr><th scope="row">길이가 틀리고 마디에 “!”가 붙는다</th><td>점·꼬리·빔을 놓침, 셋잇단음표를 보통 8분음표로 읽음</td><td>오른쪽 끝을 끌기. 셋잇단음표는 격자를 “8분음표 셋잇단”으로</td></tr>
<tr><th scope="row">음표가 모자라거나 많다</th><td>음이 많은 화음, 종이의 얼룩을 음표로 읽음</td><td>클릭으로 추가, 오른쪽 클릭으로 삭제</td></tr>
<tr><th scope="row">긴 쉼 뒤에 마디가 모자란다</th><td>여러 마디 쉼표(숫자가 붙은 굵은 가로줄)를 한 마디로 읽음</td><td>그 마디 번호를 클릭하고, 모자란 수만큼 “뒤에 추가”</td></tr>
<tr><th scope="row">한 옥타브 어긋난다</th><td>8va 선이나, 도중의 음자리표 변경을 놓침</td><td>음표를 골라 <kbd>Shift</kbd>+<kbd>↑</kbd>나 <kbd>↓</kbd></td></tr>
<tr><th scope="row">도돌이 뒤에도 1번 괄호를 연주한다</th><td>1번·2번 괄호(오선 위의 가는 선)를 놓침</td><td>마디 번호를 클릭하고 <b>1.</b>·<b>2.</b>를 붙인다</td></tr>
</tbody>
</table>
</div>

<h2 id="names">계이름이 틀릴 때</h2>
<p>계이름이 틀리는 것은 그 음표를 잘못 읽었을 때입니다. 음표를 고치면 계이름도 바로잡힙니다. 알아 두면 빠른 패턴이 두 가지 있습니다.</p>
<ul>
  <li><b>하나만 계이름이 틀리다</b>: 그 음표 앞의 ♯·♭·♮을 놓쳤거나 잘못 읽었거나, 음표가 하나 높거나 낮습니다. 편집 화면에서 음표를 올바른 높이로 끌어 주세요.</li>
  <li><b>같은 계이름이 모두 ♯·♭만큼 틀리다</b>(예를 들어 파가 모두 “파♯”이 아니라 “파”): <b>조표</b>를 잘못 읽은 것입니다. 음자리표 바로 오른쪽의 ♯·♭을 원래 악보와 비교하세요. 조표는 편집 화면에서 고칠 수 없으므로(아래 항목), 음표를 하나씩 고치거나 악보 프로그램에서 조표를 고쳐 주세요.</li>
</ul>
<p>기호의 뜻은 ${link("ko", "sharps-and-flats", "♯·♭과 조표 읽는 법")}을 보세요.</p>

<h2 id="limits">편집 화면에서 고칠 수 없는 것</h2>
<p>편집 화면에서 고칠 수 있는 것은 음표·마디·도돌이표·1번/2번 괄호입니다. 조표·박자표·음자리표·그 밖의 세로줄·글자는 고칠 수 없습니다. 이것들이 틀렸을 때는 MusicXML로 저장해 MuseScore 같은 악보 프로그램에서 고치고, 고친 파일을 이 앱에서 다시 열어 주세요. 가사와 코드 이름은 처음부터 읽지 않습니다.</p>

<h2 id="save">고친 악보 저장하기</h2>
<p>“악보”로 돌아갈 때(또는 저장할 때) 고친 내용이 악보와 함께 브라우저에 저장됩니다. 파일로 남기려면 악보 아래의 <b>MusicXML로 저장 (계이름 포함)</b>을 누르세요. 음표를 편집하면 음표로부터 악보를 다시 만들기 때문에, 이음줄이나 아티큘레이션 같은 기호는 저장한 파일에 남지 않습니다.</p>
`,
  },
};
