# 残っている作業

仕様は `docs/handoff.md`。済んだものから消す。

## Note Namer から引き継いだまま、あとで直すもの
| もの | いつ |
|---|---|
| `fragments.mjs` → `parts.mjs` に一本化 | PR 3 |
| `guide`・`faq` の本文と画面写真、`about` の「内容」 | PR 6 |
| アイコン（`icons/`、`index.html`・`layout.mjs`・`404.html`・`og-image.html` に埋め込んだ同じ絵）と OG 画像 | PR 6 |
| 関連アプリへのリンク（`rel.*`）。定義は `ktkwmr/webapp-baseline` の `related-apps.json` | PR 6 |

## PR 2 で残したもの
| もの | いつ |
|---|---|
| 和音・複数の声部の単音化（いまは和音の一番上の音だけ。大譜表は両方の段に図が付く） | PR 3 |
| 音域外の件数とオクターブ移動の案内（いまは「!」と一言だけ）、実音での再生（いまは記譜音で鳴る） | PR 4 |
| 印刷・画像・共有に運指図を入れる（いまは音名だけ）。済んだら画面の説明の「開発中」も消す | PR 5 |
| `guide`・`faq` に残る「見本は歓喜の歌」の説明 | PR 6 |

## Note Namer 側に出す案
- `index.html` の `track("nn_nosound", …)` は `track()` が前置き `nn_` を足すので、`nn_nn_nosound` として送られている（`docs/analytics.md` の名前と違う）。このリポジトリでは `track("nosound", …)` に直した。
