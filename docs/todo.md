# 残っている作業

仕様は `docs/handoff.md`。済んだものから消す。

## 受け取り待ち（人間）
- `docs/fingerings.json`・`docs/prototype/fingering-draw.mjs`・`docs/img/`（引き継ぎ資料と同じフォルダのファイル）。セッションには資料の本文だけが届いた。運指は記憶で作らない決まりなので、**`fingerings.json` がないと PR 2 を始められない**。

## Note Namer から引き継いだまま、あとで直すもの
| もの | いつ |
|---|---|
| 見本「歓喜の歌」（`scripts/sample-score.mjs`、`sample/`）→ 4 楽器の音域に入る単旋律の曲 | PR 2 |
| description・OG・JSON-LD・画面の説明文・使い方（音名のアプリの説明のまま。冒頭の「開発中」も消す） | PR 2 |
| `fragments.mjs` → `parts.mjs` に一本化 | PR 3 |
| `guide`・`faq` の本文と画面写真、`about` の「内容」 | PR 6 |
| アイコン（`icons/`、`index.html`・`layout.mjs`・`404.html`・`og-image.html` に埋め込んだ同じ絵）と OG 画像 | PR 6 |
| 関連アプリへのリンク（`rel.*`）。定義は `ktkwmr/webapp-baseline` の `related-apps.json` | PR 6 |

## Note Namer 側に出す案
- `index.html` の `track("nn_nosound", …)` は `track()` が前置き `nn_` を足すので、`nn_nn_nosound` として送られている（`docs/analytics.md` の名前と違う）。このリポジトリでは `track("nosound", …)` に直した。
