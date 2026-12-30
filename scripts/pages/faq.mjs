// Frequently asked questions (FAQPage structured data is made from `faq` by build-pages.mjs).
import { link, MAX_FILES } from "./parts.mjs";

const dl = (items) => `<dl class="faq">
${items.map((qa) => `<dt id="${qa.id}">${qa.q}</dt>\n<dd>${qa.a}</dd>`).join("\n")}
</dl>`;

const en = [
  { id: "phone", q: "Can I use it on a phone, an iPad, Safari, or Firefox?", a: `<p>The app is tested on Chrome and Edge 137 or later on a computer, Safari on iPhone (iOS 27.2), and Chrome on Android (137 or later). The reading engine needs a browser feature called JavaScript Promise Integration (JSPI). Browsers without it show a message instead. On an iPhone, update to iOS 27.2 or later. Firefox (153 or later) and Safari on a Mac or iPad (27 or later) have it too, but the app has not been tested on them yet, and older phones and tablets may not have enough memory for reading (about 2 GB). If it does not work, take the photo with your phone and open it on a computer.</p>` },
  { id: "free", q: "Is it free? Do I need an account?", a: `<p>It is free, with no account and no sign-up. The app may show ads (Google AdSense).</p>` },
  { id: "instruments", q: "Which instruments are supported?", a: `<p>Soprano (descant) recorder with Baroque or German fingering, alto (treble) recorder with Baroque fingering, alto saxophone, and tenor saxophone.</p>` },
  { id: "others", q: "Can I use it for a tenor recorder or a baritone saxophone?", a: `<p>For the fingerings, yes. A tenor recorder is fingered like a soprano, so choose Soprano recorder. A bass recorder is fingered like an alto. For music written for soprano or baritone sax, choose Alto sax or Tenor sax and leave “This score is written for” at Saxophone. Only the pitch you hear with ▶ will not be that of your instrument, and a few of the lowest or highest notes may differ.</p>` },
  { id: "german", q: "Is my recorder Baroque or German?", a: `<p>Play F with the thumb and 1, 2, 3, 4. If that is in tune, it is German. If it is too high, it is Baroque. See ${link("en", "soprano-recorder-fingering-chart", "the soprano recorder fingering chart")}.</p>` },
  { id: "upload", q: "Is my sheet music uploaded anywhere?", a: `<p>No. The photo, image, or PDF is read inside your browser and is never sent to a server. Photos taken with the camera are not saved. Only the notes of the last 10 scores you opened (as MusicXML), with their titles and settings such as the tempo and the instrument, are kept in the browser so you can open them again. See the <a href="/privacy/#sheetmusicfingerings">privacy policy</a>.</p>` },
  { id: "time", q: "How long does reading take?", a: `<p>Roughly 10 to 60 seconds per page, depending on the device and the number of staves. The first time, the app also downloads its reading engine (about 130 MB) once; after that it starts right away.</p>` },
  { id: "what", q: "What kind of sheet music can it read?", a: `<p>Printed music in standard notation: a single melody works best, and piano scores can be read too. Images (JPEG, PNG, WebP, …) and PDFs can be read, up to ${MAX_FILES} files at a time as one score. Handwritten music, tablature, and chord charts without notes cannot be read. Scores with many staves take longer and contain more mistakes.</p>` },
  { id: "pages", q: "How do I read a piece with several pages?", a: `<p>Add the photos (or PDFs) to the list one after another, up to ${MAX_FILES} files, check the order (drag the handle to change it), and press “Read the score”: the pages are read in order and joined into one score. The pages of a PDF are read in order, and a photo of two facing pages is split and read left page first. Reading takes about a minute per page; with many pages the browser may run out of memory, especially on a phone. Then read fewer pages at a time.</p>` },
  { id: "wrong", q: "Some notes are wrong. How do I fix them?", a: `<p>Switch to Edit and drag the notes to the right pitch and length, add missing ones, or delete extra ones. Measures marked “!” did not add up when they were read, so check those first. Many mistakes go away with a sharper, straighter photo. See ${link("en", "fix-errors", "how to fix reading mistakes")} and ${link("en", "photo-tips", "photo tips")}.</p>` },
  { id: "alternates", q: "Can I use a different fingering for a note?", a: `<p>Yes. Tap the chart under the note. If the app knows alternates, choose one there. It is used for every note of that height in the score, also in print. Only some notes have alternates, and you cannot add your own.</p>` },
  { id: "range", q: "What does the red “!” mean?", a: `<p>The note is too high or too low for your instrument. Press “Up an octave” or “Down an octave” above the score to move the whole piece, or choose another part or instrument.</p>` },
  { id: "sax", q: "Can I play a piano or vocal score on the saxophone?", a: `<p>Yes. Choose your saxophone, and at “This score is written for” choose “Piano, voice, etc.” The score is rewritten so that it sounds at the original pitch. See ${link("en", "transposing-for-saxophone", "how to transpose music for saxophone")}.</p>` },
  { id: "chords", q: "My score has chords or several parts. What happens?", a: `<p>Choose the part you play. Of a chord only one note is shown, the top one or, if you switch above the score, the bottom one. The app tells you how many chords there are.</p>` },
  { id: "systems", q: "Can I change how the note names are written?", a: `<p>Yes, above the score: C D E, Do Re Mi, ドレミ, 도레미, German, До Ре Ми, or names in the key (movable Do, 1 2 3, Sa Re Ga). What each one means is explained in the ${link("en", "note-name-chart", "note name chart")} of Note Namer.</p>` },
  { id: "print", q: "Can I print it or send it to someone?", a: `<p>Yes. Under the score, <b>Print</b> prints A4 pages (choose “Save as PDF” in the print dialog for a PDF), <b>Save image</b> saves each page as a PNG, and <b>Share</b> sends the images through your phone's share menu. Each page has the title and a small “Made with Sheet Music Fingerings” line at the bottom; untick the box under the buttons to leave it out.</p>` },
  { id: "lyrics", q: "My score has lyrics. Are they kept?", a: `<p>The reading does not pick up lyrics or chord symbols. When you open a MusicXML file with lyrics, the screen shows the note names and fingerings in their place.</p>` },
  { id: "open-xml", q: "Can I open a MusicXML file I already have?", a: `<p>Yes. Choose or drop a <code>.musicxml</code>, <code>.mxl</code>, or <code>.xml</code> file and it opens right away with its tempo, without reading. Partwise MusicXML, which is what notation programs export, is supported.</p>` },
  { id: "kept", q: "Where did my last score go? How do I delete it?", a: `<p>The score you had open appears again when you open the app, and the last 10 scores are listed under <b>Recent scores</b> in the left panel. <b>Clear history</b> removes that list (the open score stays), and <b>Clear</b> removes the open score. They are also removed when you clear this site's data in the browser settings, and they are not kept in private browsing.</p>` },
];

const ja = [
  { id: "phone", q: "スマホや iPad、Safari、Firefox で使えますか？", a: `<p>動作を確認しているのは、PC の Chrome・Edge（137 以降）、iPhone の Safari（iOS 27.2）、Android の Chrome（137 以降）です。読み取りエンジンには JavaScript Promise Integration（JSPI）というブラウザの機能が必要で、この機能がないブラウザでは案内を表示します。iPhone は iOS 27.2 以降に更新してください。Firefox（153 以降）、Mac や iPad の Safari（27 以降）にもこの機能はありますが、これらでの動作はまだ確かめていません。また、古いスマホやタブレットは読み取りに必要なメモリ（約 2GB）が足りないことがあります。うまくいかないときは、写真をスマホで撮って PC で開いてください。</p>` },
  { id: "free", q: "無料ですか？ 登録は必要ですか？", a: `<p>無料です。アカウント登録は要りません。アプリの画面に広告（Google AdSense）を表示することがあります。</p>` },
  { id: "instruments", q: "どの楽器に対応していますか？", a: `<p>ソプラノリコーダー（バロック式・ジャーマン式）、アルトリコーダー（バロック式）、アルトサックス、テナーサックスです。</p>` },
  { id: "others", q: "テナーリコーダーやバリトンサックスでも使えますか？", a: `<p>運指を見るだけなら使えます。テナーリコーダーはソプラノと同じ指なので「ソプラノリコーダー」、バスリコーダーは「アルトリコーダー」を選んでください。ソプラノサックス・バリトンサックス用に書かれた楽譜は、「アルトサックス」か「テナーサックス」を選び、「楽譜の種類」を「サックス用の楽譜」のままにします。ただし、▶ で鳴る高さは実際の楽器と合いません。いちばん低い音や高い音では、指がちがうこともあります。</p>` },
  { id: "german", q: "自分のリコーダーがバロック式かジャーマン式か分かりません。", a: `<p>親指と 1・2・3・4 をふさいで吹き、ファの高さに合えばジャーマン式、それより高ければバロック式です。くわしくは${link("ja", "soprano-recorder-fingering-chart", "ソプラノリコーダーの運指表")}をご覧ください。</p>` },
  { id: "upload", q: "楽譜はどこかにアップロードされますか？", a: `<p>されません。写真・画像・PDF はブラウザの中で読み取り、サーバーには送りません。カメラで撮った写真も保存しません。もう一度開けるよう、最近開いた 10 曲の音符（MusicXML）とタイトル、テンポや楽器などの設定だけをブラウザに保存します。<a href="/ja/privacy/#sheetmusicfingerings">プライバシーポリシー</a>もご覧ください。</p>` },
  { id: "time", q: "読み取りにはどのくらい時間がかかりますか？", a: `<p>端末の性能と段の数によって、1 ページ 10〜60 秒ほどです。初回だけ、読み取りエンジン（約 130MB）のダウンロードが入ります。2 回目からはすぐに始まります。</p>` },
  { id: "what", q: "どんな楽譜を読み取れますか？", a: `<p>印刷された五線譜です。単旋律の楽譜がいちばん向いています。ピアノの大譜表（2 段）も読み取れます。画像（JPEG・PNG・WebP など）と PDF を読み取れます。一度に ${MAX_FILES} 個までのファイルを 1 つの楽譜として読み取れます。手書きの楽譜、タブ譜、音符のないコード譜は読み取れません。段の多い楽譜は時間がかかり、間違いも増えます。</p>` },
  { id: "pages", q: "何ページもある曲はどうすればいいですか？", a: `<p>写真（または PDF）を続けて選んで一覧に ${MAX_FILES} 個まで追加し、順番を確かめて（ハンドルをドラッグすると変えられます）「楽譜を読み取る」を押してください。並んだ順に読み取って 1 つの楽譜につなげます。PDF はページ順に読み取り、見開き 2 ページを 1 枚に撮った写真は左右に分けて左のページから読み取ります。1 ページに 1 分ほどかかり、ページが多いと（特にスマートフォンでは）メモリが足りなくなることがあります。そのときはページを減らして読み取ってください。</p>` },
  { id: "wrong", q: "音符が間違っています。どう直せばいいですか？", a: `<p>「編集」に切り替えて、音符をドラッグして正しい高さ・長さにしたり、足りない音符を追加したり、余分な音符を削除したりします。「!」の付いた小節は拍の合計が合わなかった小節なので、先に確かめてください。はっきりした、まっすぐな写真で撮り直すと減る間違いも多くあります。${link("ja", "fix-errors", "読み取りミスの直し方")}と${link("ja", "photo-tips", "撮り方のコツ")}をご覧ください。</p>` },
  { id: "alternates", q: "ほかの指（替え指）に変えられますか？", a: `<p>変えられます。音符の下の運指図を押すと、替え指のある音ではそこで選べます。選んだ指は、その楽譜の同じ高さの音すべてに使い、印刷にも反映します。替え指があるのは一部の音だけで、自分で運指を追加することはできません。</p>` },
  { id: "range", q: "赤い「!」は何ですか？", a: `<p>その楽器では高すぎるか低すぎて出せない音です。楽譜の上の「1オクターブ上げる」「1オクターブ下げる」で曲全体を動かすか、ほかのパートや楽器を選んでください。</p>` },
  { id: "sax", q: "ピアノや歌の楽譜をサックスで吹けますか？", a: `<p>吹けます。サックスを選び、「楽譜の種類」で「ピアノ・歌などの楽譜」を選ぶと、元と同じ高さで鳴るように書き直します。${link("ja", "transposing-for-saxophone", "サックス用に移調する方法")}もご覧ください。</p>` },
  { id: "chords", q: "和音やパートがいくつもある楽譜はどうなりますか？", a: `<p>吹くパートを選びます。和音は 1 音だけを表示します。一番上の音か、一番下の音かを楽譜の上で切り替えられます。和音が何か所あるかも表示します。</p>` },
  { id: "systems", q: "音名の書き方は変えられますか？", a: `<p>楽譜の上で選べます。ドレミ・C D E・Do Re Mi・도레미・ドイツ式・До Ре Ми と、調に合わせた書き方（移動ド・数字譜・Sa Re Ga）があります。それぞれの意味は、Note Namer の${link("ja", "note-name-chart", "音名の対応表")}をご覧ください。</p>` },
  { id: "print", q: "印刷したり、人に送ったりできますか？", a: `<p>できます。楽譜の下の<b>印刷</b>で A4 のページを印刷でき（印刷画面で「PDF に保存」を選ぶと PDF になります）、<b>画像を保存</b>でページごとの PNG 画像を保存、<b>共有</b>でスマホの共有メニュー（LINE など）から画像を送れます。各ページのいちばん下にはタイトルと小さな「Sheet Music Fingerings で作成」が入ります。ボタンの下のチェックを外すと消せます。</p>` },
  { id: "lyrics", q: "歌詞のある楽譜は、歌詞も残りますか？", a: `<p>読み取りでは歌詞とコードネームは読み取りません。歌詞の入った MusicXML を開いたときは、画面では歌詞の代わりに音名と運指図を表示します。</p>` },
  { id: "open-xml", q: "手元の MusicXML ファイルを開けますか？", a: `<p>開けます。<code>.musicxml</code>・<code>.mxl</code>・<code>.xml</code> のファイルを選ぶかドロップすると、読み取りなしで、ファイルに書かれたテンポですぐに開きます。楽譜ソフトが書き出す partwise 形式の MusicXML に対応しています。</p>` },
  { id: "kept", q: "前回の楽譜はどこにありますか？ 消すには？", a: `<p>開いていた楽譜は、次にアプリを開くとそのまま表示されます。最近開いた 10 曲は、左のパネルの<b>最近の楽譜</b>に並びます。<b>履歴を消去</b>で一覧を消し（開いている楽譜は残ります）、<b>クリア</b>で開いている楽譜を消せます。ブラウザの設定でこのサイトのデータを削除しても消えます。プライベートブラウズでは保存されません。</p>` },
];

export default {
  slug: "faq",
  faq: true,
  published: "2026-12-30",
  modified: "2026-12-30",
  en: {
    title: "Sheet Music Fingerings FAQ: Instruments, Alternate Fingerings, Printing",
    heading: "Frequently asked questions",
    nav: "FAQ",
    description: "Answers about Sheet Music Fingerings: supported instruments and browsers, Baroque or German recorder, alternate fingerings, the red “!”, piano scores on the saxophone, whether your music is uploaded, fixing wrong notes, and printing.",
    faq: en,
    body: () => `
<p class="lead">Common questions about adding fingerings to sheet music with this app. For the steps, see the ${link("en", "guide", "guide")}.</p>
${dl(en)}
`,
  },
  ja: {
    title: "よくある質問（対応楽器・替え指・「!」の意味・印刷）",
    heading: "よくある質問",
    nav: "よくある質問",
    description: "Sheet Music Fingerings のよくある質問。対応する楽器とブラウザ、バロック式とジャーマン式、替え指、赤い「!」の意味、ピアノの楽譜をサックスで吹く方法、楽譜がアップロードされないか、間違いの直し方、印刷について。",
    faq: ja,
    body: () => `
<p class="lead">このアプリで楽譜に運指を付けるときの、よくある質問をまとめました。手順は${link("ja", "guide", "使い方ガイド")}をご覧ください。</p>
${dl(ja)}
`,
  },
};
