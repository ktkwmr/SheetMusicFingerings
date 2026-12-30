#!/usr/bin/env node
// Renders scripts/og-image.html to public/sheetmusicfingerings/og-image.png (1200x630).
// Requires Playwright (once):
//   npm install --no-save playwright && npx playwright install chromium
// Or, with Chrome or Edge already installed:
//   npm install --no-save playwright-core   (then set PW_CHANNEL=chrome or msedge)
// Then:
//   node scripts/render-og-image.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chart, diagram, noteName } from "./pages/charts.mjs";

const { chromium } = await import("playwright").catch(() => import("playwright-core"));

// "Twinkle, Twinkle", first for the soprano recorder, then for the saxophone. The fingerings come from the data
const TUNE = [65, 65, 72, 72, 74, 74, 72];
const STEP = { 65: 1, 72: 5, 74: 6 }; // staff steps above the bottom line
const note = (m, i, x, c) => {
  const y = 90 - STEP[m] * 10, up = STEP[m] < 4;
  return `<ellipse cx="${x}" cy="${y}" rx="12.5" ry="9" transform="rotate(-20 ${x} ${y})"/>` +
    `<path d="M${up ? x + 11.5 : x - 11.5} ${up ? y - 3 : y + 3}v${up ? -60 : 60}" stroke="#000" stroke-width="3"/>` +
    `<text x="${x}" y="142" font-size="26" font-weight="600" text-anchor="middle">${noteName("en", m)}</text>` +
    `<g transform="translate(${x} 156) scale(1.4)">${diagram(c.kind, c.notes[m])}</g>`;
};
const half = (c, x0) => TUNE.map((m, i) => note(m, i, x0 + i * 69, c)).join("");
const score = `<svg class="staff" viewBox="0 0 1008 300" font-family="Inter, 'Segoe UI', system-ui, sans-serif"><path d="M0 10h1008M0 30h1008M0 50h1008M0 70h1008M0 90h1008M1 10v80M504 10v80M1007 10v80" stroke="#000" stroke-width="2"/>${half(chart("recorder-c-baroque"), 48)}${half(chart("sax"), 552)}</svg>`;
const html = readFileSync(new URL("og-image.html", import.meta.url), "utf8").replace("<!--SCORE-->", score);
const out = fileURLToPath(new URL("../public/sheetmusicfingerings/og-image.png", import.meta.url));

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: out });
await browser.close();
console.log("Wrote " + out);
