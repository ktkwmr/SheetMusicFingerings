# Sheet Music Fingerings 引き継ぎ資料（Claude Code 向け）

2026-12-23 · ktkwmr

> 新しいリポジトリの `docs/handoff.md` として最初のコミットに入れる。同じフォルダの `fingerings.json`・`prototype/`・`img/` も一緒に入れる。

## 概要

楽譜を撮るか読み込むと、選んだ楽器の**運指図をすべての音符の下に付ける** Web アプリ。印刷・画像保存・共有ができる。

| 項目 | 値 |
|---|---|
| アプリ名 | Sheet Music Fingerings |
| リポジトリ / スラッグ | `ktkwmr/SheetMusicFingerings` / `sheetmusicfingerings` |
| URL | https://ktkwmr.com/sheetmusicfingerings/ （日本語 `/ja/`） |
| 日本語ページのタイトル | Sheet Music Fingerings｜楽譜の写真に運指を自動表示（リコーダー・サックス対応） |
| 言語 | en（既定）＋ ja |
| ライセンス | AGPL-3.0（homr を配信・実行するため） |
| 第1弾の楽器 | ソプラノリコーダー（バロック式・ジャーマン式）、アルトリコーダー（バロック式）、アルトサックス、テナーサックス |

**対象ユーザー**：小中学生と保護者、吹奏楽の初心者、趣味で始めた大人。

**作る理由**：直近2週間の訪問は `/notenamer/` 760＋`/notenamer/ja/` 470 で、`/sheetmusicplayer/` 640 を上回る。国は日本が最多（1.36k）。「楽譜を読めるようにする」需要が強い。

**やらないこと（第1弾）**：第1弾以外の楽器、マイクでの判定、滑らかな指の流れを考えた替え指の自動選択、アルティッシモ、トリル運指。

## 結論：Note Namer をベースに、Part Practice Player のパート分割を足す

| 使うもの | 元（確認したコミット） | 使い方 |
|---|---|---|
| アプリ全体（読み取り、表示、再生、編集、移調、印刷・PNG・共有、見本、記事の生成） | `ktkwmr/NoteNamer` main `0c5c461` | ファイルだけコピーして作り変える。韓国語（`ko`）は外す |
| `parts.mjs`、`tests/parts.test.mjs`、パート選択の画面（`#pickPanel`・`showPicker`） | `ktkwmr/PartPracticePlayer` main `de03f75` | 移植し、器楽モードを足す |
| 運指データ | `docs/fingerings.json` | 4 楽器分。そのまま使う |
| 運指図を楽譜に置く処理 | `docs/prototype/fingering-draw.mjs` | 動作確認済みの試作。下の「直す点」を反映して本実装にする |

- 着手時に両方の main が進んでいたら新しいほうを使い、コミット番号を CLAUDE.md に書く。
- `score-model.mjs` は両者で同じ処理（違いはコメントだけ。上のコミットで確認）。
- `parts.mjs` は `splitFragments`・`mergeFragments` も持つので、`fragments.mjs` は消して `parts.mjs` に一本化する。
- アプリ同士は依存させない。エンジンは URL で共用せず、アプリごとに持つ（既存の方針）。

## 機能要件（MVP）

1. **入力**：Note Namer と同じ（カメラ、画像、PDF、MusicXML、12 ファイルまで）。
2. **楽器を選ぶ**：初回は楽器のボタン 4 つ。選択は保存し、あとからいつでも変えられる。ソプラノリコーダーは「バロック式／ジャーマン式」も選ぶ。見分け方を一言添える（ジャーマン式はファが 0・1・2・3・4 だけ）。
3. **パートを選ぶ**：2 パート以上なら「どのパートを吹きますか？」を出す。1 パートなら出さない。
4. **楽譜の種類を選ぶ（サックスだけ）**：「サックス用の楽譜」「ピアノ・歌などの楽譜」。既定は前者。MusicXML に `<transpose>` があれば自動で決める。
5. **運指の表示**：音符の下に音名と運指図。タイの後ろの音と休符には付けない。
6. **音の詳細**：運指図か音符を押すと、大きい図、使う指の説明、替え指を出す。替え指を選ぶと、この楽譜の同じ音すべてに使う。
7. **単音化の案内**：和音などを省いたら「和音が◯か所あります。一番上の音の運指を表示中」と出し、「一番下の音」に切り替えられる。黙って省かない。
8. **音域外**：運指図の代わりに「!」を出し、件数と「1 オクターブ上げる／下げる」を案内する。
9. **そのほか**：再生とカーソル、テンポ、編集、移調、印刷（A4）、PNG、共有、最近の楽譜は Note Namer のまま残す。
10. **最初の画面**：エンジンを読み込まずに、見本を運指付きで表示する。

### 見本の注意

Note Namer の見本（歓喜の歌）は**使えない**。大譜表で、音域が G2〜G4 と低く、音域外が多く出る。単旋律のパブリックドメイン曲（きらきら星など）を新しく作り、4 楽器すべてで音域に入る高さにする。ソプラノ・アルトリコーダーの共通音域は記譜 F4〜D6、サックスも同じ範囲を出せる。

## 処理の流れ

```
楽譜認識（omr-worker.mjs。変更なし）
 → score-model.mjs の補正（変更なし）
 → splitParts(xml, { mode: "instrument", fromOmr, lang })
 → state.xml に保存（分割後。単音化・移調の前）
 → パートを選ぶ → monophonic()
 → 楽器への移調 → 利用者の移調
 → 音域の判定
 → 運指の表示・印刷・PNG・再生
```

`state` に足す値：`instrument`、`system`（`baroque`・`german`・`standard`）、`mine`、`scoreFor`（`instrument`・`concert`）、`chordPick`（`top`・`bottom`）、`altChoice`（MIDI → 替え指の番号）。`validScore` で検証し、`state.xml` は書き換えない。

### 1. `splitParts` の器楽モード

`opts.mode === "instrument"` のときだけ動作を変える。省略時は Part Practice Player と同じ結果にする（既存テストをそのまま通す）。

| いまの動作 | 器楽モード |
|---|---|
| 読み取り結果で、テノールと推定したト音記号のパートを 1 オクターブ下げる | しない（運指が変わるため） |
| 歌のパートの大きな跳躍を `fixOctaveSlips` で直す | しない（器楽では正しい跳躍がある） |
| 歌などと一緒の大譜表は「伴奏」1 パート | 「ピアノ（右手）」「ピアノ（左手）」に分ける |
| 名前が読めないと音域から「ソプラノ」などを付ける | 「パート 1」「上の段」「下の段」など。楽譜から読めた名前は使う |

`fixLineStartOctaves` などの `score-model.mjs` の補正はそのまま使う。器楽の楽譜で本来の跳躍を壊した例が見つかったら、そのときに外すか判断する。

参考（付属の楽譜 6 点で実測）：讃美歌型と SATB の各声部には和音が残らない。`fixtures/piano.musicxml` は「ソプラノ・テノール・バス」と名付けられ、バスに和音が 1 か所残る。`satb-piano` の「伴奏」は 18 か所すべて和音。和音の「残り全部」が下のパートに入るため、分割だけでは単音にならない。

### 2. `monophonic(notes, pick)`（新規 `monophonic.mjs`、DOM に依存しない）

- 同時に始まる音は、`top` なら最高音、`bottom` なら最低音を残す。
- 音が伸びている間に別の音が始まるとき（`top` の場合）：新しい音が高ければ前の音をそこで切る。低ければ新しい音を捨てる。`bottom` は逆。
- 隣り合う音（前の音の終わり＝次の音の始まり）は重なりとみなさない。
- 戻り値は `{ notes, dropped, chordCount }`。`dropped` を件数の案内に使う。
- 変化がなければ元の XML を保つ。変化があるときだけ `buildXml` で書き直す（歌詞・スラーなどは消える）。
- 省いた音をグレーで残す表示は後続。MVP は件数の案内だけでよい。

### 3. 楽器への移調

`fingerings.json` のキーは**記譜音**の MIDI 番号（C4＝60）。

| 楽器 | 実音−記譜音 `soundingOffset` | 実音の楽譜を移す量 `fromConcert` |
|---|---|---|
| ソプラノリコーダー | +12 | 0 |
| アルトリコーダー | 0 | 0 |
| アルトサックス | −9 | +9 |
| テナーサックス | −14 | +14 |

- 「楽器用の楽譜」は移さない。「ピアノ・歌などの楽譜」は `fromConcert` だけ移す。
- MusicXML に `<transpose>` があれば、移す量は `chromatic + 12 × octave-change + fromConcert`（例：アルトサックス譜をアルトサックスで吹くと −9 + 9 = 0）。利用者の選択より優先し、画面に「移調情報を使いました」と出す。いまの `score-model.mjs` は `<transpose>` を見ていない。処理後は要素を消す。
- MusicXML の `<clef-octave-change>` が 1（ソプラノリコーダー譜に多い、上に 8 の付いたト音記号）のとき、`<pitch>` は実音なので 12 下げて記譜音に直し、記号も普通のト音記号にする。画像の読み取りでは homr がこの 8 を読まないので何もしない。
- 移調後はト音記号にそろえる。`transposeXml` は音部記号を変えない。
- **Note Namer の `state.transpose` は ±12 に制限される**。テナーサックスの +14 は別の値として持ち、`transposeXml(xml, 楽器の移調 + 利用者の移調)` と合算して呼ぶ。
- 再生は実音（記譜音＋`soundingOffset`）で鳴らす。編集画面は表示と同じ高さにする。

### 4. 運指図の描画

**Note Namer の音名と同じく、歌詞（`<lyric>`）で場所を確保する。** 1 行目に音名、2 行目に目印（`Q000`〜）、3〜4 行目に空白を入れ、`osmd.render()` のあとで目印の `<text>` を SVG の図に置き換える。OSMD が間隔を決めるので、段の重なりを自分で計算しなくてよい。

試作の結果（Chromium、リポジトリ内の OSMD）：

| 条件 | 音符 | 描けた図 | 図の重なり | 図の大きさ |
|---|---|---|---|---|
| 8分音符・半音階、サックス、幅 820px | 40 | 40 | 0 | 21×83px |
| 16分音符・半音階、アルトリコーダー、幅 820px | 32 | 32 | 0 | 24×84px |
| 16分音符・半音階、アルトリコーダー、幅 375px | 32 | 32 | **4** | 15×54px |

`img/prototype-sax.png`・`img/prototype-dense-phone.png` が実際の画面。

**試作から直す点**

1. 図が音符より少し右にずれる。符頭の中心にそろえる。
2. 幅 375px では図が小さい。スマホは 1 小節〜2 小節ずつ大きく描く（拡大率の下限を上げる）。目安は図の高さ 80px 以上。
3. スマホの 16分音符で図と音名が重なる。小節の最小幅を広げるか、目印の幅を増やす。
4. サックスの補助キーを文字だけで示すと区別できない（低音の B♭ とサイド B♭、パーム D など）。**位置で描き分ける**：左＝オクターブとパーム、右＝サイド、左手小指（G♯・低音 C♯/B/B♭）は区切り線の横、右手小指（E♭・C）は一番下。
5. 目印は 999 音まで。長い曲では桁を増やす。
6. 音名は図の中心にそろえる。

見た目の完成イメージは `img/mock-soprano-recorder.png` と `img/mock-alto-sax.png`。ただし mock のサックス図には補助キーがない。

- 図は `diagram(kind, fingering, color)` の 1 関数で作り、楽譜・詳細・運指表の記事・印刷で共有する。
- 色だけで伝えない（塗り＝押す、白＝離す、半分＝半開）。`<title>` か `aria-label` に「ファ、左手 1・2・3、右手 1」のような説明を付ける。
- 印刷・PNG（`export-pages.mjs`）でも、描いたあとに同じ置き換えをする。SVG を文字列にする**前**に行う。
- MusicXML の保存には目印を入れない。音名だけを歌詞に入れる。

## 運指データ（`docs/fingerings.json`）

- `charts`：`recorder-c-baroque`・`recorder-c-german`・`recorder-f-baroque`（各 27 音）と `sax`（33 音）。`instruments` が楽器と表を結ぶ。
- リコーダー：`holes` の 0 は親指、1〜7 は指穴。値は `closed`・`half`（二つ穴の片方だけ）・`pinch`（親指をわずかにあける。サミング）。書いていない穴はあける。`bell: "closed"` は足部管の先をふさぐ。
- サックス：`keys` にあるキーを押す。

| 種類 | キー |
|---|---|
| 主キー | `L1` `L2` `L3` `R1` `R2` `R3` `octave` |
| 左手小指 | `Gs` `lowCs` `lowB` `lowBb` |
| 右手小指 | `Eb` `lowC` |
| 右手サイド | `sideBb` `sideC` `highE` `sideFs` `highFs` |
| 左手パームほか | `palmD` `palmEb` `palmF` `frontF` `bis` |

- 高い F♯（MIDI 90）は専用キーのある楽器だけ。`optionalHigh` として持ち、既定では「お使いの楽器に高い F♯ キーがある場合」と注記する。

**確認の状況**

| 表 | 照合した資料 | 状態 |
|---|---|---|
| リコーダー 3 種 | ヤマハ「楽器解体全書」の運指表 PDF（[バロック](https://www.yamaha.com/ja/musical_instrument_guide/common/images/recorder/fingering_baroque.pdf)・[ジャーマン](https://www.yamaha.com/ja/musical_instrument_guide/common/images/recorder/fingering_german.pdf)・[アルト](https://www.yamaha.com/ja/musical_instrument_guide/common/images/recorder/fingering_alto.pdf)） | 全音を図から目で読み取った |
| サックス | [MuseScore の運指表](https://musescore.com/articles/materials/saxophone/saxophone-fingering-chart) | 要約を通して照合。原本の表との 1 音ずつの確認は**未実施** |

- 演奏者による確認は**未実施**。公開前に人間が確かめる。
- 高音は資料や楽器で違う。例：ソプラノの C♯6 は、ヤマハの図ではベルをふさぐ印がないが、ふさぐとする資料（tonalics.com）もある。
- 資料の図や文章は写さない。図は自作する。

## 記事と広告

**既存の方針を守る**：AdSense はアプリの画面だけで読み込み、形式は自動広告のアンカーだけ。記事には入れない。ドメイン内の似たページは AdSense の「有用性の低いコンテンツ」の一因とされている（いずれも NoteNamer の CLAUDE.md）。

そのため、**「音ごとに 1 ページ」の大量生成はしない**。以前の案の約 300 ページは取り下げる。運指表は次の 3 ページにまとめ、音はページ内の `#` で開く。

| スラッグ | 内容 |
|---|---|
| `soprano-recorder-fingering-chart` | 全 27 音。バロック式とジャーマン式の切り替えと見分け方 |
| `alto-recorder-fingering-chart` | 全 27 音。ソプラノとの違い |
| `saxophone-fingering-chart` | 全 33 音。アルトとテナーは運指が同じなので 1 ページ。実音の対応表と替え指 |
| `transposing-for-saxophone` | ピアノ・歌の楽譜をサックス用に移す方法 |
| `guide`・`faq`・`about`・`privacy` | 既存アプリと同じ構成 |

- 表は `fingerings.json` から生成し、手で書かない。
- 各ページに固有の説明（つまずきやすい音、使い分け）を入れ、人間が確認してから公開する。
- `photo-tips`・`fix-errors` は複製せず、Sheet Music Player の記事へリンクする。

**人間が決めること**：運指表の記事に広告を載せるか。載せるなら既存の「記事に広告を入れない」方針の変更になるので、公開後の表示回数と AdSense の状態を見て決める。

## テストと受け入れ基準

### 自動テスト

- `fingerings.test.mjs`：音の抜けがない、`range` と一致する、キーと穴の名前が正しい。代表音（ソプラノ F4 のバロック `0123467`／ジャーマン `01234`、アルト F4 `01234567`、サックス D5＝`octave`＋6 キー）。
- `monophonic.test.mjs`：和音、伸ばした音との重なり、隣り合う音、`top`／`bottom`、変化なし。
- `parts.test.mjs`：既存分に加え、器楽モードの 4 項目。
- 移調：C4 の実音がアルトサックスで A4、テナーサックスで D5。アルトサックス譜の `<transpose>` は移調 0。8 付きト音記号の C5 が記譜 C4。
- Playwright（375px・820px）：音符の数と図の数が同じ、図が重ならない、横にはみ出さない。印刷と PNG にも図が出る。

### 受け入れ基準

- [ ] iPhone の Safari で、撮影から運指の表示までメモリ不足にならずに通る
- [ ] 最初の画面で、エンジンなしに見本の運指が出る
- [ ] 4 楽器とジャーマン式を切り替えると、図・音域外の印・再生の高さが変わる
- [ ] ピアノ譜で右手を選ぶと単音になり、省いた和音の件数が出る
- [ ] ピアノ・歌の楽譜をテナーサックス用にすると、長 9 度上に書かれ、元と同じ高さで鳴る
- [ ] 音域外の音に「!」と件数が出て、オクターブの移動で直せる
- [ ] スマホ幅で運指図が読める大きさで、重ならない
- [ ] 編集・移調のあと、運指が新しい音に合う
- [ ] A4 印刷・PNG・共有に運指図が入る
- [ ] `npm test` と、`build-ja.mjs`・`build-pages.mjs`・`build-engine.py` の `--check` が通る
- [ ] 楽譜がサーバーに送られない

## 作業手順

1 PR に 1 つの目的。各 PR は Cloudflare のプレビューで確かめてから squash マージする。

0. **人間**：空の公開リポジトリ `ktkwmr/SheetMusicFingerings` を作り、NoteNamer・PartPracticePlayer・webapp-baseline・ktkwmr.com と一緒にセッションへ追加する。
1. **PR 1：コピーと改名**。スラッグ、Worker 名と Route、キャッシュ名、`localStorage`・IndexedDB のキー、manifest、計測イベント名、文言、README、CLAUDE.md を置き換える。韓国語を外す。読み取り→表示→再生が通ることを確かめる。
2. **PR 2：運指の表示**。`fingerings.json`、描画、楽器の選択、新しい見本。「試作から直す点」を反映し、4 楽器の 375px と 820px の画面写真を PR に付けて人間に見てもらう。
3. **PR 3：パートと単音化**。`parts.mjs` の移植、器楽モード、`monophonic.mjs`、選択画面と案内。
4. **PR 4：移調と音域**。楽譜の種類、`<transpose>`、8 付きの音部記号、音域外、実音での再生。
5. **PR 5：詳細と替え指、印刷・PNG・共有**。
6. **PR 6：記事、アイコン、OG 画像**。運指の内容は人間が確認する。
7. **公開**：`ktkwmr/ktkwmr.com` の `scripts/pages/home.mjs`（`APPS`・`ICON`）と `public/robots.txt` を直す PR。人間が Search Console に sitemap を送る。
8. **公開後**：Note Namer の結果画面に「運指も表示」のリンクを置く PR。4 週間後に、リンクのクリック率と検索の表示回数を見て第2弾（トランペットなど）を決める。

## 未確認のこと

- `webapp-baseline` は非公開のため、この資料を作るときに読んでいない。食い違うときはベースラインを優先し、違いを報告する。
- 描画の試作は PC の Chromium だけで確認した。iPhone の Safari、実際の写真の読み取り、A4 印刷・PNG は未確認。
- 装飾音符・連符・繰り返しを含む楽譜での単音化は未確認。
- アプリ名の商標は未確認。

## Claude Code への指示文（そのまま貼る）

```markdown
ktkwmr.com の新しいアプリ「Sheet Music Fingerings」（楽譜を撮ると、リコーダー・サックスの運指図をすべての音符の下に付ける Web アプリ）を作ります。
仕様は docs/handoff.md にあります。最初に全部読み、NoteNamer と PartPracticePlayer の CLAUDE.md も読んでください。

- ktkwmr/NoteNamer の main をコピーして作り変え、パート分割は ktkwmr/PartPracticePlayer の parts.mjs を移植します。両方の CLAUDE.md のルール（エンジンのバージョン、iPhone のメモリ対策、生成ファイルを手で直さない、COOP/COEP を使わない、など）を守ってください。
- 共通項目は ktkwmr/webapp-baseline の WEBAPP_BASELINE.md に従います。ライセンスは AGPL-3.0 です。
- 運指は docs/fingerings.json を使い、記憶で書き足したり直したりしないでください。間違いに気づいたら、根拠の資料を添えて報告してください。
- docs/prototype/fingering-draw.mjs は試作です。「試作から直す点」を反映して作り直してください。
- PR 1 から始め、PR ごとに止まって確認を求めてください。
- 確かめられなかったことは「未確認」と書き、確認手順を教えてください。
```
