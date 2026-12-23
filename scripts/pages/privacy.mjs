// Privacy policy (site information page, linked from the footer and from the app's Privacy dialog).
// Includes the external-transmission notice required in Japan (電気通信事業法の外部送信規律).
// Update `modified` and the dates at the end when the content changes (for example when a service is added).
const ISSUES = "https://github.com/ktkwmr/NoteNamer/issues";
const CLOUDFLARE = "https://www.cloudflare.com/privacypolicy/";
const GOOGLE = "https://policies.google.com/privacy";
const GOOGLE_PARTNERS = "https://policies.google.com/technologies/partner-sites";
const GOOGLE_ADS = "https://policies.google.com/technologies/ads";
const ADS_SETTINGS = "https://adssettings.google.com/";
const ABOUTADS = "https://www.aboutads.info/";

export default {
  slug: "privacy",
  schemaType: "WebPage",
  modified: "2026-11-28",
  en: {
    title: "Privacy Policy",
    heading: "Privacy policy",
    nav: "Privacy policy",
    description:
      "How Note Namer handles information: your sheet music is read on your device and never uploaded, data saved in your browser, external services (Cloudflare), analytics (Google Analytics only with your consent), cookies, and Google AdSense ads in the app.",
    body: () => `
<p class="lead">This policy explains how Note Namer (https://ktkwmr.com/notenamer/, "this site") handles information. In short: the photos, images, and PDFs you open are read entirely on your device, and they are never sent anywhere.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol>
  <li><a href="#app">What you do in the app</a></li>
  <li><a href="#camera">The camera</a></li>
  <li><a href="#storage">Data saved in your browser</a></li>
  <li><a href="#external">Information sent to external services</a></li>
  <li><a href="#cookies">Cookies and advertising</a></li>
  <li><a href="#analytics">Analytics</a></li>
  <li><a href="#third-party">Sharing with third parties</a></li>
  <li><a href="#contact">Contact</a></li>
  <li><a href="#changes">Changes to this policy</a></li>
</ol></nav>

<h2 id="app">1. What you do in the app</h2>
<p>The photos, images, and PDFs you open are read (optical music recognition and tempo marking recognition) only in your browser, with a reading engine that is downloaded from this site and runs on your device. The files, the notes read from them, and the sound are never sent to our server or to anyone else. This site has no accounts, and we do not ask for your name, email address, or other personal information.</p>

<h2 id="camera">2. The camera</h2>
<p>When you take a photo in the app, your browser asks for permission to use the camera. The camera image is shown only on your screen, and the photo you take is read in the same way as a file you open. It is not saved and not sent anywhere. The camera is turned off when you take the photo or close the camera window.</p>

<h2 id="storage">3. Data saved in your browser</h2>
<p>The following data is saved in your browser's storage on your device. It is not sent to us.</p>
<ul>
  <li><b>Recent scores:</b> for up to the last 10 scores you opened, the notes that were read (as MusicXML text), the title, the file name, the tempo, and the transposition, so you can open them again. The photo, image, or PDF itself is not saved. “Clear history” removes them.</li>
  <li><b>App files and the reading engine:</b> the pages of this site you have opened and the reading engine (about 130 MB), so the app starts quickly.</li>
</ul>
<p>To delete this data, clear this site's data (site data, cookies, and storage for ktkwmr.com) in your browser settings.</p>

<h2 id="external">4. Information sent to external services</h2>
<p>When you use this site, your browser sends information to the following services. This list also serves as the notice of external transmission required under Japan's Telecommunications Business Act.</p>
<div class="table-wrap">
  <table class="text stack">
    <thead><tr><th scope="col">Service (operator)</th><th scope="col">When</th><th scope="col">Information sent</th><th scope="col">Purpose</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a> (Cloudflare, Inc.)</th><td data-label="When:">Every page and file request (including the download of the reading engine)</td><td data-label="Information sent:">IP address, browser information (user agent), requested URL, date and time</td><td data-label="Purpose:">Hosting this site, security, and access logs for operation</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a> (Cloudflare, Inc.)</th><td data-label="When:">Every page view</td><td data-label="Information sent:">IP address, browser information (user agent), the URL of the page, referrer, page load time. No cookies are used.</td><td data-label="Purpose:">Counting page views (see "Analytics" below)</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Zaraz</a> (Cloudflare, Inc.)</th><td data-label="When:">Every page view, and when you use the app (such as tapping a button)</td><td data-label="Information sent:">IP address, browser information (user agent), the URL of the page, referrer, and the usage events listed in "Analytics" below</td><td data-label="Purpose:">Showing the cookie banner, and passing usage events on to Google Analytics only if you agree</td></tr>
      <tr><th scope="row"><a href="${GOOGLE}" rel="noopener">Google Analytics</a> (Google LLC)</th><td data-label="When:">Only if you choose “Accept all” in the cookie banner: every page view, and when you use the app. Sent from Cloudflare's servers, not from your browser</td><td data-label="Information sent:">A random ID for your browser, the URL of the page, referrer, browser information, approximate location from a shortened IP address, and the usage events listed in "Analytics" below</td><td data-label="Purpose:">Understanding how the site is used, to improve it (see "Analytics" below)</td></tr>
      <tr><th scope="row"><a href="${GOOGLE_ADS}" rel="noopener">Google AdSense</a> (Google LLC)</th><td data-label="When:">When you open the app (not the guides or other pages)</td><td data-label="Information sent:">Cookies and other identifiers, IP address, browser information (user agent), the URL of the page, referrer, and which ads were shown and clicked</td><td data-label="Purpose:">Showing ads (which may be based on your visits to this and other sites), measuring them, and preventing fraud (see "Cookies and advertising" below)</td></tr>
    </tbody>
  </table>
</div>
<p>Your sheet music is not included in any of these.</p>

<h2 id="cookies">5. Cookies and advertising</h2>
<p>This site uses cookies for analytics and, in the app, for advertising:</p>
<ul>
  <li><b>Your choice in the cookie banner</b> (set by Cloudflare Zaraz when you choose), so the banner is not shown again. The choice applies to all apps on ktkwmr.com.</li>
  <li><b>Cookies for ads</b>, set by Google and its partners when the app shows ads (see below).</li>
  <li><b>A random ID for Google Analytics</b>, only if you choose “Accept all”, to count returning visits. It does not contain your name or other personal details.</li>
</ul>
<p>You can change your choice at any time from “Cookie settings” at the bottom of each page (this choice is for analytics).</p>
<p><b>Advertising:</b> the app (not the guides or other pages) shows ads from <b>Google AdSense</b>. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this site or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet. You may opt out of personalized advertising by visiting <a href="${ADS_SETTINGS}" rel="noopener">Google's Ads Settings</a>, or opt out of some third-party vendors' use of cookies for personalized advertising at <a href="${ABOUTADS}" rel="noopener">www.aboutads.info</a>. See also <a href="${GOOGLE_ADS}" rel="noopener">how Google uses cookies in advertising</a>. In the EEA, the UK, and Switzerland, Google's consent message asks for your choice before personalized ads are shown. Your sheet music is never sent to ad vendors.</p>

<h2 id="analytics">6. Analytics</h2>
<p>To see how many people use this site, we use <b>Cloudflare Web Analytics</b>. It counts page views without cookies and without identifying or tracking individual visitors across sites.</p>
<p>To learn how the app and the guides are used, so we can improve them, we also use <b>Google Analytics</b> through <b>Cloudflare Zaraz</b>, <b>only if you agree</b> in the cookie banner. It records:</p>
<ul>
  <li>the pages viewed, how long they were open, and where you came from (referrer);</li>
  <li>the buttons and links tapped, and the settings changed (by name, and for settings their value, such as “Note names: Do Re Mi” or “Transpose: +2”);</li>
  <li>how long music was played;</li>
  <li>the kind, number, and result of the files read (such as “PDF, 2 files, 3 pages, read in 40 seconds”, or the kind of error), the note name system used, and which were printed, saved, or shared (print, image, MusicXML) and how many pages;</li>
</ul>
<p>Titles, file names, the photos, images, and PDFs you open, and the notes read from them are never sent. The data is sent to Google from Cloudflare's servers (your browser does not connect to Google), with the end of your IP address removed. Google signals and advertising features are turned off, and the data is kept for 14 months. See <a href="${GOOGLE_PARTNERS}" rel="noopener">how Google uses information from sites that use its services</a>.</p>
<p>If you choose “Reject all”, or do not choose, nothing is sent to Google Analytics.</p>

<h2 id="third-party">7. Sharing with third parties</h2>
<p>We do not collect personal information that identifies you, and we do not sell or provide it to third parties, except where required by law.</p>

<h2 id="contact">8. Contact</h2>
<p>For questions about this policy, please email <a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> or open an issue on <a href="${ISSUES}" rel="noopener">GitHub Issues</a>. See <a href="../about/">about this site</a> for the operator.</p>

<h2 id="changes">9. Changes to this policy</h2>
<p>We may update this policy when the site changes, for example when we add or remove a service. The updated policy applies from the time it is posted on this page.</p>
<p>Effective: October 22, 2026 (last updated: November 29, 2026)</p>
`,
  },
  ja: {
    title: "プライバシーポリシー",
    heading: "プライバシーポリシー",
    nav: "プライバシーポリシー",
    description:
      "Note Namer のプライバシーポリシー。楽譜を端末の中だけで読み取りアップロードしないこと、ブラウザに保存するデータ、外部への送信（Cloudflare）、アクセス解析（同意した場合のみ Google アナリティクス）、Cookie、アプリの画面の Google AdSense の広告について。",
    body: () => `
<p class="lead">Note Namer（https://ktkwmr.com/notenamer/、以下「本サイト」）での情報の取り扱いについて説明します。要点は、開いた写真・画像・PDFをすべて端末の中で読み取り、どこにも送らないことです。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol>
  <li><a href="#app">アプリで行うこと</a></li>
  <li><a href="#camera">カメラ</a></li>
  <li><a href="#storage">ブラウザに保存するデータ</a></li>
  <li><a href="#external">外部への情報の送信</a></li>
  <li><a href="#cookies">Cookie と広告</a></li>
  <li><a href="#analytics">アクセス解析</a></li>
  <li><a href="#third-party">第三者への提供</a></li>
  <li><a href="#contact">お問い合わせ</a></li>
  <li><a href="#changes">改定</a></li>
</ol></nav>

<h2 id="app">1. アプリで行うこと</h2>
<p>開いた写真・画像・PDFの読み取り（楽譜認識とテンポ表記の認識）は、本サイトからダウンロードしてお使いの端末で動く読み取りエンジンによって、ブラウザの中だけで行います。ファイル、読み取った音符、再生する音が、運営者のサーバーやほかの誰かに送られることはありません。本サイトにはアカウント登録はなく、氏名やメールアドレスなどの個人情報をお聞きすることもありません。</p>

<h2 id="camera">2. カメラ</h2>
<p>アプリで写真を撮るとき、ブラウザがカメラの使用許可を求めます。カメラの映像はお使いの画面に表示するだけで、撮った写真は開いたファイルと同じように端末の中で読み取ります。写真を保存したり、どこかに送ったりすることはありません。撮影したとき、またはカメラの画面を閉じたときにカメラを止めます。</p>

<h2 id="storage">3. ブラウザに保存するデータ</h2>
<p>次のデータを、お使いの端末のブラウザ内に保存します。運営者に送られることはありません。</p>
<ul>
  <li><b>最近開いた楽譜：</b>もう一度開けるよう、最近開いた楽譜を最大 10 曲まで、読み取った音符（MusicXML のテキスト）・タイトル・ファイル名・テンポ・移調の設定を保存します。写真・画像・PDF そのものは保存しません。「履歴を消去」で消せます。</li>
  <li><b>アプリのファイルと読み取りエンジン：</b>すぐに起動できるよう、開いた本サイトのページと読み取りエンジン（約 130MB）を保存します。</li>
</ul>
<p>消したいときは、ブラウザの設定でこのサイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を削除してください。</p>

<h2 id="external">4. 外部への情報の送信</h2>
<p>本サイトを利用すると、お使いのブラウザから次のサービスに情報が送信されます。この一覧は、電気通信事業法の外部送信規律に基づく公表を兼ねています。</p>
<div class="table-wrap">
  <table class="text stack">
    <thead><tr><th scope="col">送信先（事業者）</th><th scope="col">送信のタイミング</th><th scope="col">送信される情報</th><th scope="col">利用目的</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a>（Cloudflare, Inc.）</th><td data-label="タイミング：">すべてのページ・ファイルの読み込み時（読み取りエンジンのダウンロードを含む）</td><td data-label="送信される情報：">IP アドレス、ブラウザの情報（ユーザーエージェント）、アクセスした URL、日時</td><td data-label="利用目的：">本サイトの配信、セキュリティの確保、運用のためのアクセスログ</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a>（Cloudflare, Inc.）</th><td data-label="タイミング：">ページを開いたとき</td><td data-label="送信される情報：">IP アドレス、ブラウザの情報（ユーザーエージェント）、閲覧したページの URL、参照元、ページの表示速度。Cookie は使いません。</td><td data-label="利用目的：">ページの閲覧数の集計（「アクセス解析」の項目を参照）</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Zaraz</a>（Cloudflare, Inc.）</th><td data-label="タイミング：">ページを開いたとき、アプリを操作したとき（ボタンを押したときなど）</td><td data-label="送信される情報：">IP アドレス、ブラウザの情報（ユーザーエージェント）、閲覧したページの URL、参照元、「アクセス解析」の項目に書いた操作の情報</td><td data-label="利用目的：">Cookie のバナーの表示と、同意した場合に限り Google アナリティクスへ操作の情報を渡すこと</td></tr>
      <tr><th scope="row"><a href="${GOOGLE}" rel="noopener">Google アナリティクス</a>（Google LLC）</th><td data-label="タイミング：">Cookie のバナーで「すべて同意」を選んだ場合のみ。ページを開いたとき、アプリを操作したとき。お使いのブラウザからではなく Cloudflare のサーバーから送信</td><td data-label="送信される情報：">ブラウザごとのランダムな ID、閲覧したページの URL、参照元、ブラウザの情報、末尾を削った IP アドレスから推定するおおよその地域、「アクセス解析」の項目に書いた操作の情報</td><td data-label="利用目的：">サイトの使われ方を知り、改善すること（「アクセス解析」の項目を参照）</td></tr>
      <tr><th scope="row"><a href="${GOOGLE_ADS}" rel="noopener">Google AdSense</a>（Google LLC）</th><td data-label="タイミング：">アプリの画面を開いたとき（記事などのページでは送信しません）</td><td data-label="送信される情報：">Cookie などの識別子、IP アドレス、ブラウザの情報（ユーザーエージェント）、閲覧したページの URL、参照元、表示・クリックされた広告の情報</td><td data-label="利用目的：">広告の表示（本サイトやほかのサイトへのアクセス情報に基づくものを含む）、効果の測定、不正の防止（「Cookie と広告」の項目を参照）</td></tr>
    </tbody>
  </table>
</div>
<p>どの送信にも、楽譜の内容は含まれません。</p>

<h2 id="cookies">5. Cookie と広告</h2>
<p>本サイトは、アクセス解析と、アプリの画面では広告のために Cookie を使います。</p>
<ul>
  <li><b>Cookie のバナーでの選択：</b>選んだときに Cloudflare Zaraz が保存し、バナーを再び出さないようにします。選択は ktkwmr.com のすべてのアプリに共通です。</li>
  <li><b>広告用の Cookie：</b>アプリの画面で広告を表示するときに、Google とそのパートナーが保存します（下記）。</li>
  <li><b>Google アナリティクス用のランダムな ID：</b>「すべて同意」を選んだ場合のみ。再訪を数えるためのもので、氏名などの個人の情報は含みません。</li>
</ul>
<p>選択は、各ページの下にある「Cookie の設定」からいつでも変えられます（この選択はアクセス解析についてのものです）。</p>
<p><b>広告：</b>アプリの画面（記事などのページを除く）に、<b>Google AdSense</b> の広告を表示します。Google などの第三者配信事業者は Cookie を使用して、ユーザーが本サイトやほかのサイトに過去にアクセスした際の情報に基づいて広告を配信します。Google が広告 Cookie を使用することにより、Google やそのパートナーは、本サイトやインターネット上のほかのサイトへのアクセス情報に基づいて、適切な広告を表示できます。パーソナライズ広告は <a href="${ADS_SETTINGS}" rel="noopener">Google の広告設定</a>で無効にできます。また、<a href="${ABOUTADS}" rel="noopener">www.aboutads.info</a> で、第三者配信事業者による Cookie のパーソナライズ広告への使用を無効にできます。<a href="${GOOGLE_ADS}" rel="noopener">Google による広告での Cookie の使用</a>もご覧ください。EEA・英国・スイスでは、パーソナライズ広告を表示する前に Google の同意メッセージで選択を求めます。楽譜の内容が広告配信事業者に送られることはありません。</p>

<h2 id="analytics">6. アクセス解析</h2>
<p>本サイトの利用状況を知るため、<b>Cloudflare Web Analytics</b> を使用しています。Cookie を使わずにページの閲覧数を集計するもので、個人を特定したり、ほかのサイトをまたいで追跡したりはしません。</p>
<p>また、アプリと記事の使われ方を知って改善するため、Cookie のバナーで<b>同意した場合に限り</b>、<b>Cloudflare Zaraz</b> を通じて <b>Google アナリティクス</b>を使用します。記録するのは次の情報です。</p>
<ul>
  <li>見たページ、開いていた時間、どこから来たか（参照元）</li>
  <li>押したボタンやリンク、変えた設定（名前と、設定はその値。「音名：ドレミ」「移調：+2」など）</li>
  <li>再生した時間</li>
  <li>読み取ったファイルの種類・数・結果（「PDF 2 個・3 ページを 40 秒で読み取り」、エラーの種類など）、音名の書き方、印刷・保存・共有した形（印刷・画像・MusicXML）とページ数</li>
</ul>
<p>楽譜のタイトル・ファイル名、開いた写真・画像・PDF、読み取った音符は送りません。データは Cloudflare のサーバーから IP アドレスの末尾を削って Google に送り、お使いのブラウザが Google に直接つながることはありません。Google シグナルと広告の機能は使わず、データの保持期間は 14 か月です。Google によるデータの使われ方は<a href="${GOOGLE_PARTNERS}" rel="noopener">Google のサービスを使用するサイトやアプリから収集した情報の Google による使用</a>をご覧ください。</p>
<p>「すべて拒否」を選んだ場合や、選ばなかった場合は、Google アナリティクスには何も送られません。</p>

<h2 id="third-party">7. 第三者への提供</h2>
<p>本サイトは、個人を特定できる情報を収集していません。法令に基づく場合を除き、個人情報を第三者に販売・提供することはありません。</p>

<h2 id="contact">8. お問い合わせ</h2>
<p>本ポリシーについてのご質問は、メール（<a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>）か <a href="${ISSUES}" rel="noopener">GitHub の Issues</a> にお寄せください。運営者については<a href="../about/">運営者情報</a>をご覧ください。</p>

<h2 id="changes">9. 改定</h2>
<p>サービスの追加・終了など本サイトの変更に合わせて、本ポリシーを改定することがあります。改定後のポリシーは、このページに掲載した時点から適用されます。</p>
<p>制定日：2026 年 10 月 22 日（最終改定日：2026 年 11 月 29 日）</p>
`,
  },
  ko: {
    title: "개인정보 처리방침",
    heading: "개인정보 처리방침",
    nav: "개인정보 처리방침",
    description:
      "Note Namer의 정보 처리 방침. 악보는 기기 안에서만 읽고 업로드하지 않는다는 것, 브라우저에 저장하는 데이터, 외부 서비스(Cloudflare)로의 전송, 접속 분석(동의한 경우에만 Google 애널리틱스), 쿠키, 앱 화면의 Google AdSense 광고에 대해.",
    body: () => `
<p class="lead">이 방침은 Note Namer(https://ktkwmr.com/notenamer/, 이하 “이 사이트”)에서 정보를 어떻게 다루는지 설명합니다. 요점은, 여러분이 연 사진·이미지·PDF를 모두 기기 안에서 읽으며 어디에도 보내지 않는다는 것입니다.</p>

<nav class="toc" aria-label="목차"><b>목차</b><ol>
  <li><a href="#app">앱에서 하는 일</a></li>
  <li><a href="#camera">카메라</a></li>
  <li><a href="#storage">브라우저에 저장하는 데이터</a></li>
  <li><a href="#external">외부 서비스로 보내는 정보</a></li>
  <li><a href="#cookies">쿠키와 광고</a></li>
  <li><a href="#analytics">접속 분석</a></li>
  <li><a href="#third-party">제3자 제공</a></li>
  <li><a href="#contact">문의</a></li>
  <li><a href="#changes">개정</a></li>
</ol></nav>

<h2 id="app">1. 앱에서 하는 일</h2>
<p>연 사진·이미지·PDF의 읽기(악보 인식과 템포 표시 인식)는 이 사이트에서 내려받아 여러분의 기기에서 실행되는 인식 엔진으로, 브라우저 안에서만 이루어집니다. 파일, 읽은 음표, 재생하는 소리가 운영자의 서버나 다른 누군가에게 보내지는 일은 없습니다. 이 사이트에는 회원 가입이 없으며, 이름이나 이메일 주소 같은 개인정보를 묻지 않습니다.</p>

<h2 id="camera">2. 카메라</h2>
<p>앱에서 사진을 찍을 때 브라우저가 카메라 사용 허가를 요청합니다. 카메라 영상은 여러분의 화면에만 표시되며, 찍은 사진은 연 파일과 같은 방식으로 기기 안에서 읽습니다. 사진을 저장하거나 어딘가로 보내지 않습니다. 사진을 찍었을 때나 카메라 화면을 닫았을 때 카메라를 끕니다.</p>

<h2 id="storage">3. 브라우저에 저장하는 데이터</h2>
<p>다음 데이터를 여러분의 기기의 브라우저 안에 저장합니다. 운영자에게 보내지지 않습니다.</p>
<ul>
  <li><b>최근 악보:</b> 다시 열 수 있도록 최근에 연 악보를 최대 10곡까지, 읽은 음표(MusicXML 텍스트)·제목·파일 이름·템포·조옮김 설정을 저장합니다. 사진·이미지·PDF 자체는 저장하지 않습니다. “기록 지우기”로 지울 수 있습니다.</li>
  <li><b>앱 파일과 인식 엔진:</b> 빨리 시작되도록, 연 이 사이트의 페이지와 인식 엔진(약 130MB)을 저장합니다.</li>
</ul>
<p>지우려면 브라우저 설정에서 이 사이트(ktkwmr.com)의 데이터(사이트 데이터·쿠키·저장소)를 삭제하세요.</p>

<h2 id="external">4. 외부 서비스로 보내는 정보</h2>
<p>이 사이트를 이용하면 여러분의 브라우저에서 다음 서비스로 정보가 전송됩니다. 이 목록은 일본 전기통신사업법의 외부 전송 규율에 따른 공표를 겸합니다.</p>
<div class="table-wrap">
  <table class="text stack">
    <thead><tr><th scope="col">전송처 (사업자)</th><th scope="col">전송 시점</th><th scope="col">전송되는 정보</th><th scope="col">이용 목적</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a> (Cloudflare, Inc.)</th><td data-label="시점:">모든 페이지·파일을 불러올 때(인식 엔진 내려받기 포함)</td><td data-label="전송되는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 요청한 URL, 일시</td><td data-label="이용 목적:">이 사이트의 제공, 보안 확보, 운영을 위한 접속 기록</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a> (Cloudflare, Inc.)</th><td data-label="시점:">페이지를 열 때</td><td data-label="전송되는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 본 페이지의 URL, 유입 경로, 페이지 로딩 속도. 쿠키는 쓰지 않습니다.</td><td data-label="이용 목적:">페이지 조회 수 집계(“접속 분석” 항목 참고)</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Zaraz</a> (Cloudflare, Inc.)</th><td data-label="시점:">페이지를 열 때, 앱을 조작할 때(버튼을 눌렀을 때 등)</td><td data-label="전송되는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 본 페이지의 URL, 유입 경로, “접속 분석” 항목에 적은 조작 정보</td><td data-label="이용 목적:">쿠키 배너 표시와, 동의한 경우에만 Google 애널리틱스에 조작 정보를 넘기는 것</td></tr>
      <tr><th scope="row"><a href="${GOOGLE}" rel="noopener">Google 애널리틱스</a> (Google LLC)</th><td data-label="시점:">쿠키 배너에서 “Accept all”(모두 동의)을 고른 경우에만. 페이지를 열 때, 앱을 조작할 때. 여러분의 브라우저가 아니라 Cloudflare 서버에서 전송</td><td data-label="전송되는 정보:">브라우저마다의 무작위 ID, 본 페이지의 URL, 유입 경로, 브라우저 정보, 끝자리를 지운 IP 주소로 추정한 대략적인 지역, “접속 분석” 항목에 적은 조작 정보</td><td data-label="이용 목적:">사이트가 어떻게 쓰이는지 알고 개선하는 것(“접속 분석” 항목 참고)</td></tr>
      <tr><th scope="row"><a href="${GOOGLE_ADS}" rel="noopener">Google AdSense</a> (Google LLC)</th><td data-label="시점:">앱 화면을 열 때(가이드 등의 페이지에서는 전송하지 않음)</td><td data-label="전송되는 정보:">쿠키 등의 식별자, IP 주소, 브라우저 정보(사용자 에이전트), 본 페이지의 URL, 유입 경로, 표시·클릭된 광고 정보</td><td data-label="이용 목적:">광고 표시(이 사이트나 다른 사이트의 방문 정보에 기반한 것 포함), 효과 측정, 부정 방지(“쿠키와 광고” 항목 참고)</td></tr>
    </tbody>
  </table>
</div>
<p>어떤 전송에도 악보의 내용은 포함되지 않습니다.</p>

<h2 id="cookies">5. 쿠키와 광고</h2>
<p>이 사이트는 접속 분석과, 앱 화면에서는 광고를 위해 쿠키를 사용합니다.</p>
<ul>
  <li><b>쿠키 배너에서의 선택:</b> 선택할 때 Cloudflare Zaraz가 저장하여 배너가 다시 나오지 않게 합니다. 선택은 ktkwmr.com의 모든 앱에 공통입니다.</li>
  <li><b>광고용 쿠키:</b> 앱 화면에 광고를 표시할 때 Google과 그 파트너가 저장합니다(아래 참고).</li>
  <li><b>Google 애널리틱스용 무작위 ID:</b> “Accept all”(모두 동의)을 고른 경우에만. 재방문을 세기 위한 것으로, 이름 같은 개인 정보는 포함하지 않습니다.</li>
</ul>
<p>선택은 각 페이지 아래의 “쿠키 설정”에서 언제든지 바꿀 수 있습니다(이 선택은 접속 분석에 관한 것입니다).</p>
<p><b>광고:</b> 앱 화면(가이드 등의 페이지 제외)에 <b>Google AdSense</b> 광고를 표시합니다. Google을 비롯한 제3자 광고 사업자는 쿠키를 사용하여, 사용자가 이 사이트나 다른 사이트를 과거에 방문한 정보를 바탕으로 광고를 게재합니다. Google은 광고 쿠키를 사용하여, Google과 그 파트너가 이 사이트나 인터넷상의 다른 사이트 방문 정보를 바탕으로 적절한 광고를 표시할 수 있게 합니다. 맞춤 광고는 <a href="${ADS_SETTINGS}" rel="noopener">Google 광고 설정</a>에서 끌 수 있습니다. 또 <a href="${ABOUTADS}" rel="noopener">www.aboutads.info</a>에서 제3자 광고 사업자가 맞춤 광고에 쿠키를 쓰는 것을 끌 수 있습니다. <a href="${GOOGLE_ADS}" rel="noopener">Google이 광고에서 쿠키를 사용하는 방식</a>도 참고하세요. EEA·영국·스위스에서는 맞춤 광고를 표시하기 전에 Google의 동의 메시지로 선택을 요청합니다. 악보의 내용이 광고 사업자에게 보내지는 일은 없습니다.</p>

<h2 id="analytics">6. 접속 분석</h2>
<p>이 사이트의 이용 상황을 알기 위해 <b>Cloudflare Web Analytics</b>를 사용합니다. 쿠키를 쓰지 않고 페이지 조회 수를 집계하는 것으로, 개인을 식별하거나 다른 사이트에 걸쳐 추적하지 않습니다.</p>
<p>또 앱과 가이드가 어떻게 쓰이는지 알고 개선하기 위해, 쿠키 배너에서 <b>동의한 경우에만</b> <b>Cloudflare Zaraz</b>를 통해 <b>Google 애널리틱스</b>를 사용합니다. 기록하는 정보는 다음과 같습니다.</p>
<ul>
  <li>본 페이지, 열어 둔 시간, 어디에서 왔는지(유입 경로)</li>
  <li>누른 버튼과 링크, 바꾼 설정(이름과, 설정은 그 값. “계이름: 도레미”, “조옮김: +2” 등)</li>
  <li>재생한 시간</li>
  <li>읽은 파일의 종류·개수·결과(“PDF 2개·3페이지를 40초에 읽음”, 오류의 종류 등), 계이름 표기, 인쇄·저장·공유한 형태(인쇄·이미지·MusicXML)와 페이지 수</li>
</ul>
<p>악보의 제목·파일 이름, 연 사진·이미지·PDF, 읽은 음표는 보내지 않습니다. 데이터는 Cloudflare 서버에서 IP 주소의 끝자리를 지운 뒤 Google로 보내며, 여러분의 브라우저가 Google에 직접 연결되지 않습니다. Google 신호와 광고 기능은 쓰지 않으며, 데이터 보존 기간은 14개월입니다. Google이 데이터를 어떻게 쓰는지는 <a href="${GOOGLE_PARTNERS}" rel="noopener">Google 서비스를 사용하는 사이트나 앱에서 수집한 정보를 Google이 사용하는 방법</a>을 보세요.</p>
<p>“Reject all”(모두 거부)을 고르거나 아무것도 고르지 않은 경우, Google 애널리틱스에는 아무것도 보내지 않습니다.</p>

<h2 id="third-party">7. 제3자 제공</h2>
<p>이 사이트는 개인을 식별할 수 있는 정보를 수집하지 않습니다. 법령에 따른 경우를 제외하고, 개인정보를 제3자에게 판매하거나 제공하지 않습니다.</p>

<h2 id="contact">8. 문의</h2>
<p>이 방침에 관한 질문은 이메일(<a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>)이나 <a href="${ISSUES}" rel="noopener">GitHub Issues</a>로 보내 주세요. 운영자에 대해서는 <a href="../about/">운영자 정보</a>를 보세요.</p>

<h2 id="changes">9. 개정</h2>
<p>서비스 추가·종료 등 이 사이트의 변경에 맞춰 이 방침을 개정할 수 있습니다. 개정된 방침은 이 페이지에 게시한 때부터 적용됩니다.</p>
<p>제정일: 2026년 10월 22일 (최종 개정일: 2026년 11월 29일)</p>
`,
  },
};
