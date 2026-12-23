// Frequently asked questions (FAQPage structured data is made from `faq` by build-pages.mjs).
import { link, MAX_FILES } from "./parts.mjs";

const dl = (items) => `<dl class="faq">
${items.map((qa) => `<dt id="${qa.id}">${qa.q}</dt>\n<dd>${qa.a}</dd>`).join("\n")}
</dl>`;

const en = [
  { id: "phone", q: "Can I use it on a phone, an iPad, Safari, or Firefox?", a: `<p>The app is tested on Chrome and Edge 137 or later on a computer, Safari on iPhone (iOS 27.2), and Chrome on Android (137 or later). The reading engine needs a browser feature called JavaScript Promise Integration (JSPI). Browsers without it show a message instead. On an iPhone, update to iOS 27.2 or later. Firefox (153 or later) and Safari on a Mac or iPad (27 or later) have it too, but the app has not been tested on them yet, and older phones and tablets may not have enough memory for reading (about 2 GB). If it does not work, take the photo with your phone and open it on a computer.</p>` },
  { id: "free", q: "Is it free? Do I need an account?", a: `<p>It is free, with no account and no sign-up. The app shows ads (Google AdSense).</p>` },
  { id: "upload", q: "Is my sheet music uploaded anywhere?", a: `<p>No. The photo, image, or PDF is read inside your browser and is never sent to a server. Photos taken with the camera are not saved. Only the notes of the last 10 scores you opened (as MusicXML), with their titles, tempo, and transposition, are kept in the browser so you can open them again. See the <a href="/notenamer/privacy/">privacy policy</a>.</p>` },
  { id: "time", q: "How long does reading take?", a: `<p>Roughly 10 to 60 seconds per page, depending on the device and the number of staves. The first time, the app also downloads its reading engine (about 130 MB) once; after that it starts right away.</p>` },
  { id: "what", q: "What kind of sheet music can it read?", a: `<p>Printed music in standard notation: a single melody or a piano score on two staves (grand staff) works best. Images (JPEG, PNG, WebP, …) and PDFs can be read, up to ${MAX_FILES} files at a time as one score. Handwritten music, tablature, and chord charts without notes cannot be read. Scores with many staves take longer and contain more mistakes.</p>` },
  { id: "pages", q: "How do I read a piece with several pages?", a: `<p>Add the photos (or PDFs) to the list one after another, up to ${MAX_FILES} files, check the order (drag the handle to change it), and press “Read the score”: the pages are read in order and joined into one score. The pages of a PDF are read in order, and a photo of two facing pages is split and read left page first. Reading takes about a minute per page; with many pages the browser may run out of memory, especially on a phone. Then read fewer pages at a time.</p>` },
  { id: "wrong", q: "Some notes are wrong. How do I fix them?", a: `<p>Switch to Edit and drag the notes to the right pitch and length, add missing ones, or delete extra ones. Measures marked “!” did not add up when they were read, so check those first. Many mistakes go away with a sharper, straighter photo. See ${link("en", "fix-errors", "how to fix reading mistakes")} and ${link("en", "photo-tips", "photo tips")}.</p>` },
  { id: "keysig", q: "Are the sharps and flats of the key signature included?", a: `<p>Yes. Each name includes the key signature, the accidentals earlier in the measure, and ties over the bar line: in G major every F is named F♯. When you transpose, the names follow the new key. If the key signature itself was read wrong, every name changes with it, so compare the first line with the paper. See ${link("en", "sharps-and-flats", "sharps, flats, and key signatures")}.</p>` },
  { id: "systems", q: "Which note names can it write?", a: `<p>Fixed names, where C is always Do: ドレミ (Japanese katakana), C D E (letters), Do Re Mi, 도레미 (Korean), German (C D E … H, with Fis and B), and Cyrillic До Ре Ми. And names in the key: ドレミ or Do Re Mi with movable Do, Chinese numbered notation (1 2 3), and Indian sargam (Sa Re Ga), where the first note of the key is Do, 1, or Sa. Choose one above the score; the first choice follows your browser\'s language. Japanese ハニホ and octave numbers (C4) are not offered. See the ${link("en", "note-name-chart", "note name chart")}.</p>` },
  { id: "noteheads", q: "Can it write the names inside the note heads, or color the notes?", a: `<p>Not yet. The names are written under the notes, like lyrics.</p>` },
  { id: "print", q: "Can I print it or send it to someone?", a: `<p>Yes. Under the score, <b>Print</b> prints A4 pages (choose “Save as PDF” in the print dialog for a PDF), <b>Save image</b> saves each page as a PNG, and <b>Share</b> sends the images through your phone's share menu. Each page has the title and a small “Made with Note Namer” line at the bottom; untick the box under the buttons to leave it out.</p>` },
  { id: "lyrics", q: "My score has lyrics. Are they kept?", a: `<p>The reading does not pick up lyrics or chord symbols. When you open a MusicXML file with lyrics, the screen shows only the note names in their place.</p>` },
  { id: "open-xml", q: "Can I open a MusicXML file I already have?", a: `<p>Yes. Choose or drop a <code>.musicxml</code>, <code>.mxl</code>, or <code>.xml</code> file and it opens right away with its tempo, without reading. Partwise MusicXML, which is what notation programs export, is supported.</p>` },
  { id: "kept", q: "Where did my last score go? How do I delete it?", a: `<p>The score you had open appears again when you open the app, and the last 10 scores are listed under <b>Recent scores</b> in the left panel. <b>Clear history</b> removes that list (the open score stays), and <b>Clear</b> removes the open score. They are also removed when you clear this site's data in the browser settings, and they are not kept in private browsing.</p>` },
];

const ja = [
  { id: "phone", q: "スマホや iPad、Safari、Firefox で使えますか？", a: `<p>動作を確認しているのは、PC の Chrome・Edge（137 以降）、iPhone の Safari（iOS 27.2）、Android の Chrome（137 以降）です。読み取りエンジンには JavaScript Promise Integration（JSPI）というブラウザの機能が必要で、この機能がないブラウザでは案内を表示します。iPhone は iOS 27.2 以降に更新してください。Firefox（153 以降）、Mac や iPad の Safari（27 以降）にもこの機能はありますが、これらでの動作はまだ確かめていません。また、古いスマホやタブレットは読み取りに必要なメモリ（約 2GB）が足りないことがあります。うまくいかないときは、写真をスマホで撮って PC で開いてください。</p>` },
  { id: "free", q: "無料ですか？ 登録は必要ですか？", a: `<p>無料です。アカウント登録は要りません。アプリの画面に広告（Google AdSense）を表示します。</p>` },
  { id: "upload", q: "楽譜はどこかにアップロードされますか？", a: `<p>されません。写真・画像・PDF はブラウザの中で読み取り、サーバーには送りません。カメラで撮った写真も保存しません。もう一度開けるよう、最近開いた 10 曲の音符（MusicXML）とタイトル・テンポ・移調の設定だけをブラウザに保存します。<a href="/notenamer/ja/privacy/">プライバシーポリシー</a>もご覧ください。</p>` },
  { id: "time", q: "読み取りにはどのくらい時間がかかりますか？", a: `<p>端末の性能と段の数によって、1 ページ 10〜60 秒ほどです。初回だけ、読み取りエンジン（約 130MB）のダウンロードが入ります。2 回目からはすぐに始まります。</p>` },
  { id: "what", q: "どんな楽譜を読み取れますか？", a: `<p>印刷された五線譜です。単旋律の楽譜や、ピアノの大譜表（2 段）がいちばん向いています。画像（JPEG・PNG・WebP など）と PDF を読み取れます。一度に ${MAX_FILES} 個までのファイルを 1 つの楽譜として読み取れます。手書きの楽譜、タブ譜、音符のないコード譜は読み取れません。段の多い楽譜は時間がかかり、間違いも増えます。</p>` },
  { id: "pages", q: "何ページもある曲はどうすればいいですか？", a: `<p>写真（または PDF）を続けて選んで一覧に ${MAX_FILES} 個まで追加し、順番を確かめて（ハンドルをドラッグすると変えられます）「楽譜を読み取る」を押してください。並んだ順に読み取って 1 つの楽譜につなげます。PDF はページ順に読み取り、見開き 2 ページを 1 枚に撮った写真は左右に分けて左のページから読み取ります。1 ページに 1 分ほどかかり、ページが多いと（特にスマートフォンでは）メモリが足りなくなることがあります。そのときはページを減らして読み取ってください。</p>` },
  { id: "wrong", q: "音符が間違っています。どう直せばいいですか？", a: `<p>「編集」に切り替えて、音符をドラッグして正しい高さ・長さにしたり、足りない音符を追加したり、余分な音符を削除したりします。「!」の付いた小節は拍の合計が合わなかった小節なので、先に確かめてください。はっきりした、まっすぐな写真で撮り直すと減る間違いも多くあります。${link("ja", "fix-errors", "読み取りミスの直し方")}と${link("ja", "photo-tips", "撮り方のコツ")}をご覧ください。</p>` },
  { id: "keysig", q: "調号の ♯・♭ も反映されますか？", a: `<p>されます。調号、その小節の前の臨時記号、小節線をまたぐタイを反映した高さで音名を書きます。ト長調ならファはすべて「ファ♯」です。移調すると、音名も新しい調に合わせて変わります。調号そのものを読み違えると曲全体の音名が変わるので、最初の段は元の楽譜と見比べてください。${link("ja", "sharps-and-flats", "♯・♭と調号の読み方")}もご覧ください。</p>` },
  { id: "systems", q: "どんな書き方の音名にできますか？", a: `<p>C がいつもドの音名として、ドレミ（カタカナ）・C D E・Do Re Mi・도레미（韓国語）・ドイツ式（C D E … H。Fis、B など）・До Ре Ми（ロシア語など）。調に合わせた書き方として、ドレミの移動ド・Do Re Mi の移動ド・中国の数字譜（1 2 3）・インドの Sa Re Ga（調の主音がド・1・Sa）。楽譜の上で選べ、最初は日本語のページではドレミ（カタカナ）、ほかは C D E です。ハニホとオクターブ付きの表記（C4）にはまだ対応していません。${link("ja", "note-name-chart", "音名の対応表")}もご覧ください。</p>` },
  { id: "noteheads", q: "音符の玉の中に音名を書いたり、色分けしたりできますか？", a: `<p>今はできません。音名は歌詞のように音符の下に書きます。</p>` },
  { id: "print", q: "印刷したり、人に送ったりできますか？", a: `<p>できます。楽譜の下の<b>印刷</b>で A4 のページを印刷でき（印刷画面で「PDF に保存」を選ぶと PDF になります）、<b>画像を保存</b>でページごとの PNG 画像を保存、<b>共有</b>でスマホの共有メニュー（LINE など）から画像を送れます。各ページのいちばん下にはタイトルと小さな「Note Namer で作成」が入ります。ボタンの下のチェックを外すと消せます。</p>` },
  { id: "lyrics", q: "歌詞のある楽譜は、歌詞も残りますか？", a: `<p>読み取りでは歌詞とコードネームは読み取りません。歌詞の入った MusicXML を開いたときは、画面では歌詞の代わりに音名だけを表示します。</p>` },
  { id: "open-xml", q: "手元の MusicXML ファイルを開けますか？", a: `<p>開けます。<code>.musicxml</code>・<code>.mxl</code>・<code>.xml</code> のファイルを選ぶかドロップすると、読み取りなしで、ファイルに書かれたテンポですぐに開きます。楽譜ソフトが書き出す partwise 形式の MusicXML に対応しています。</p>` },
  { id: "kept", q: "前回の楽譜はどこにありますか？ 消すには？", a: `<p>開いていた楽譜は、次にアプリを開くとそのまま表示されます。最近開いた 10 曲は、左のパネルの<b>最近の楽譜</b>に並びます。<b>履歴を消去</b>で一覧を消し（開いている楽譜は残ります）、<b>クリア</b>で開いている楽譜を消せます。ブラウザの設定でこのサイトのデータを削除しても消えます。プライベートブラウズでは保存されません。</p>` },
];

const ko = [
  { id: "phone", q: "휴대폰이나 iPad, Safari, Firefox에서 쓸 수 있나요?", a: `<p>동작을 확인한 것은 컴퓨터의 Chrome·Edge(137 이상), iPhone의 Safari(iOS 27.2), Android의 Chrome(137 이상)입니다. 인식 엔진에는 JavaScript Promise Integration(JSPI)이라는 브라우저 기능이 필요하며, 이 기능이 없는 브라우저에서는 안내가 나옵니다. iPhone은 iOS 27.2 이상으로 업데이트해 주세요. Firefox(153 이상)와 Mac·iPad의 Safari(27 이상)에도 이 기능이 있지만, 아직 동작을 확인하지 않았습니다. 또 오래된 휴대폰이나 태블릿은 읽기에 필요한 메모리(약 2GB)가 모자랄 수 있습니다. 잘 안 되면 휴대폰으로 사진을 찍어 컴퓨터에서 열어 보세요.</p>` },
  { id: "free", q: "무료인가요? 회원 가입이 필요한가요?", a: `<p>무료입니다. 회원 가입은 필요 없습니다. 앱 화면에 광고(Google AdSense)가 표시됩니다.</p>` },
  { id: "upload", q: "악보가 어딘가에 업로드되나요?", a: `<p>아니요. 사진·이미지·PDF는 브라우저 안에서 읽으며 서버로 보내지 않습니다. 카메라로 찍은 사진도 저장하지 않습니다. 다시 열 수 있도록 최근에 연 10곡의 음표(MusicXML)와 제목·템포·조옮김 설정만 브라우저에 저장합니다. <a href="/notenamer/ko/privacy/">개인정보 처리방침</a>도 참고하세요.</p>` },
  { id: "time", q: "읽는 데 시간이 얼마나 걸리나요?", a: `<p>기기 성능과 보표 수에 따라 한 페이지에 10~60초쯤 걸립니다. 처음 한 번만 인식 엔진(약 130MB)을 내려받습니다. 두 번째부터는 바로 시작됩니다.</p>` },
  { id: "what", q: "어떤 악보를 읽을 수 있나요?", a: `<p>인쇄된 오선 악보입니다. 한 줄 선율 악보나 피아노의 큰보표(두 단)가 가장 잘 맞습니다. 이미지(JPEG·PNG·WebP 등)와 PDF를 읽을 수 있고, 한 번에 ${MAX_FILES}개까지의 파일을 하나의 악보로 읽을 수 있습니다. 손으로 쓴 악보, 타브 악보, 음표가 없는 코드 악보는 읽을 수 없습니다. 보표가 많은 악보는 시간이 오래 걸리고 틀리는 곳도 늘어납니다.</p>` },
  { id: "pages", q: "여러 페이지인 곡은 어떻게 하나요?", a: `<p>사진(또는 PDF)을 이어서 골라 목록에 ${MAX_FILES}개까지 추가하고, 순서를 확인한 뒤(손잡이를 끌면 바꿀 수 있습니다) “악보 읽기”를 누르세요. 목록 순서대로 읽어 하나의 악보로 이어 붙입니다. PDF는 페이지 순서대로 읽고, 펼친 두 페이지를 한 장에 찍은 사진은 좌우로 나누어 왼쪽 페이지부터 읽습니다. 한 페이지에 1분쯤 걸리며, 페이지가 많으면 (특히 휴대폰에서) 메모리가 부족해질 수 있습니다. 그럴 때는 페이지를 줄여서 읽어 주세요.</p>` },
  { id: "wrong", q: "음표가 틀렸어요. 어떻게 고치나요?", a: `<p>“편집”으로 바꾸어 음표를 끌어서 올바른 높이·길이로 바꾸거나, 빠진 음표를 추가하거나, 남는 음표를 삭제합니다. “!”가 붙은 마디는 박의 합이 맞지 않은 마디이니 먼저 확인하세요. 선명하고 똑바른 사진으로 다시 찍으면 줄어드는 실수도 많습니다. ${link("ko", "fix-errors", "인식 실수 고치는 법")}과 ${link("ko", "photo-tips", "촬영 요령")}을 보세요.</p>` },
  { id: "keysig", q: "조표의 ♯·♭도 반영되나요?", a: `<p>반영됩니다. 조표, 그 마디 앞쪽의 임시표, 세로줄을 넘는 붙임줄을 반영한 높이로 계이름을 적습니다. 사장조라면 파는 모두 “파♯”입니다. 조옮김하면 계이름도 새 조에 맞춰 바뀝니다. 조표 자체를 잘못 읽으면 곡 전체의 계이름이 바뀌므로, 첫 줄은 원래 악보와 비교해 보세요. ${link("ko", "sharps-and-flats", "♯·♭과 조표 읽는 법")}도 참고하세요.</p>` },
  { id: "systems", q: "어떤 표기로 계이름을 적을 수 있나요?", a: `<p>C가 항상 도인 표기로 도레미(한국어)·C D E·Do Re Mi·ドレミ(일본어)·독일식(C D E … H, Fis·B 등)·До Ре Ми(러시아어 등). 조에 맞춘 표기로 Do Re Mi의 이동도·ドレミ의 이동도·중국 숫자보(1 2 3)·인도의 Sa Re Ga(조의 으뜸음이 도·1·Sa). 악보 위에서 고를 수 있으며, 처음에는 한국어 페이지에서는 도레미(고정도), 일본어 페이지에서는 ドレミ, 그 밖에는 C D E입니다. 한글 이동도 표기, 다라마, 옥타브 번호가 붙은 표기(C4)는 아직 지원하지 않습니다. ${link("ko", "note-name-chart", "계이름 대조표")}도 참고하세요.</p>` },
  { id: "noteheads", q: "음표 머리 안에 계이름을 넣거나 색으로 구분할 수 있나요?", a: `<p>지금은 할 수 없습니다. 계이름은 가사처럼 음표 아래에 적습니다.</p>` },
  { id: "print", q: "인쇄하거나 다른 사람에게 보낼 수 있나요?", a: `<p>할 수 있습니다. 악보 아래의 <b>인쇄</b>로 A4 페이지를 인쇄할 수 있고(인쇄 화면에서 “PDF로 저장”을 고르면 PDF가 됩니다), <b>이미지 저장</b>으로 페이지마다 PNG 이미지를 저장, <b>공유</b>로 휴대폰의 공유 메뉴(카카오톡 등)에서 이미지를 보낼 수 있습니다. 각 페이지 맨 아래에는 제목과 작은 “Note Namer로 만듦”이 들어갑니다. 버튼 아래의 체크를 해제하면 뺄 수 있습니다.</p>` },
  { id: "lyrics", q: "가사가 있는 악보는 가사도 남나요?", a: `<p>읽기에서는 가사와 코드 이름을 읽지 않습니다. 가사가 들어 있는 MusicXML을 열었을 때는 화면에 가사 대신 계이름만 보여 줍니다.</p>` },
  { id: "open-xml", q: "가지고 있는 MusicXML 파일을 열 수 있나요?", a: `<p>열 수 있습니다. <code>.musicxml</code>·<code>.mxl</code>·<code>.xml</code> 파일을 고르거나 끌어다 놓으면, 읽기 없이 파일에 적힌 템포로 바로 열립니다. 악보 프로그램이 내보내는 partwise 형식의 MusicXML을 지원합니다.</p>` },
  { id: "kept", q: "지난번 악보는 어디 있나요? 지우려면요?", a: `<p>열려 있던 악보는 다음에 앱을 열면 그대로 나옵니다. 최근에 연 10곡은 왼쪽 패널의 <b>최근 악보</b>에 있습니다. <b>기록 지우기</b>로 목록을 지우고(열려 있는 악보는 남습니다), <b>지우기</b>로 열려 있는 악보를 지울 수 있습니다. 브라우저 설정에서 이 사이트의 데이터를 삭제해도 지워집니다. 시크릿 모드에서는 저장되지 않습니다.</p>` },
];

export default {
  slug: "faq",
  faq: true,
  published: "2026-10-24",
  en: {
    title: "Note Namer FAQ: Browsers, Sharps and Flats, Name Systems, Printing",
    heading: "Frequently asked questions",
    nav: "FAQ",
    description: "Answers about Note Namer: which browsers work, whether your music is uploaded, how long reading takes, what it can read, sharps and flats from the key signature, which note names it writes, fixing wrong notes, and printing or sharing the result.",
    faq: en,
    body: () => `
<p class="lead">Common questions about adding note names to sheet music with this app. For the steps, see the ${link("en", "guide", "guide")}.</p>
${dl(en)}
`,
  },
  ja: {
    title: "よくある質問（対応ブラウザ・♯♭の反映・音名の書き方・印刷）",
    heading: "よくある質問",
    nav: "よくある質問",
    description: "Note Namer のよくある質問。対応ブラウザ（スマホ・Safari）、楽譜がアップロードされないか、読み取り時間、読める楽譜、調号の ♯・♭ の反映、音名の書き方、間違いの直し方、印刷・共有について。",
    faq: ja,
    body: () => `
<p class="lead">このアプリで楽譜にドレミを振るときの、よくある質問をまとめました。手順は${link("ja", "guide", "使い方ガイド")}をご覧ください。</p>
${dl(ja)}
`,
  },
  ko: {
    title: "자주 묻는 질문 (지원 브라우저·♯♭ 반영·계이름 표기·인쇄)",
    heading: "자주 묻는 질문",
    nav: "자주 묻는 질문",
    description: "Note Namer 자주 묻는 질문. 지원 브라우저(휴대폰·Safari), 악보가 업로드되지 않는지, 읽는 시간, 읽을 수 있는 악보, 조표 ♯·♭ 반영, 계이름 표기, 틀린 곳 고치는 법, 인쇄·공유에 대해.",
    faq: ko,
    body: () => `
<p class="lead">이 앱으로 악보에 계이름을 달 때 자주 묻는 질문을 모았습니다. 사용법은 ${link("ko", "guide", "사용 가이드")}를 보세요.</p>
${dl(ko)}
`,
  },
};
