#!/usr/bin/env node
// Makes the pictures used by the guide article (scripts/pages/guide.mjs):
//   public/sheetmusicfingerings/guide/img/*.webp   screenshots of the app (en / ja) and a printed page
//
// The sample score is "Ode to Joy" (Beethoven, public domain, scripts/sample-score.mjs), drawn with the app's own
// copy of OpenSheetMusicDisplay, then read by the app like a user's photo.
//
// Requires Playwright (see scripts/render-og-image.mjs) and the app running with its headers:
//   npx wrangler dev            (in another terminal)
//   node scripts/render-guide-images.mjs [--base http://127.0.0.1:8787] [--lang en,ja]
// Each run uses a new browser profile (no cached engine or Tesseract data). Reading takes about a minute
// per language. Run it again when the app's look changes.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { JSDOM } from "jsdom";

const require = createRequire(import.meta.url);
const { chromium } = await import("playwright").catch(() => import("playwright-core")).catch(() => require("playwright"));

const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def; };
const BASE = arg("--base", "http://127.0.0.1:8787").replace(/\/$/, "") + "/sheetmusicfingerings/";
const LANGS = arg("--lang", "en,ja").split(",");
// For each language: the page, the default note names, the sample's file name, and the status texts to wait for
const L10N = {
  en: { path: "?lang=en", system: "letter", base: "ode-to-joy", missing: "ode-to-joy-missing-note" },
  ja: { path: "ja/", system: "katakana", base: "歓喜の歌", missing: "歓喜の歌（4小節目に抜け）" },
};
const IMG = fileURLToPath(new URL("../public/sheetmusicfingerings/guide/img/", import.meta.url));
mkdirSync(IMG, { recursive: true });

// ---------- The sample score: Ode to Joy (scripts/sample-score.mjs) ----------
import { sampleXml } from "./sample-score.mjs";

// ---------- Comparing a reading with the original ----------
const { window } = new JSDOM("");
globalThis.DOMParser = window.DOMParser;
globalThis.XMLSerializer = window.XMLSerializer;
const SM = await import("../public/sheetmusicfingerings/score-model.mjs");

// Notes in reading order for each staff: "pitch/length"; chords sorted low to high
function sequence(model, track) {
  return model.notes.filter((n) => n.track === track).sort((a, b) => a.start - b.start || a.midi - b.midi).map((n) => n.midi + "/" + n.dur);
}
function lcs(a, b) {
  const row = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let prev = 0;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(row[j], row[j - 1]);
      prev = tmp;
    }
  }
  return row[b.length];
}
// Share of the original notes read with the right pitch and length, in the right order
// (extra notes count against it: matched / larger of the two counts)
function compare(originalXml, readXml) {
  const a = SM.parseScore(originalXml), b = SM.parseScore(readXml);
  let matched = 0, total = 0;
  for (let t = 0; t < a.tracks.length; t++) {
    const sa = sequence(a, t), sb = t < b.tracks.length ? sequence(b, t) : [];
    matched += lcs(sa, sb);
    total += Math.max(sa.length, sb.length);
  }
  return { notes: b.notes.length, originalNotes: a.notes.length, measures: b.measures.length, flagged: b.measures.filter((m) => m.flagged).length, match: Math.round((matched / total) * 1000) / 10 };
}

// ---------- Browser helpers ----------
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });

async function webp(page, pngBuffer, file, { width = 0, quality = 0.86 } = {}) {
  const data = await page.evaluate(async ({ b64, width, quality }) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const w = width || img.naturalWidth, h = Math.round(img.naturalHeight * w / img.naturalWidth);
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, w, h);
    return c.toDataURL("image/webp", quality).split(",")[1];
  }, { b64: pngBuffer.toString("base64"), width, quality });
  writeFileSync(IMG + file, Buffer.from(data, "base64"));
  console.log("Wrote public/sheetmusicfingerings/guide/img/" + file);
}

// The sample score as an A4-shaped page (1240 × 1754 px, about 150 dpi), PNG
async function renderSheet(page, xml) {
  await page.route(BASE + "__sheet", (r) => r.fulfill({ contentType: "text/html", body: `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff"><div id="s" style="width:1240px;height:1754px;padding:90px 80px;box-sizing:border-box;background:#fff"></div><script src="vendor/opensheetmusicdisplay.min.js"></script></body>` }));
  await page.goto(BASE + "__sheet");
  await page.evaluate(async (xml) => {
    const o = new opensheetmusicdisplay.OpenSheetMusicDisplay(document.getElementById("s"), { autoResize: false, backend: "canvas", drawTitle: true, drawComposer: true, drawPartNames: false });
    await o.load(xml); o.zoom = 1.15; o.render();
  }, xml);
  return page.locator("#s").screenshot();
}

// Photo-like variants of the page, made with a canvas. Each returns a JPEG (like a phone photo).
// They run in the __sheet page: the app's CSP does not allow new Function()
const VARIANTS = {
  // A flat scan, straight on
  clean: "",
  // The phone held at an angle: the page is tilted by 10 degrees
  tilt: `g.fillStyle = "#6b6b6b"; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(10 * Math.PI / 180); g.scale(0.85, 0.85); g.drawImage(img, -w / 2, -h / 2);`,

};
async function makeVariant(page, png, name) {
  const b64 = await page.evaluate(async ({ b64, code }) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const w = img.naturalWidth, h = img.naturalHeight;
    let W = w, H = h;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    if (code) new Function("g", "img", "w", "h", "c", "W", "H", code)(g, img, w, h, c, W, H);
    else g.drawImage(img, 0, 0);
    return c.toDataURL("image/jpeg", 0.9).split(",")[1];
  }, { b64: png.toString("base64"), code: VARIANTS[name] });
  return Buffer.from(b64, "base64");
}

// Opens a file in the app and waits until it is read (or fails). Returns the saved MusicXML and tempo.
async function readInApp(page, name, buffer, mimeType, onStatus) {
  // Forget the message of the previous file, so its "Read in … s" is not taken for this one
  await page.evaluate(() => { document.getElementById("statusText").textContent = ""; document.getElementById("error").hidden = true; });
  await page.setInputFiles("#fileInput", { name, mimeType, buffer });
  // Images and PDFs are added to the list first, then read with "Read the score"
  if (!/xml/.test(mimeType)) { await page.waitForSelector("#readBtn", { state: "visible" }); await page.click("#readBtn"); }
  const deadline = Date.now() + 15 * 60 * 1000;
  let shot = false;
  for (;;) {
    const s = await page.evaluate(() => ({
      status: document.getElementById("statusText").textContent,
      statusShown: !document.getElementById("status").hidden,
      bar: !document.getElementById("statusBar").hidden,
      error: document.getElementById("error").hidden ? "" : document.getElementById("error").textContent,
    }));
    if (onStatus && !shot && s.statusShown && /Reading the staves|段ごと/.test(s.status)) { shot = true; await onStatus(); }
    if (s.error) return { error: s.error };
    if (s.statusShown && !s.bar && /\d/.test(s.status) && /Read in|読み取りました|read in/.test(s.status)) break;
    if (Date.now() > deadline) throw new Error("timeout reading " + name);
    await page.waitForTimeout(500);
  }
  return page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem("sheetmusicfingerings-state"));
    return { xml: st.xml, bpm: st.bpm, tempoSource: st.tempoSource, status: document.getElementById("statusText").textContent };
  });
}

const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5, acceptDownloads: true });
const page = await context.newPage();
page.on("pageerror", (e) => console.error("pageerror:", e.message));

const xml = sampleXml();
const sheet = await renderSheet(page, xml);

// ---------- Screenshots of the app (in each language) ----------
async function shots(lang) {
  const T = L10N[lang];
  const app = await context.newPage();
  await app.goto(BASE + T.path);
  // Start empty: no saved score and no recent scores (the English run leaves some)
  await app.evaluate(() => new Promise((resolve) => { localStorage.clear(); const r = indexedDB.deleteDatabase("sheetmusicfingerings-history"); r.onsuccess = r.onerror = r.onblocked = () => resolve(); }));
  await app.reload();
  await app.waitForSelector("#fileBtn");
  // With nothing open, the app shows the sample (Ode to Joy) with its names
  await app.waitForSelector("#namesBar:not([hidden])");
  await app.waitForTimeout(600);
  await app.mouse.move(0, 0);
  await webp(app, await app.screenshot(), `app-start-${lang}.webp`, { width: 1280 });

  const photo = await makeVariant(page, sheet, "clean");
  // The list of files to read: two photos added, numbered in the order chosen
  const base = T.base;
  await app.setInputFiles("#fileInput", [
    { name: base + "-1.jpg", mimeType: "image/jpeg", buffer: photo },
    { name: base + "-2.jpg", mimeType: "image/jpeg", buffer: await makeVariant(page, sheet, "tilt") },
  ]);
  await app.waitForFunction(() => document.querySelectorAll("#queueList li").length === 2);
  await app.mouse.move(0, 0);
  await webp(app, await app.screenshot(), `app-list-${lang}.webp`, { width: 1280 });
  await app.click("#queueClear");

  const r = await readInApp(app, T.base + ".jpg", photo, "image/jpeg", async () => {
    await webp(app, await app.screenshot(), `app-reading-${lang}.webp`, { width: 1280 });
  });
  if (r.error) throw new Error(lang + ": " + r.error);
  console.log(lang, r.status, "tempo", r.bpm, r.tempoSource, compare(xml, r.xml));

  // The score with its names (the names bar above it), scrolled so the score fills the window
  await app.evaluate(() => { const el = document.getElementById("playerBar"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); });
  await app.mouse.move(0, 0);
  await webp(app, await app.screenshot(), `app-names-${lang}.webp`, { width: 1280 });

  // The buttons under the score: print / save image / share
  await app.locator("#actions").scrollIntoViewIfNeeded();
  const act = await app.locator("#actions").boundingBox();
  await webp(app, await app.screenshot({ clip: { x: act.x - 16, y: Math.max(0, act.y - 260), width: act.width + 32, height: act.height + 276 } }), `app-actions-${lang}.webp`);

  // A printed page (the same pages as Save image)
  const [dl] = await Promise.all([app.waitForEvent("download"), app.click("#actPng")]);
  const pagePng = readFileSync(await dl.path());
  await webp(page, pagePng, `page-${lang}.webp`, { width: 700 });
  await app.goto(BASE + T.path); await app.waitForSelector("#fileBtn");

  // Transposed up 2 semitones (the buttons under the tempo): the names follow
  await app.evaluate(() => window.scrollTo(0, 0));
  await app.click("#trUp"); await app.click("#trUp");
  await app.waitForTimeout(1200);
  await app.evaluate(() => { const el = document.getElementById("playerBar"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); });
  await app.mouse.move(0, 0);
  await webp(app, await app.screenshot(), `app-practice-${lang}.webp`, { width: 1280 });
  await app.click("#trDown"); await app.click("#trDown");
  await app.waitForTimeout(800);
  await app.evaluate(() => window.scrollTo(0, 0));

  // The settings menu
  await app.click("#settingsBtn");
  await app.waitForTimeout(200);
  await webp(app, await app.screenshot({ clip: { x: 880, y: 0, width: 400, height: 300 } }), `app-menu-${lang}.webp`);
  await app.keyboard.press("Escape");

  // The editor, with a score where one note of measure 4 is missing (as if the reading had missed it)
  const broken = sampleXml({ drop: { measure: 3, note: 1 } });
  await app.setInputFiles("#fileInput", { name: T.missing + ".musicxml", mimeType: "application/xml", buffer: Buffer.from(broken) });
  await app.waitForFunction(() => /MusicXML/.test(document.getElementById("statusText").textContent) && !document.getElementById("status").hidden);
  await app.waitForTimeout(800);
  await app.click("#modeEdit");
  await app.waitForTimeout(800);
  await webp(app, await app.screenshot(), `app-edit-${lang}.webp`, { width: 1280 });
  await app.close();
}

for (const lang of LANGS) await shots(lang);
await browser.close();
