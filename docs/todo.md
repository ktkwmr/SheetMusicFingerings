# 残っている作業

仕様は `docs/handoff.md`。済んだものから消す。

## 運指の確認（公開のあとに、必要に応じて）
運指図は演奏できる人の確認がまだ（2026-12-30、ユーザーの判断で公開を先にした）。間違いが見つかったら `docs/fingerings.json` を直す。見る点は `docs/article-review.md` の「2026-12-30」の表。

## 関連アプリのリンク
`ktkwmr/webapp-baseline` の `related-apps.json` に、このアプリの 2 本（`noteflash`・`sheetmusicplayer`）と、このアプリへのリンク元（1 つ目をたどると全アプリを一周する決まり）を足す PR。`sheetmusicharmonizer` もまだ載っていない。

## 読み取りで残っている間違い（2026-12-25 の五重奏の画像、ソプラニーノの段）
- 4 小節目：3 連符の 8分 3 つをふつうの 8分と読み、`fixVoiceOverflow` が前の 8分休符を消す
- 6・7 小節目（画質が低いと 1〜3 小節目も）：装飾音 2 つを 3 連符の 8分と読む。6 小節目は `fixPlainTriplets` が前後の 4分まで 3 連符にして合わせてしまう

## 表示で残っていること
- 幅 390px で「ファ♯」のような長い音名が続く小節では、音符の間隔が不ぞろいになり、3 連符の中の休符が音符に重なる（五重奏の画像のアルトの段の 1〜6 小節目）

## ほかのアプリにも入れる直し
ほかのアプリにも当てはまる不具合はここに書きためておき、まとめてアプリごとに PR を出す（ユーザーの希望）。

2026-12-30 に 4 つのアプリの `main` を確かめた。
- 3 連符の直し（`plainLikeTriplets`・`dropWrongBrackets`・`wholeTriplets`・`buildXml` の「3」・`fixPartTimes`）は、2026-12-29 に 4 つとも入っていた。
- 装飾音の音名の重なりと計測名 `nn_nn_nosound`: https://github.com/ktkwmr/NoteNamer/pull/38
- 装飾音の音名の重なり: https://github.com/ktkwmr/SheetMusicHarmonizer/pull/17
- Part Practice Player・Sheet Music Player は音名がなく、計測名も正しいので、直すものはなかった。

いま、ほかに入れる直しはない。

逆に、ほかの 4 つにあってこのアプリにないもの（未対応）:
- `fixGraceTriplets`（装飾音 2 つを 3 連符の 8分と読んだときに装飾音に戻す）
- エンジン v5（斜めから撮った写真で、右手のあとに左手がつながる不具合の直し。Note Namer の `a5491e1`）
