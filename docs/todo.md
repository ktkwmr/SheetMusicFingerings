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
- 6・7 小節目：装飾音 2 つを 3 連符の 8分と読む。6 小節目は `fixPlainTriplets` が前後の 4分まで 3 連符にして合わせてしまう

## Note Namer 側に出す案
- 3 連符の直し 3 つ（`score-model.mjs`）と、装飾音に音名を付けない直し（`note-names.mjs`）。3 連符のほうは Sheet Music Player・Part Practice Player にも
- `index.html` の `track("nn_nosound", …)` は `track()` が前置き `nn_` を足すので、`nn_nn_nosound` として送られている（`docs/analytics.md` の名前と違う）。このリポジトリでは `track("nosound", …)` に直した。
