# Sheet Music Fingerings

> **Under development (not published yet).** Copied from [ktkwmr/NoteNamer](https://github.com/ktkwmr/NoteNamer) at commit `0c5c461`; the plan and the steps are in [docs/handoff.md](docs/handoff.md). The app and its articles are ready; the fingerings still have to be checked by a player before publishing.
> **開発中（未公開）。** ktkwmr/NoteNamer のコミット `0c5c461` からコピーして作った。仕様と作業手順は [docs/handoff.md](docs/handoff.md)。アプリと記事はできている。公開の前に、演奏できる人が運指を確かめる。

Take a photo of sheet music, and Sheet Music Fingerings will put a fingering chart for your instrument (soprano and alto recorder, alto and tenor saxophone) under every note. Print it on A4, save it as images, or share it.

楽譜を写真に撮ると、選んだ楽器（ソプラノ／アルトリコーダー、アルト／テナーサックス）の運指図をすべての音符の下に付けるアプリです。A4 に印刷したり、画像で保存・共有したりできます。

Take a photo of sheet music, or open an image or PDF, and hear it. The app reads the notes with optical music recognition ([homr](https://github.com/liebharc/homr)) **inside your browser** and plays them back with a cursor that moves along the staff. The tempo starts at the marking found on the page and can be changed while it plays.

楽譜を写真に撮るか、画像・PDFを開くと、その楽譜を再生できます。音符の読み取り（光学楽譜認識、[homr](https://github.com/liebharc/homr)）は**ブラウザの中で**行い、再生中は五線譜の上をカーソルが進みます。テンポは楽譜に書かれた値で始まり、再生中にも変えられます。

**▶ https://ktkwmr.com/sheetmusicfingerings/** (日本語: https://ktkwmr.com/sheetmusicfingerings/ja/)

> Tested on the latest Chrome and Edge on a computer, Safari on iPhone (iOS 27.2), and Chrome on Android. Newer Firefox and Safari on a Mac may also work but are untested (see [Requirements](#requirements--動作環境)).
> 動作を確認しているのは PC の最新の Chrome・Edge、iPhone の Safari（iOS 27.2）、Android の Chrome です。新しい Firefox や Mac の Safari でも動く可能性がありますが、未確認です（[動作環境](#requirements--動作環境)）。

## Features / 機能

- **Open a score**: choose files (images — JPEG, PNG, WebP, GIF, BMP, … — and PDFs are read; a MusicXML file — .musicxml / .xml / .mxl, e.g. one saved from this app — opens as it is), take photos (phone camera app, or the webcam on a computer), or drop files. Images and PDFs are added to a numbered list (up to 12 files, first chosen first; tap a picture for a rough preview, drag the handle to reorder) and **Read the score** reads them in that order as one score. After a score is read, the list is emptied and the next files make a new score. When reading several pages runs out of memory, the error suggests deleting files to read fewer pages. **Clear** removes the score
  ファイルを選ぶ（どのファイルも選べ、画像〈JPEG・PNG・WebP・GIF・BMPなど〉と PDF を読み取る。MusicXML〈.musicxml・.xml・.mxl。このアプリで保存したものなど〉はそのまま開く）、写真を撮る（スマホはカメラアプリ、PC は Web カメラ）、ドロップ。画像と PDF は番号付きの一覧に追加され（12 ファイルまで、先に選んだものが先頭。画像をタップすると粗いプレビュー、ハンドルのドラッグで並べ替え）、「楽譜を読み取る」で並んだ順に 1 つの楽譜として読み取る。読み取れたら一覧は空になり、次に選ぶファイルは新しい楽譜になる。複数ページでメモリが足りなくなったときは、ファイルを削除してページを減らすよう案内する。「クリア」で楽譜を消す
- **Reading in the browser**: homr's Python code runs in Pyodide and its models in onnxruntime-web, so the score is never uploaded. The engine (~127 MB) is downloaded once and cached, so later visits start right away
  homr の Python コードを Pyodide で、モデルを onnxruntime-web で動かすので、楽譜はアップロードされない。エンジン（約127MB）は初回だけダウンロードしてキャッシュし、次回からはすぐに起動
- **Tempo from the page**: Tesseract.js reads the metronome marking (♩ = 100) or a tempo word (Allegro …) at the top of the first page. ♩ = 120 when there is none
  1ページ目の上部から、メトロノーム記号（♩ = 100）や速度用語（Allegro など）を Tesseract.js で読み取る。見つからなければ ♩ = 120
- **Score and playback**: OpenSheetMusicDisplay draws the score; a blue cursor glides along the staff with the sound (Web Audio API). ▶ / ❚❚ plays and pauses, ■ stops and goes back to the beginning. Click a note to move the cursor there (playing starts from it). Change the tempo with −5 / +5, the number, or the slider, even while playing
  OpenSheetMusicDisplay で楽譜を表示し、音（Web Audio API）に合わせて青いカーソルが五線の上を進む。▶／❚❚ で再生・一時停止、■ で止めて最初に戻る。音符をクリックでカーソルを移動（そこから再生）。テンポは −5／+5・数字・スライダーで、再生中でも変更可
- **Fingerings** (`fingerings.mjs`, data in `docs/fingerings.json`): a fingering chart under every note for the soprano recorder (Baroque / German), alto recorder, alto and tenor saxophone — on the screen and on printed and saved pages. Tap a chart for a large picture, the fingering in words, and the alternate fingerings; the one chosen is used for that note in the whole score. The score always fits the width of the screen. `!` marks a note that is too high or too low, with buttons to move the piece by an octave.
- **Written and sounding pitch** (`written.mjs`): a piano or vocal score is rewritten for the alto or tenor saxophone; a MusicXML file that says how it transposes is handled by itself. Playback is at the pitch the instrument sounds.
- **Parts** (`parts.mjs`, `monophonic.mjs`): a score with several parts asks which one you play, and shows and plays only that one (a piano score: right or left hand). Of chords and overlapping notes one note is kept, the top or the bottom one; the app says at how many places.
  運指図：ソプラノリコーダー（バロック式・ジャーマン式）、アルトリコーダー、アルトサックス、テナーサックス。画面・印刷・画像のすべての音符の下に付ける。図を押すと、大きな図・言葉での説明・替え指が出て、選んだ運指を楽譜の同じ音すべてに使う。楽譜は画面の幅に収める。`!` は高すぎる・低すぎる音で、曲をオクターブ動かすボタンを出す。
  楽器の高さ：ピアノや歌の楽譜を、アルトサックス・テナーサックス用に書き直す。移調の情報がある MusicXML は自動で合わせる。再生は、その楽器で実際に鳴る高さ。
  パート：2 パート以上の楽譜は、どのパートを吹くかを選び、そのパートだけを表示・再生する（ピアノ譜は右手・左手）。和音や重なる音は一番上か一番下の 1 音にし、何か所あるかを表示する。
- **Note names** (`note-names.mjs`): written under every note as lyrics (the score display lays them out); chords stacked with the highest note on top; no name for rests or for a note tied from the one before. Choose the naming above the score: fixed (ドレミ / C D E / Do Re Mi / 도레미 / German C D E … H / До Ре Ми) or in the key (movable Do in ドレミ or Do Re Mi with Ti, Chinese numbered 1 2 3, Indian Sa Re Ga; the first note of the key signature's major key is Do, and key changes are followed); the names follow the transposition and the edits. When nothing is open, the sample Ode to Joy is shown with its names (no engine download; not saved)
  音名：すべての音符の下に歌詞として書く。和音は高い音を上に、休符とタイの後ろの音には書かない。書き方（固定：ドレミ・C D E・Do Re Mi・도레미・ドイツ式・До Ре Ми／調に合わせる：移動ド・数字譜・Sa Re Ga。調号の長調の主音がド、転調にも追従）を楽譜の上で選べ、移調や編集にも追従。楽譜を開いていないときは見本の歓喜の歌を表示（エンジンのダウンロードなし。保存しない）
- **Print / image / share** (`export-pages.mjs`): the score with its names and fingerings on A4 pages (title, page number, and a “Made with Sheet Music Fingerings” line that can be turned off); print (only the pages), save each page as a PNG, or share the images with Web Share; MusicXML with the names as lyrics
  印刷・画像・共有：音名と運指図付きの楽譜を A4 のページにして（タイトル・ページ番号・消せる「Sheet Music Fingerings で作成」）、印刷（ページだけ）、ページごとの PNG 保存、Web Share で画像を共有。音名を歌詞として入れた MusicXML も保存できる
- **Practice mode**: metronome and one-measure count-in, transpose by semitones (±12; key signature and spelling follow)
  練習モード：メトロノームと 1 小節のカウントイン、半音ずつの移調（±12。調号と ♯・♭ の付け方も合わせる）
- **Fix mistakes in a piano-roll editor** (“Edit”): each note is a box — drag to change its pitch and timing, drag its right edge for the length, click to add, right-click or Delete to remove, select several by dragging, add or delete measures, undo / redo. Measures whose beats did not add up when read are marked. Going back to “Score” rebuilds the MusicXML and redraws the staff (lyrics, slurs, and articulations are not kept after an edit)
  ピアノロールの編集画面（「編集」）で間違いを直せる。音符を四角で表し、ドラッグで音の高さとタイミング、右端で長さ、クリックで追加、右クリックか Delete で削除、ドラッグでまとめて選択、小節の追加・削除、元に戻す／やり直し。読み取り時に拍が合わなかった小節には印を付ける。「楽譜」に戻ると MusicXML を作り直して五線譜を描き直す（編集すると歌詞・スラー・アーティキュレーションは消える）
- **Recent scores**: the last 10 scores are kept in the browser (IndexedDB) with their title (from the MusicXML, or the date and time; click to rename), tempo, and transposition. Installable PWA. English / Japanese UI (`/sheetmusicfingerings/ja/` is always Japanese; `?lang=en` / `?lang=ja` override)
  最近の楽譜：最近開いた 10 曲を、タイトル（MusicXML から、なければ日時。クリックで変更）・テンポ・移調と一緒にブラウザ（IndexedDB）に保存。ホーム画面に追加可能。英語・日本語の表示（`/sheetmusicfingerings/ja/` は常に日本語、`?lang=en` / `?lang=ja` で切り替え）

## Requirements / 動作環境

| | |
|---|---|
| Browser | Tested on Chrome and Edge 137 or later on a computer, Safari on iPhone (iOS 27.2), and Chrome on Android. The engine needs **WebAssembly JavaScript Promise Integration (JSPI)**; browsers without it get a message instead of a broken page. Firefox 153+ and Safari 27+ on a Mac also have JSPI but are untested (older phones may lack the memory) |
| Memory | About 2 GB free while reading |
| Time | Roughly 10–60 seconds per page, depending on the computer and the number of staves (measured: 40–70 s per page on a 2-core cloud machine) |
| First visit | Downloads ~127 MB once |

| | |
|---|---|
| ブラウザ | 動作確認は PC の Chrome・Edge 137 以降、iPhone の Safari（iOS 27.2）、Android の Chrome。エンジンが **WebAssembly JavaScript Promise Integration（JSPI）** を使い、JSPI のないブラウザでは案内を表示する。Firefox 153 以降・Mac の Safari 27 以降にも JSPI はあるが未確認（古いスマホはメモリが足りないことがある） |
| メモリ | 読み取り中に約 2GB |
| 時間 | PC の性能と段の数によって 1 ページ 10〜60 秒ほど（2 コアのクラウド環境で 1 ページ 40〜70 秒を実測） |
| 初回 | 約 127MB を 1 回だけダウンロード |

## How it works / 仕組み

```
file / photo ──► page canvas (PDF.js for PDF) ──► RGBA pixels
                                   │
   tempo: Tesseract.js on the top of page 1 ─┐
                                   ▼          │
   omr-worker.mjs (Web Worker)                │
     Pyodide ─ homr (unchanged) + engine/python/smp_omr.py
        └─ engine/python/onnxruntime/  ← onnxruntime API on top of onnxruntime-web,
                                          called synchronously with JSPI (pyodide.ffi.run_sync)
                                   ▼          ▼
                             MusicXML (+ tempo) ──► OpenSheetMusicDisplay ──► timeline
                                                                   │
                                     Web Audio scheduler ◄─────────┴──► cursor on the staff
```

- homr's segmentation model and encoder are **quantized to int8** (57→14 MB and 52→15 MB). On the six test scores the results were exactly the same as with the original models, and reading was faster. The decoder is already int8 and is split into two files (Cloudflare Workers serves files up to 25 MiB).
- **The engine runs on one thread** (with more, the first model run never finishes when it is called from Python through JSPI; under investigation). One thread works without SharedArrayBuffer, so the site is **not** cross-origin isolated (no COOP / COEP): under COEP the browser would not show the Google AdSense ad frames.
- homr の分割モデルとエンコーダーは **int8 に量子化**（57→14MB、52→15MB）。6 つのテスト楽譜で元のモデルと結果が完全に一致し、速くなった。デコーダーは元から int8 で、Cloudflare Workers の 1 ファイル 25MiB の制限に合わせて 2 つに分割。
- **エンジンは 1 スレッドで動かしている**（複数スレッドにすると、Python から JSPI 経由で呼んだときに最初のモデルの実行が終わらなくなる。調査中）。1 スレッドなら SharedArrayBuffer は要らないので、**cross-origin isolation（COOP / COEP）は使っていない**（COEP があると Google AdSense の広告の枠が表示されない）。

## Privacy / プライバシー

- The photos, images, and PDFs you open are read only in your browser and are never sent to a server. Camera photos are not saved. The app has no accounts. The app screen shows ads from Google AdSense (an anchor ad at the bottom); the guides and other pages do not.
- Up to the last 10 scores (as MusicXML) with their titles, file names, tempo, and transposition, plus the app and its reading engine (so it starts quickly), are saved in your browser's storage. Clear this site's data to remove them.
- The site is hosted on Cloudflare, which keeps standard access logs (IP address, time, requested page or file) for operation and security. Page views are counted with Cloudflare Web Analytics, which uses no cookies.
- Only if you choose “Accept all” in the cookie banner, Google Analytics (through Cloudflare Zaraz, sent from Cloudflare's servers with a shortened IP address) records how the app is used: pages viewed and for how long, buttons tapped and settings changed, playing time, and the kind, number, and result of the files read. Titles, file names, and the music itself are never sent. Change your choice from “Cookie settings” at the bottom of the page. See [docs/analytics.md](docs/analytics.md).

- 開いた写真・画像・PDF はブラウザの中だけで読み取り、サーバーには送りません。カメラで撮った写真も保存しません。アカウント登録はありません。アプリの画面には Google AdSense の広告（画面下のアンカー広告）を表示します（記事などのページには出しません）。
- 最近開いた楽譜（最大 10 曲。MusicXML）・タイトル・ファイル名・テンポ・移調の設定と、すぐに起動するためのアプリ本体・読み取りエンジンをブラウザ内に保存します。サイトデータを削除すると消えます。
- サイトは Cloudflare で配信しており、運用・セキュリティのために標準的なアクセスログ（IP アドレス、日時、アクセスしたページやファイル）が記録されます。閲覧数は Cookie を使わない Cloudflare Web Analytics で集計しています。
- Cookie のバナーで「すべて同意」を選んだ場合に限り、Google アナリティクス（Cloudflare Zaraz 経由。Cloudflare のサーバーから IP アドレスの末尾を削って送信）でアプリの使われ方（見たページと時間、押したボタンと変えた設定、再生した時間、読み取ったファイルの種類・数・結果）を記録します。楽譜のタイトル・ファイル名・内容は送りません。選択はページ下の「Cookie の設定」から変えられます。

The same notice is shown in the app under ⚙ → **Privacy**. The full privacy policy is at `/sheetmusicfingerings/privacy/` (Japanese: `/sheetmusicfingerings/ja/privacy/`), and the operator information is at `/sheetmusicfingerings/about/`.
アプリ内の ⚙ → **プライバシー** でも同じ内容を表示しています。プライバシーポリシーは `/sheetmusicfingerings/ja/privacy/`、運営者情報は `/sheetmusicfingerings/ja/about/` にあります。

## Project structure / 構成

```
public/
  _headers                      # security headers (CSP, Permissions-Policy)
  404.html                      # page for unknown URLs under /sheetmusicfingerings/ (status 404)
  sheetmusicfingerings/
    index.html                  # the app (HTML / CSS / JS, English and Japanese text)
    omr-worker.mjs              # Web Worker: downloads and caches the engine, runs homr in Pyodide
    score-model.mjs             # MusicXML <-> editable notes (ticks, measures, staves), and back to MusicXML
    parts.mjs                   # joins the pages into one score, splits it into parts (from Part Practice Player)
    monophonic.mjs              # one note at a time: the top or the bottom one
    written.mjs                 # the pitch an instrument reads: transposing for saxophone, <transpose>, clefs
    editor.mjs                  # the piano-roll editor (canvas)
    engine/v4/                  # the reading engine, built by scripts/build-engine.py (do not edit)
      pyodide/ ort/ models/ tesseract/ homr.zip manifest.json
    vendor/                     # OpenSheetMusicDisplay and PDF.js (copied by scripts/build-engine.py)
    ja/index.html               # Japanese page, generated from index.html (do not edit)
    guide/ faq/ *-fingering-chart/ transposing-for-saxophone/   # articles, generated from scripts/pages/ (do not edit)
    guide/img/                  # screenshots and sample pictures for the articles (scripts/render-guide-images.mjs)
    about/ privacy/ ja/<slug>/  # info pages and the Japanese articles, generated from scripts/pages/ (do not edit)
    sitemap.xml                 # generated by scripts/build-pages.mjs (do not edit)
    sw.js                       # Service Worker (network first; engine files cache first)
    manifest.json  icons/  og-image.png
    THIRD_PARTY_LICENSES.md     # third-party notices (shown in About), written by scripts/build-engine.py
engine/python/                  # the browser glue for homr (packed into engine/<version>/homr.zip)
  smp_omr.py                    #   entry point: pixels → MusicXML, progress, no file I/O or title OCR
  onnxruntime/__init__.py       #   the part of the onnxruntime API homr uses, on top of onnxruntime-web
scripts/
  build-engine.py               # builds public/sheetmusicfingerings/engine/<version>/, vendor/, THIRD_PARTY_LICENSES.md
  build-ja.mjs  build-pages.mjs  pages/   # pages/<slug>.mjs: one article or info page each (English and Japanese)
  render-guide-images.mjs       # screenshots for the articles
  update-third-party-licenses.mjs
  og-image.html  render-og-image.mjs  render-icons.mjs
wrangler.jsonc                  # Cloudflare Workers (static assets, route ktkwmr.com/sheetmusicfingerings*)
CLAUDE.md                       # instructions for Claude Code
docs/baseline-status.md         # status of the shared web app baseline items
```

This app shares the domain `ktkwmr.com` with other apps. Its Worker only serves `/sheetmusicfingerings/*`; the domain root (`/`, `robots.txt`, the root `sitemap.xml`, and 404 for other paths) belongs to the `ktkwmr-home` Worker ([ktkwmr/ktkwmr.com](https://github.com/ktkwmr/ktkwmr.com)), so this app does not depend on any other app.
ドメイン `ktkwmr.com` をほかのアプリと共有しています。この Worker は `/sheetmusicfingerings/*` だけを配信し、ドメイン直下は `ktkwmr-home` の Worker（ktkwmr/ktkwmr.com）が持っています。

When you load a script or data from a new external host, add it to the `Content-Security-Policy` in `public/_headers`, or the browser will block it. With COEP, a cross-origin script also needs CORS. Also update the privacy text.
新しい外部サイトからスクリプトやデータを読み込むときは、`public/_headers` の CSP にそのホストを追加してください。COEP のため、別オリジンのスクリプトは CORS も必要です。プライバシーの説明も同時に直します。

## Development / 開発

```sh
npx wrangler dev        # http://localhost:8787/sheetmusicfingerings/ (also runs the generators and applies _headers)
```

Use `wrangler dev` rather than a plain static server: the app needs the headers in `public/_headers` (CSP and the other security headers). `file://` does not work. After editing a file, restart `wrangler dev` (it keeps serving the old ETag). On Windows PowerShell, use `npx.cmd` if `npx` is blocked.
ふつうの静的サーバーではなく `wrangler dev` を使ってください（`_headers` の CSP などのヘッダーを本番と同じにするため）。`file://` では動きません。ファイルを編集したら `wrangler dev` を起動し直してください。

### Tests / テスト

```sh
npm install   # once: jsdom (test only; the app has no npm dependencies)
npm test      # unit tests of score-model.mjs (tests/, with the scores in tests/fixtures/)
```

The **Test** workflow runs them on every pull request and push to `main`, and checks that the generated pages are up to date. The reading engine, display, and playback are checked by hand in Chromium (see CLAUDE.md).
GitHub Actions の **Test** が、PR と `main` への push のたびに単体テストと生成ファイルの確認を行います。読み取り・表示・再生は Chromium で手動確認します（CLAUDE.md 参照）。

### Rebuilding the engine / エンジンの作り直し

The engine files are committed, so normal changes do not need this. To update homr, Pyodide, onnxruntime-web, Tesseract.js, OpenSheetMusicDisplay, or PDF.js:

1. Change the versions at the top of `scripts/build-engine.py`. If anything in `engine/` changes, also bump `VERSION` there and `ENGINE_VERSION` in `omr-worker.mjs` (and the `engine/<version>/` paths and the cache name in `index.html`), so browsers download the new engine instead of using the cached one.
2. `pip install onnx onnxruntime` and run `python3 scripts/build-engine.py` (downloads ~400 MB into `.engine-cache/`, which is ignored by Git). Delete the old `engine/<version>/` folder.
3. Check the results on several scores (scan and photo) before publishing; the int8 quantization was only verified for homr 0.7.0.

エンジンのファイルはコミットしてあるので、ふだんは不要です。ライブラリを更新するときは、`scripts/build-engine.py` の先頭のバージョンを変え、エンジンの中身が変わるなら `VERSION`・`omr-worker.mjs` の `ENGINE_VERSION`・`index.html` の `engine/<version>/` とキャッシュ名も上げてから、`python3 scripts/build-engine.py` を実行します（`pip install onnx onnxruntime` が必要）。公開前に複数の楽譜（スキャン・写真）で結果を確かめてください。int8 量子化は homr 0.7.0 でだけ確認しています。

## Deploy / デプロイ

The app is served with Cloudflare Workers static assets. With Workers Builds connected to this repository, a push to `main` deploys automatically, and other branches get preview builds. To deploy by hand: `npx wrangler deploy`.

## Generated files / 生成ファイル

Edit only `public/sheetmusicfingerings/index.html`, `omr-worker.mjs`, `score-model.mjs`, `editor.mjs`, `sw.js`, `engine/python/`, and `scripts/`. These files are generated and must not be edited by hand:

- `public/sheetmusicfingerings/ja/index.html` – from `index.html` (Japanese `<head>` in `scripts/build-ja.mjs`, UI text from `I18N.ja`)
- the guide articles, `about/`, `privacy/`, their `ja/` versions, and `sitemap.xml` – from `scripts/pages/`
- `guide/img/` – from `scripts/render-guide-images.mjs`
- `engine/<version>/`, `vendor/`, `THIRD_PARTY_LICENSES.md` – from `scripts/build-engine.py`

```sh
node scripts/build-ja.mjs             # regenerate ja/index.html
node scripts/build-pages.mjs          # regenerate the articles, info pages, and sitemap.xml
node scripts/build-ja.mjs --check     # exit 1 if out of date (same for build-pages.mjs)
python3 scripts/build-engine.py --check  # check that every engine file is present and under 25 MiB
```

The first two run automatically on `wrangler deploy` / `wrangler dev` and on push to `main` (GitHub Actions).
編集するのは `index.html`・`omr-worker.mjs`・`score-model.mjs`・`editor.mjs`・`sw.js`・`engine/python/`・`scripts/` だけです。日本語のページ・情報ページ・`sitemap.xml` は生成ファイル、`engine/`・`vendor/`・`THIRD_PARTY_LICENSES.md` は `scripts/build-engine.py` が作ります。

## Images / 画像

```sh
npm install --no-save playwright && npx playwright install chromium
node scripts/render-og-image.mjs      # og-image.png from scripts/og-image.html
node scripts/render-icons.mjs         # PNG icons from icons/icon.svg
npx wrangler dev                      # in another terminal, then:
node scripts/render-guide-images.mjs  # article screenshots
```

`render-guide-images.mjs` draws the sample score with the app's OpenSheetMusicDisplay, reads it in the app, and takes the screenshots in English and Japanese. Run it again when the app's look changes.
画面が変わったら `render-guide-images.mjs` で記事の画面写真を撮り直します。

## Guide articles / ガイド記事

| Slug | Article |
|---|---|
| `guide` | How to use the app, with screenshots / 使い方ガイド |
| `soprano-recorder-fingering-chart` | Soprano recorder, Baroque and German / ソプラノリコーダーの運指表 |
| `alto-recorder-fingering-chart` | Alto recorder / アルトリコーダーの運指表 |
| `saxophone-fingering-chart` | Alto and tenor saxophone / サックスの運指表 |
| `transposing-for-saxophone` | Piano and vocal music for saxophone / サックス用に移調する方法 |
| `faq` | FAQ / よくある質問 |

The charts are made from `docs/fingerings.json` with the app's own drawing code (`scripts/pages/charts.mjs`); correct a fingering there, never in a page.
運指表は `docs/fingerings.json` とアプリの描画コードから作ります（`scripts/pages/charts.mjs`）。運指を直すときはデータのほうを直します。

Photo tips and fixing reading mistakes are linked to the Sheet Music Player articles (the same reading engine and editor) instead of being copied. Article changes go through a pull request and are read on the preview URL before merging (`docs/article-review.md`).
撮り方のコツと読み取りミスの直し方は、複製せずに Sheet Music Player の記事へリンクします。記事の変更は PR のプレビューで人が読んでからマージします（`docs/article-review.md`）。

## License / ライセンス

[GNU Affero General Public License v3](LICENSE) © 2026 ktkwmr — the same license as [homr](https://github.com/liebharc/homr), whose code runs in the app. The libraries the app includes and their licenses are listed in [`THIRD_PARTY_LICENSES.md`](public/sheetmusicfingerings/THIRD_PARTY_LICENSES.md).

アプリの中で動く [homr](https://github.com/liebharc/homr) に合わせ、[GNU AGPL v3](LICENSE) で公開しています。同梱しているライブラリとそのライセンスは [`THIRD_PARTY_LICENSES.md`](public/sheetmusicfingerings/THIRD_PARTY_LICENSES.md) にあります。
