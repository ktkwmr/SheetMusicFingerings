// How to use the app, step by step, with screenshots (scripts/render-guide-images.mjs).
import { shot, image, link, MAX_FILES } from "./parts.mjs";

export default {
  slug: "guide",
  published: "2026-12-30",
  modified: "2026-12-30",
  en: {
    title: "How to Add Recorder and Saxophone Fingerings to Sheet Music from a Photo",
    heading: "How to add fingerings to sheet music from a photo",
    nav: "How to use Sheet Music Fingerings",
    description: "Step-by-step guide to Sheet Music Fingerings: photograph sheet music, choose soprano or alto recorder, alto or tenor sax, and get a fingering chart under every note. Alternate fingerings, notes out of range, transposing for sax, fixing mistakes, and printing.",
    body: () => `
<p class="lead">Sheet Music Fingerings reads printed sheet music from a photo, an image, or a PDF and puts a fingering chart under every note, for soprano and alto recorder and for alto and tenor saxophone. Play from the screen, or print the page. This guide walks through each step with screenshots.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol start="0">
  <li><a href="#need">What you need</a></li>
  <li><a href="#sample">Choose your instrument</a></li>
  <li><a href="#open">Open your score</a></li>
  <li><a href="#read">Wait for the reading</a></li>
  <li><a href="#part">Choose your part</a></li>
  <li><a href="#fingerings">Read the fingerings</a></li>
  <li><a href="#sax">Saxophone: what is the score written for?</a></li>
  <li><a href="#range">Notes marked “!”</a></li>
  <li><a href="#listen">Check by ear</a></li>
  <li><a href="#edit">Fix mistakes</a></li>
  <li><a href="#print">Print, save as images, share</a></li>
  <li><a href="#recent">Recent scores</a></li>
  <li><a href="#trouble">When it does not work</a></li>
</ol></nav>

<h2 id="need">What you need</h2>
<ul>
  <li><b>An iPhone with Safari (iOS 27.2 or later), an Android phone with Chrome (137 or later), or a computer with Chrome or Edge (137 or later).</b> The reading engine needs a browser feature called JavaScript Promise Integration (JSPI); browsers without it show a message instead. Newer Firefox (153+) and Safari on a Mac or iPad (27+) also have it, but are untested.</li>
  <li><b>An internet connection the first time you read a photo.</b> The app downloads its reading engine once (about 130 MB) and keeps it in the browser. After that it starts right away.</li>
  <li><b>Printed sheet music</b> in standard notation. Handwritten music and tablature are not supported.</li>
</ul>
<p>The app is free and needs no account. The notes are read inside your browser, so your sheet music is never uploaded.</p>

<h2 id="sample">1. Choose your instrument</h2>
${shot("en", "app-start", "The app when it opens: the Open a score panel on the left, and the sample Twinkle, Twinkle, Little Star with a recorder fingering under every note; the choice of instrument is above the score", "The first screen, with the sample. The instrument is chosen above the score.")}
<p>When no score is open, the app shows a sample, “Twinkle, Twinkle, Little Star”, with its fingerings. Choose <b>Soprano recorder</b>, <b>Alto recorder</b>, <b>Alto sax</b>, or <b>Tenor sax</b> above the score, and the charts change at once. The app remembers your instrument.</p>
<p>For the soprano recorder, also choose <b>Baroque (English)</b> or <b>German</b>. The two finger F and a few other notes differently. If you are not sure which one you have, see ${link("en", "soprano-recorder-fingering-chart", "how to tell a Baroque from a German recorder")}.</p>

<h2 id="open">2. Open your score</h2>
<p>There are three ways to open sheet music:</p>
<ul>
  <li><b>Take a photo</b>: on a phone, the camera opens. Hold the page flat, straight on, and fill the frame with it.</li>
  <li><b>Choose a file</b>: images (JPEG, PNG, WebP, …) or PDFs.</li>
  <li><b>Drop a file</b> on the panel (on a computer).</li>
</ul>
<p>The files are added to a list (up to ${MAX_FILES}), numbered in the order you chose them. Drag the handle to change the order, then press <b>Read the score</b>: the files are read in that order and joined into one score. A MusicXML file (<code>.musicxml</code>, <code>.mxl</code>, <code>.xml</code>) opens immediately without reading.</p>
${shot("en", "app-list", "The list of files to read: two photos numbered 1 and 2, each with a delete button and a handle, and the Read the score button", "The files to read, in order. Drag the handle (≡) to change the order.")}
<p>How you take the photo makes a difference. See ${link("en", "photo-tips", "how to photograph sheet music for better results")}.</p>

<h2 id="read">3. Wait for the reading</h2>
${shot("en", "app-reading", "The app while reading: a progress bar says Reading the staves", "While the app reads, the panel shows each step and a progress bar.")}
<p>The app finds the staves and notes, then reads the staves one by one. This takes roughly 10 to 60 seconds per page, depending on the device and the number of staves. The first time, the download of the engine comes before this. You can cancel at any time.</p>

<h2 id="part">4. Choose your part</h2>
${shot("en", "app-part", "A piano score just opened: above it the question Which part do you play? with a button for each part", "A score with two parts. Only the part you choose is shown.")}
<p>When the score has several parts, such as the right and left hand of a piano score or the voices of an ensemble, the app asks <b>Which part do you play?</b> Only that part is shown and played. Use <b>Change</b> next to <b>Part</b> to choose another one later.</p>
<p>A recorder or saxophone plays one note at a time, so of a <b>chord</b> only one note is shown. A message above the score says how many places this concerns, and lets you switch between the top and the bottom note.</p>

<h2 id="fingerings">5. Read the fingerings</h2>
${shot("en", "app-fingerings", "The score read from the photo, with a fingering chart and the note name under every note", "The score with its fingerings. Black = covered or pressed.")}
<p><b>Black</b> means covered (recorder) or pressed (saxophone), <b>white</b> means open. A recorder hole that is half black is partly covered. Rests, and notes tied from the one before, get no chart. The sharps and flats of the key signature are taken into account.</p>
<p>Tap a chart to see it larger, with the fingers in words:</p>
${shot("en", "app-detail", "The window for one note: a large chart of the usual fingering, the alternates next to it, and the fingering in words", "The details of a note. Where there are alternates, choose the one you want.")}
<p>Some notes have <b>alternate fingerings</b>. The one you choose is used for every note of that height in this score, also in print. All the notes are listed in the charts for the ${link("en", "soprano-recorder-fingering-chart", "soprano recorder")}, the ${link("en", "alto-recorder-fingering-chart", "alto recorder")}, and the ${link("en", "saxophone-fingering-chart", "saxophone")}.</p>
<p>Under <b>Note names</b> you choose how the names are written: C D E, Do Re Mi, ドレミ, and others, or names in the key such as movable Do.</p>

<h2 id="sax">6. Saxophone: what is the score written for?</h2>
${shot("en", "app-sax", "Alto sax chosen, and Piano, voice, etc. under This score is written for: the score is rewritten in a new key with saxophone fingerings", "A song in F major, rewritten for the alto sax in D major.")}
<p>A saxophone sounds lower than its music is written. Tell the app which kind of score you have at <b>This score is written for</b>:</p>
<ul>
  <li><b>Saxophone</b>: the music was written for your instrument. The notes stay as they are.</li>
  <li><b>Piano, voice, etc.</b>: the score is rewritten, so that your saxophone sounds at the original pitch and fits the piano or the singer.</li>
</ul>
<p>A MusicXML file that says how it is transposed is recognized automatically. More about this: ${link("en", "transposing-for-saxophone", "how to transpose piano and vocal music for saxophone")}.</p>
<p>To move the music by any other distance, use − and + next to <b>Transpose</b>, under the tempo (up to an octave). The fingerings follow.</p>

<h2 id="range">7. Notes marked “!”</h2>
<p>A red <b>!</b> with “Too low” or “Too high” is a note that your instrument cannot play. Press <b>Up an octave</b> or <b>Down an octave</b> above the score to move the whole piece. If that does not help, choose another part or another instrument. Now and then a “!” is simply a note that was read wrong.</p>

<h2 id="listen">8. Check by ear</h2>
<p>The reading can contain mistakes, and a wrong note gets a wrong fingering. Press ▶ to hear the score while a blue cursor moves along the staff: a wrong pitch or rhythm is easier to hear than to see. ❚❚ pauses, ■ stops and goes back to the beginning, and clicking a note moves the cursor there. Change the tempo with −5 / +5, the number, or the slider, and turn on <b>Metronome</b> or <b>Count-in</b> to play along. You hear the pitch your instrument really sounds: a soprano recorder an octave higher than written, a saxophone lower.</p>

<h2 id="edit">9. Fix mistakes</h2>
${shot("en", "app-edit", "The editor: a piano roll with the notes as black boxes and measure 4 highlighted with an exclamation mark", "The editor. Measures whose beats did not add up are marked with “!”.")}
<p>Switch to <b>Edit</b> to see the notes as boxes on a piano roll: up and down is the pitch, left to right is time. Drag a box to move it, drag its right edge to change its length, click an empty spot to add a note, and right-click (or press <kbd>Delete</kbd>) to remove one. Measures marked <b>!</b> had too many or too few beats when they were read, so start with those. Switch back to <b>Score</b>: the staff and the fingerings are drawn again with your changes. See ${link("en", "fix-errors", "how to fix reading mistakes")}.</p>

<h2 id="print">10. Print, save as images, share</h2>
${shot("en", "app-actions", "The three large buttons under the score: Print, Save image, and Share, and under them Save as MusicXML and the Made with Sheet Music Fingerings checkbox", "Under the score: Print, Save image, Share.")}
<p>The three buttons under the score turn the score with its fingerings into A4 pages:</p>
<ul>
  <li><b>Print</b>: prints the pages only (no buttons). To make a PDF, choose “Save as PDF” in the print dialog.</li>
  <li><b>Save image</b>: saves each page as a PNG image.</li>
  <li><b>Share</b>: sends the page images through your phone's share menu (messages, mail, …). If the browser asks for another tap, press Share again. Where images cannot be shared, they are saved and the app's link is shared or copied.</li>
</ul>
${image("page-en.webp", 700, 990, "An A4 page: the title Twinkle, Twinkle, Little Star, the score with a fingering chart under every note, and a small line at the bottom", "A saved page. The line at the bottom gives the title and “Made with Sheet Music Fingerings”.", "shot")}
<p>Each page has a small line at the bottom with the title and “Made with Sheet Music Fingerings”, so people who get the picture can find the app. To leave out the app's name, untick <b>Add “Made with Sheet Music Fingerings” under printed and saved pages</b> under the buttons. <b>Save as MusicXML (with note names)</b>, next to it, saves a file for MuseScore and other notation programs, with the note names as lyrics. The fingering charts are not in that file.</p>

<h2 id="recent">11. Recent scores</h2>
<p>The title of the score is shown above it: the title written in a MusicXML file, or the date and time it was read. Click it to rename it; the printed pages use it. The last 10 scores are kept in the browser and listed under <b>Recent scores</b>; tap one to open it again. <b>Clear history</b> removes the list, and <b>Clear</b> removes the open score.</p>

<h2 id="trouble">When it does not work</h2>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">Message or problem</th><th scope="col">What to try</th></tr></thead>
<tbody>
<tr><th scope="row">“This browser cannot run the reading engine”</th><td>Update your iPhone to iOS 27.2 or later and use Safari, or use the latest Chrome on Android or Chrome or Edge on a computer.</td></tr>
<tr><th scope="row">“No staves or notes were found”</th><td>Use a sharper photo or a scan, with the whole page in the frame and the page filling most of it.</td></tr>
<tr><th scope="row">“The browser ran out of memory”</th><td>Close other tabs, or read fewer pages at a time.</td></tr>
<tr><th scope="row">The fingerings of one note are wrong everywhere</th><td>The key signature may have been read wrong. Compare the first line with the paper (see ${link("en", "fix-errors", "how to fix reading mistakes")}).</td></tr>
<tr><th scope="row">It sounds wrong together with a piano (saxophone)</th><td>Check <a href="#sax">This score is written for</a>: for a piano or vocal score, choose “Piano, voice, etc.”</td></tr>
<tr><th scope="row">Share does not send the images</th><td>Press Share again. Some browsers can share only the link; the images are then saved to your downloads.</td></tr>
</tbody>
</table>
</div>
<p>More answers are in the ${link("en", "faq", "FAQ")}.</p>
`,
  },
  ja: {
    title: "楽譜の写真にリコーダー・サックスの運指を付ける方法（使い方ガイド）",
    heading: "楽譜に運指を付ける方法（使い方ガイド）",
    nav: "使い方ガイド",
    description: "Sheet Music Fingerings の使い方を画面つきで解説。楽譜を写真に撮ると、ソプラノ・アルトリコーダー、アルト・テナーサックスの運指図がすべての音符に付きます。替え指、音域外の「!」、サックス用の移調、間違いの直し方、印刷まで。",
    body: () => `
<p class="lead">Sheet Music Fingerings は、印刷された楽譜の写真・画像・PDF を読み取って、すべての音符の下に運指図を付けるアプリです。ソプラノリコーダー・アルトリコーダー・アルトサックス・テナーサックスに対応しています。画面を見ながら吹くことも、印刷することもできます。このガイドでは、画面を見ながら順に使い方を説明します。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol start="0">
  <li><a href="#need">必要なもの</a></li>
  <li><a href="#sample">楽器を選ぶ</a></li>
  <li><a href="#open">自分の楽譜を開く</a></li>
  <li><a href="#read">読み取りを待つ</a></li>
  <li><a href="#part">パートを選ぶ</a></li>
  <li><a href="#fingerings">運指図の見方と替え指</a></li>
  <li><a href="#sax">サックス：楽譜の種類を選ぶ</a></li>
  <li><a href="#range">「!」が付いた音</a></li>
  <li><a href="#listen">聴いて確かめる</a></li>
  <li><a href="#edit">間違いを直す</a></li>
  <li><a href="#print">印刷・画像で保存・共有</a></li>
  <li><a href="#recent">最近の楽譜</a></li>
  <li><a href="#trouble">うまくいかないとき</a></li>
</ol></nav>

<h2 id="need">必要なもの</h2>
<ul>
  <li><b>iPhone の Safari（iOS 27.2 以降）、Android の Chrome（137 以降）、または PC の Chrome・Edge（137 以降）。</b>読み取りエンジンには JavaScript Promise Integration（JSPI）というブラウザの機能が必要で、ないブラウザでは案内を表示します。新しい Firefox（153 以降）・Mac や iPad の Safari（27 以降）にもこの機能はありますが、動作は確認していません。</li>
  <li><b>初めて写真を読み取るときだけインターネット接続。</b>読み取りエンジン（約 130MB）を 1 回だけダウンロードしてブラウザに保存します。次からはすぐに始まります。</li>
  <li><b>印刷された五線譜。</b>手書きの楽譜とタブ譜には対応していません。</li>
</ul>
<p>無料で、登録も要りません。読み取りはブラウザの中で行うので、楽譜がアップロードされることはありません。</p>

<h2 id="sample">1. 楽器を選ぶ</h2>
${shot("ja", "app-start", "開いたときの画面。左に「楽譜を開く」パネル、右に見本の「きらきら星」。すべての音符の下にリコーダーの運指図があり、楽譜の上で楽器を選べる", "最初の画面。見本の楽譜が表示されています。楽器は楽譜の上で選びます。")}
<p>楽譜を開いていないときは、見本の「きらきら星」を運指付きで表示します。楽譜の上で<b>ソプラノリコーダー</b>・<b>アルトリコーダー</b>・<b>アルトサックス</b>・<b>テナーサックス</b>を選ぶと、運指図がすぐに切り替わります。選んだ楽器は次に開いたときも残っています。</p>
<p>ソプラノリコーダーは、<b>バロック式（イギリス式）</b>か<b>ジャーマン式（ドイツ式）</b>かも選びます。ファなどの指がちがいます。どちらか分からないときは、${link("ja", "soprano-recorder-fingering-chart", "バロック式とジャーマン式の見分け方")}をご覧ください。</p>

<h2 id="open">2. 自分の楽譜を開く</h2>
<p>楽譜の開き方は 3 つあります。</p>
<ul>
  <li><b>写真を撮る</b>：スマホではカメラが開きます。楽譜を平らにして、正面から、枠いっぱいに撮ってください。</li>
  <li><b>ファイルを選ぶ</b>：画像（JPEG・PNG・WebP など）や PDF。</li>
  <li>パネルにファイルを<b>ドロップ</b>する（PC）。</li>
</ul>
<p>選んだファイルは一覧に（${MAX_FILES} 個まで）、選んだ順に番号が付いて並びます。ハンドルをドラッグすると順番を変えられます。「<b>楽譜を読み取る</b>」を押すと、並んだ順に読み取って 1 つの楽譜につなげます。MusicXML のファイル（<code>.musicxml</code>・<code>.mxl</code>・<code>.xml</code>）は、読み取りなしですぐに開きます。</p>
${shot("ja", "app-list", "読み取るファイルの一覧。1・2 の番号が付いた 2 枚の写真に、それぞれ削除ボタンとハンドルがあり、その下に「楽譜を読み取る」ボタンがある", "読み取るファイルが順番に並びます。ハンドル（≡）をドラッグすると順番を変えられます。")}
<p>写真の撮り方で結果が変わります。${link("ja", "photo-tips", "楽譜をきれいに読み取る撮り方のコツ")}もご覧ください。</p>

<h2 id="read">3. 読み取りを待つ</h2>
${shot("ja", "app-reading", "読み取り中の画面。「段ごとに読み取り中」と進み具合が出ている", "読み取り中は、パネルに今の作業と進み具合が出ます。")}
<p>アプリは五線と音符の位置を見つけ、段ごとに音符を読み取ります。端末の性能と段の数によって、1 ページ 10〜60 秒ほどかかります。初回は、その前にエンジンのダウンロードが入ります。途中で「キャンセル」もできます。</p>

<h2 id="part">4. パートを選ぶ</h2>
${shot("ja", "app-part", "ピアノの楽譜を開いたところ。楽譜の上に「どのパートを吹きますか？」とパートごとのボタンがある", "パートが 2 つある楽譜。選んだパートだけが表示されます。")}
<p>ピアノ譜の右手・左手や、合奏の楽譜のようにパートが複数あるときは、「<b>どのパートを吹きますか？</b>」と聞きます。選んだパートだけを表示・再生します。あとから変えるときは、<b>パート</b>の横の<b>変更</b>を押します。</p>
<p>リコーダーやサックスは一度に 1 つの音しか出せないので、<b>和音</b>は 1 音だけを表示します。楽譜の上に、和音が何か所あるかを示し、一番上の音か一番下の音かを切り替えられます。</p>

<h2 id="fingerings">5. 運指図の見方と替え指</h2>
${shot("ja", "app-fingerings", "写真から読み取った楽譜。すべての音符の下に運指図と音名がある", "運指付きの楽譜。黒がふさぐ（押す）ところです。")}
<p><b>黒</b>はふさぐ穴・押すキー、<b>白</b>はあける穴・離すキーです。リコーダーの穴が半分だけ黒いときは、少しだけあけます。休符と、タイでつながった後ろの音には図を付けません。調号の ♯・♭ も反映しています。</p>
<p>運指図を押すと、大きな図と、使う指の説明が出ます。</p>
${shot("ja", "app-detail", "1 つの音の画面。ふつうの運指の大きな図と、その隣に替え指の図、使う指の説明がある", "音の詳細。替え指があるときは、ここで選べます。")}
<p><b>替え指</b>のある音では、使う運指を選べます。選んだ運指は、その楽譜の同じ高さの音すべてに使い、印刷にも反映します。全部の音の一覧は、${link("ja", "soprano-recorder-fingering-chart", "ソプラノリコーダー")}・${link("ja", "alto-recorder-fingering-chart", "アルトリコーダー")}・${link("ja", "saxophone-fingering-chart", "サックス")}の運指表をご覧ください。</p>
<p>音名の書き方は、楽譜の上の<b>音名</b>で選べます。ドレミ・C D E・Do Re Mi などのほか、移動ドのように調に合わせた書き方もあります。</p>

<h2 id="sax">6. サックス：楽譜の種類を選ぶ</h2>
${shot("ja", "app-sax", "アルトサックスを選び、「楽譜の種類」を「ピアノ・歌などの楽譜」にした画面。楽譜が別の調に書き直され、サックスの運指図が付いている", "ヘ長調の曲を、アルトサックス用にニ長調に書き直したところ。")}
<p>サックスは、楽譜に書いた音より低く鳴る楽器です。<b>楽譜の種類</b>で、開いた楽譜がどちらかを選んでください。</p>
<ul>
  <li><b>サックス用の楽譜</b>：はじめからサックスのために書かれた楽譜です。音符はそのままです。</li>
  <li><b>ピアノ・歌などの楽譜</b>：サックスで吹いたときに元と同じ高さで鳴るように書き直します。ピアノの伴奏や歌と合います。</li>
</ul>
<p>移調の情報が入った MusicXML ファイルは、自動で合わせます。くわしくは${link("ja", "transposing-for-saxophone", "ピアノ・歌の楽譜をサックス用に移調する方法")}をご覧ください。</p>
<p>ほかの高さに動かしたいときは、テンポの下の<b>移調</b>の −／+ を使います（上下 1 オクターブまで）。運指図も一緒に変わります。</p>

<h2 id="range">7. 「!」が付いた音</h2>
<p>赤い <b>!</b> と「低すぎ」「高すぎ」は、その楽器では出せない高さの音です。楽譜の上の<b>1オクターブ上げる</b>・<b>1オクターブ下げる</b>を押すと、曲全体が動きます。それでも減らないときは、ほかのパートか、ほかの楽器を選んでください。音符の読み間違いで「!」になっていることもあります。</p>

<h2 id="listen">8. 聴いて確かめる</h2>
<p>読み取りには間違いが含まれることがあり、音符を読み違えると運指も違ってしまいます。▶ を押すと、青いカーソルが五線の上を進みながら音が鳴ります。音の高さやリズムの間違いは、見るより聴くほうが見つけやすいものです。❚❚ で一時停止、■ で止めて最初に戻り、音符をクリックするとカーソルがそこに移ります。テンポは −5／+5、数字、スライダーで変えられます。<b>メトロノーム</b>や<b>カウントイン</b>を付けて、一緒に吹くこともできます。鳴るのは、その楽器で実際に出る高さです。ソプラノリコーダーは楽譜より 1 オクターブ高く、サックスは低く鳴ります。</p>

<h2 id="edit">9. 間違いを直す</h2>
${shot("ja", "app-edit", "編集画面。音符が黒い四角でピアノロールに並び、4 小節目が「!」付きで色づけされている", "編集画面。拍の合計が合わなかった小節には「!」が付きます。")}
<p><b>編集</b>に切り替えると、音符がピアノロールの上の四角で表示されます。上下が音の高さ、左右が時間です。四角をドラッグで移動、右端をドラッグで長さを変更、空いている所をクリックで追加、右クリック（または <kbd>Delete</kbd>）で削除できます。<b>!</b> の付いた小節は、読み取ったときに拍の数が合わなかった小節なので、そこから確かめてください。<b>楽譜</b>に戻ると、直した内容で五線譜と運指図を描き直します。${link("ja", "fix-errors", "読み取りミスの見つけ方と直し方")}もご覧ください。</p>

<h2 id="print">10. 印刷・画像で保存・共有</h2>
${shot("ja", "app-actions", "楽譜の下の大きな 3 つのボタン（印刷、画像を保存、共有）と、その下の「MusicXML（音名入り）で保存」と「Sheet Music Fingerings で作成」のチェック", "楽譜の下の「印刷」「画像を保存」「共有」。")}
<p>楽譜の下の 3 つのボタンで、運指付きの楽譜を A4 のページにします。</p>
<ul>
  <li><b>印刷</b>：ページだけを印刷します（ボタン類は印刷されません）。PDF にするときは、印刷画面で「PDF に保存」を選んでください。</li>
  <li><b>画像を保存</b>：ページごとに PNG 画像で保存します。</li>
  <li><b>共有</b>：スマホの共有メニュー（LINE・メッセージ・メールなど）でページの画像を送ります。もう一度押すよう案内が出たら、もう一度「共有」を押してください。画像を共有できないブラウザでは、画像を保存してからアプリのリンクを共有（またはコピー）します。</li>
</ul>
${image("page-ja.webp", 700, 990, "A4 のページ。タイトル「きらきら星」、すべての音符の下に運指図、いちばん下に小さな文字", "保存したページ。いちばん下にタイトルと「Sheet Music Fingerings で作成」が入ります。", "shot")}
<p>各ページのいちばん下には、タイトルと「Sheet Music Fingerings で作成」を小さく入れています（画像を受け取った人がアプリにたどり着けるように）。アプリ名を入れたくないときは、ボタンの下の<b>印刷・保存するページの下に「Sheet Music Fingerings で作成」と入れる</b>のチェックを外してください。その隣の <b>MusicXML（音名入り）で保存</b>は、音名を歌詞として入れた、MuseScore などの楽譜ソフト向けのファイルです。運指図は入りません。</p>

<h2 id="recent">11. 最近の楽譜</h2>
<p>楽譜の上には、タイトルを表示します。MusicXML に書かれたタイトルか、なければ読み取った日時です。クリックすると名前を変えられ、印刷するページにもこのタイトルが入ります。最近開いた 10 曲はブラウザに保存され、<b>最近の楽譜</b>から開き直せます。<b>履歴を消去</b>で一覧を消し、<b>クリア</b>で開いている楽譜を消します。</p>

<h2 id="trouble">うまくいかないとき</h2>
<div class="table-wrap">
<table class="text stack">
<thead><tr><th scope="col">メッセージ・症状</th><th scope="col">試すこと</th></tr></thead>
<tbody>
<tr><th scope="row">「このブラウザでは読み取りエンジンを動かせません」</th><td>iPhone を iOS 27.2 以降に更新して Safari で開くか、Android か PC の最新の Chrome（PC は Edge も可）で開いてください。</td></tr>
<tr><th scope="row">「五線や音符が見つかりませんでした」</th><td>ページ全体が入り、画面の大部分を楽譜が占める、はっきりした写真かスキャンでお試しください。</td></tr>
<tr><th scope="row">「ブラウザのメモリが足りなくなりました」</th><td>ほかのタブを閉じるか、一度に読むページを減らしてください。</td></tr>
<tr><th scope="row">同じ音の運指がどこも違う</th><td>調号を読み違えた可能性があります。最初の段を元の楽譜と見比べてください（${link("ja", "fix-errors", "読み取りミスの直し方")}）。</td></tr>
<tr><th scope="row">サックスで吹くとピアノと音が合わない</th><td><a href="#sax">楽譜の種類</a>を確かめてください。ピアノや歌の楽譜なら「ピアノ・歌などの楽譜」を選びます。</td></tr>
<tr><th scope="row">「共有」で画像が送れない</th><td>もう一度「共有」を押してください。リンクしか共有できないブラウザでは、画像はダウンロードフォルダに保存されます。</td></tr>
</tbody>
</table>
</div>
<p>ほかの疑問は${link("ja", "faq", "よくある質問")}にまとめています。</p>
`,
  },
};
