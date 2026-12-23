#!/usr/bin/env node
// Generates the Japanese and Korean pages (public/notenamer/ja/index.html, ko/index.html)
// from public/notenamer/index.html, so only index.html is edited by hand.
//
// - <head>: lang, title, description, canonical, Open Graph, and JSON-LD are
//   replaced with the versions below. <base href="/notenamer/">
//   is added so relative URLs (icons, manifest, sw.js, THIRD_PARTY_LICENSES.md)
//   still point to the files in public/notenamer/.
// - <body>: the text of data-i18n / data-i18n-html / data-i18n-attr elements
//   is replaced with the strings of that language from the I18N object in index.html,
//   so search engines see the page's own language without running JavaScript.
// - <html data-page-lang="ja"> (or "ko") makes the app show that language regardless of the
//   browser language (?lang=en still switches to English).
//
// Every replacement must match exactly once; otherwise the script fails, so a
// change in index.html that breaks it is noticed instead of silently ignored.
// Every language in I18N must have the same keys as I18N.en.
//
// Usage: node scripts/build-ja.mjs [--check]
//   --check  do not write; exit 1 if a generated page is out of date.
// Runs automatically before `wrangler deploy` / `wrangler dev` (build.command in wrangler.jsonc).

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SRC = fileURLToPath(new URL("../public/notenamer/index.html", import.meta.url));
const CHECK = process.argv.includes("--check");

const BASE_URL = "https://ktkwmr.com/notenamer/";
const OG_LOCALE = { en: "en_US", ja: "ja_JP", ko: "ko_KR" };

// The text for search results and social media shares, for each generated page
const PAGES = {
  ja: {
    TITLE: "Note Namer – 楽譜にドレミを振る無料アプリ（写真・PDFから音名付きの楽譜）",
    DESCRIPTION: "楽譜を写真に撮ると、すべての音符の下にドレミ（音名）を書いた楽譜を作る無料のWebアプリ。調号や臨時記号の♯・♭も反映し、C D E・Do Re Mi・도레미などの書き方も選べます。印刷・保存・共有ができます。読み取り（楽譜認識）はブラウザの中で行うので、楽譜はアップロードされません。登録不要。",
    OG_DESCRIPTION: "楽譜を撮るだけで、すべての音符にドレミを振った楽譜に。♯・♭も正しく反映し、印刷・保存・共有できます。無料・登録不要、楽譜は端末の外に出ません。",
    OG_IMAGE_ALT: "Note Namer：すべての音符の下に音名を書いた楽譜",
    LD_DESCRIPTION: "楽譜の写真・画像・PDFを光学楽譜認識で読み取り、すべての音符の下に音名（ドレミ・C D E・도레미など）を書いて印刷・共有できるWebアプリ。",
  },
  ko: {
    TITLE: "Note Namer – 악보에 계이름(도레미) 달기 무료 앱 (사진·PDF로 계이름 악보 만들기)",
    DESCRIPTION: "악보를 사진으로 찍으면 모든 음표 아래에 계이름(도레미)을 적은 악보를 만들어 주는 무료 웹 앱. 조표와 임시표의 ♯·♭도 반영하고, C D E·Do Re Mi 등 다른 표기도 고를 수 있습니다. 인쇄·저장·공유할 수 있습니다. 악보 인식은 브라우저 안에서 하므로 악보가 업로드되지 않습니다. 회원 가입 없음.",
    OG_DESCRIPTION: "악보를 찍기만 하면 모든 음표에 도레미를 단 악보로. ♯·♭도 정확히 반영하고 인쇄·저장·공유할 수 있습니다. 무료, 가입 없음, 악보는 기기 밖으로 나가지 않습니다.",
    OG_IMAGE_ALT: "Note Namer: 모든 음표 아래에 계이름을 적은 악보",
    LD_DESCRIPTION: "악보 사진·이미지·PDF를 광학 악보 인식으로 읽고, 모든 음표 아래에 계이름(도레미·C D E 등)을 적어 인쇄·공유할 수 있는 웹 앱.",
  },
};

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Windows checkouts may have CRLF line endings (Git's core.autocrlf); the patterns below expect LF
const toLf = (s) => s.replace(/\r\n/g, "\n");
const src = toLf(await readFile(SRC, "utf8"));
const headEnd = src.indexOf("</head>");
if (headEnd < 0) throw new Error("</head> not found in index.html");

// Read the I18N object literal from the app script
const m = src.match(/const I18N = (\{[\s\S]*?\n {6}\});/);
if (!m) throw new Error("I18N object not found in index.html");
const I18N = vm.runInNewContext("(" + m[1] + ")");
const enKeys = Object.keys(I18N.en);
for (const l of Object.keys(I18N)) {
  const keys = Object.keys(I18N[l]);
  const missing = enKeys.filter((k) => !keys.includes(k));
  const extra = keys.filter((k) => !enKeys.includes(k));
  if (missing.length || extra.length) throw new Error(`I18N.${l}: missing ${JSON.stringify(missing)}, not in I18N.en ${JSON.stringify(extra)}`);
}
for (const l of Object.keys(PAGES)) if (!I18N[l]) throw new Error(`I18N.${l} is missing`);

function build(lang, P) {
  const url = BASE_URL + lang + "/";
  // <head> only: the scripts in <body> also contain tags like <title>
  let head = src.slice(0, headEnd);
  function replaceOnce(pattern, replacement, label) {
    const count = (head.match(new RegExp(pattern.source, "g")) || []).length;
    if (count !== 1) throw new Error(`${label}: expected 1 match in the <head> of index.html, found ${count}`);
    head = head.replace(pattern, replacement);
  }

  // ---------- <head> ----------
  replaceOnce(/<html lang="en">/, `<html lang="${lang}" data-page-lang="${lang}">`, "html lang");
  replaceOnce(/(<meta charset="UTF-8" \/>\n)/, '$1  <base href="/notenamer/" />\n', "base");
  replaceOnce(/<title>[^<]*<\/title>/, `<title>${escapeText(P.TITLE)}</title>`, "title");
  replaceOnce(/(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(P.DESCRIPTION)}$2`, "description");
  replaceOnce(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, "canonical");
  replaceOnce(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(P.TITLE)}$2`, "og:title");
  replaceOnce(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(P.OG_DESCRIPTION)}$2`, "og:description");
  // og:locale and its alternates: this page's locale first, then the others
  const others = Object.keys(OG_LOCALE).filter((l) => l !== lang);
  replaceOnce(
    /<meta property="og:locale" content="[^"]*" \/>\n(?: {2}<meta property="og:locale:alternate" content="[^"]*" \/>\n)+/,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />\n` +
      others.map((l) => `  <meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />\n`).join(""),
    "og:locale"
  );
  replaceOnce(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, "og:url");
  replaceOnce(/(<meta property="og:image:alt" content=")[^"]*(")/, `$1${escapeAttr(P.OG_IMAGE_ALT)}$2`, "og:image:alt");
  replaceOnce(/("url": ")https:\/\/ktkwmr\.com\/notenamer\/(")/, `$1${url}$2`, "JSON-LD url");
  replaceOnce(/("description": ")[^"]*(")/, `$1${P.LD_DESCRIPTION}$2`, "JSON-LD description");
  replaceOnce(/"inLanguage": "en"/, `"inLanguage": "${lang}"`, "JSON-LD inLanguage");

  let html = head + src.slice(headEnd);

  // ---------- <body> ----------
  const str = (key) => {
    if (!(key in I18N[lang])) throw new Error(`I18N.${lang} has no key "${key}"`);
    return I18N[lang][key];
  };

  // Only the app markup is translated (not the script, which also contains these attribute names)
  const bodyStart = html.indexOf("<body>");
  const scriptStart = html.indexOf("<script>", bodyStart);
  let body = html.slice(bodyStart, scriptStart);
  const expected = (body.match(/\sdata-i18n(?:-html|-attr)?="/g) || []).length;
  let done = 0;

  // data-i18n: plain text content
  body = body.replace(/(<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (all, open, tag, key, text, close) => {
    done++;
    return open + escapeText(str(key)) + close;
  });
  // data-i18n-html: fixed HTML content (ends at the first closing tag of the same name)
  body = body.replace(/(<(\w+)\b[^>]*\sdata-i18n-html="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (all, open, tag, key, inner, close) => {
    done++;
    return open + str(key) + close;
  });
  // data-i18n-attr: attribute values ("attr:key;attr:key")
  body = body.replace(/<\w+\b[^>]*\sdata-i18n-attr="([^"]+)"[^>]*>/g, (tag, spec) => {
    done++;
    for (const pair of spec.split(";")) {
      const [attr, key] = pair.split(":");
      const re = new RegExp(`(\\s${attr}=")[^"]*(")`);
      if (!re.test(tag)) throw new Error(`data-i18n-attr: ${attr}="…" not found in ${tag}`);
      tag = tag.replace(re, `$1${escapeAttr(str(key))}$2`);
    }
    return tag;
  });
  if (done !== expected) throw new Error(`Translated ${done} of ${expected} data-i18n elements; check the markup in index.html`);
  html = html.slice(0, bodyStart) + body + html.slice(scriptStart);

  return html.replace(/^<!DOCTYPE html>\n/, "<!DOCTYPE html>\n<!-- Generated from ../index.html by scripts/build-ja.mjs. Do not edit. -->\n");
}

// ---------- write ----------
let stale = 0;
for (const [lang, P] of Object.entries(PAGES)) {
  const out = fileURLToPath(new URL(`../public/notenamer/${lang}/index.html`, import.meta.url));
  const html = build(lang, P);
  let current = null;
  try { current = toLf(await readFile(out, "utf8")); } catch {}
  if (current === html) {
    console.log(`${lang}/index.html is up to date.`);
  } else if (CHECK) {
    console.error(`${lang}/index.html is out of date. Run: node scripts/build-ja.mjs`);
    stale++;
  } else {
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html);
    console.log("Wrote " + out);
  }
}
if (stale) process.exit(1);
