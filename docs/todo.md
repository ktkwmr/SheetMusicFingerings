# 残っている作業

仕様は `docs/handoff.md`。済んだものから消す。

## Note Namer から引き継いだまま、あとで直すもの
| もの | いつ |
|---|---|
| `guide`・`faq` の本文と画面写真、`about` の「内容」 | PR 6 |
| アイコン（`icons/`、`index.html`・`layout.mjs`・`404.html`・`og-image.html` に埋め込んだ同じ絵）と OG 画像 | PR 6 |
| 関連アプリへのリンク（`rel.*`）。定義は `ktkwmr/webapp-baseline` の `related-apps.json` | PR 6 |

## PR 2（パート選択・単音化・音域外の案内を含む）で残したもの
| もの | いつ |
|---|---|
| 実音での再生（いまは記譜音で鳴る） | PR 4 |
| 印刷・画像・共有に運指図を入れる（いまは音名だけ）。済んだら画面の説明の「開発中」も消す | PR 5 |
| `guide`・`faq` に残る「見本は歓喜の歌」の説明 | PR 6 |

## 読み取りで残っている間違い（2026-12-25 の五重奏の画像、ソプラニーノの段）
- 4 小節目：3 連符の 8分 3 つをふつうの 8分と読み、`fixVoiceOverflow` が前の 8分休符を消す
- 6・7 小節目（画質が低いと 1〜3 小節目も）：装飾音 2 つを 3 連符の 8分と読む。6 小節目は `fixPlainTriplets` が前後の 4分まで 3 連符にして合わせてしまう

## 表示で残っていること
- 幅 390px で「ファ♯」のような長い音名が続く小節では、音符の間隔が不ぞろいになり、3 連符の中の休符が音符に重なる（五重奏の画像のアルトの段の 1〜6 小節目）

## ほかのアプリにも入れる直し（公開が終わってから、まとめて）
ユーザーの希望（2026-12-25）: ほかのアプリにも当てはまる不具合はここに書きためておき、**このアプリの公開が終わったら**、アプリごとに PR を出してまとめて入れる。公開前には出さない。

| 直し | 直した場所（このリポジトリ） | Note Namer | Part Practice Player | Sheet Music Player・Harmonizer |
|---|---|---|---|---|
| 3 連符の最初の 8分をふつうの 8分と読んだときに直す（`plainLikeTriplets`） | `score-model.mjs` `fixPlainTriplets` | 必要 | 必要 | 要確認 |
| 3 連符の括弧の区切りが違うときに付け直す（`dropWrongBrackets`） | `score-model.mjs` `addTupletBrackets` | 必要 | 必要 | 要確認 |
| 楽譜を作り直すと「3」が全部消える（編集のあと。Part Practice Player はパート分割のあとも） | `score-model.mjs` `buildXml` の最後 | 必要 | 必要 | 要確認 |
| 小節の 3 連符を全部ふつうの音符と読んだときに直す（`wholeTriplets`） | `score-model.mjs` `fixPlainTriplets` | 必要 | 必要 | 要確認 |
| 1 つのパートだけ拍子を読み違えたときに、ほかのパートに合わせる（`fixPartTimes`） | `score-model.mjs`、`index.html` の直しの順番 | 必要 | 必要 | 要確認 |
| 装飾音の音名が、すぐ後ろの音の場所に書かれる | `note-names.mjs` `addNoteNames` | 必要 | なし（音名がない） | 要確認 |
| 計測イベントが `nn_nn_nosound` として送られる（`track()` が `nn_` を足すのに、名前にも `nn_` がある） | `index.html` `track("nosound", …)` | 必要 | なし（`track()` が前置きを足さない） | 要確認 |

- 「必要」は、Note Namer `0c5c461`・Part Practice Player `de03f75` のコードを見て判断した（画面では未確認）。「要確認」はコードを見ていない。入れる前に、それぞれの最新の `main` で確かめる。
- テスト（`tests/score-model.test.mjs`・`tests/note-names.test.mjs` に足した分）も一緒に移す。
