import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync } from 'fs';
import path from 'path';

const outDir = 'C:/Users/indhu/.gemini/antigravity/brain/f9e99ee1-67ba-4177-b44e-660cb32f2273';
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--autoplay-policy=no-user-gesture-required'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });

try {
  await page.waitForSelector('[data-begin]', { timeout: 4000 });
  await page.click('[data-begin]');
  await new Promise((r) => setTimeout(r, 600));
} catch {}

const height = await page.evaluate(() => Math.max(
  document.body.scrollHeight, document.documentElement.scrollHeight
) - window.innerHeight);

async function captureAt(y, filename) {
  await page.evaluate((to) => {
    if (window.__scroll?.scrollTo) window.__scroll.scrollTo(to, { immediate: true });
    else window.scrollTo(0, to);
  }, y);
  await new Promise((r) => setTimeout(r, 800));
  const fullPath = path.join(outDir, filename);
  await page.screenshot({ path: fullPath });
  console.log(`Saved screenshot: ${filename} (at y=${y})`);
}

// 1. Act I Entry
await captureAt(100, '01_act1_entry.png');
// 2. Act II Luminaire Staircase
await captureAt(3800, '02_act2_staircase.png');
// 3. Horizontal Interlude
await captureAt(6200, '03_horizontal_catalog.png');
// 4. Act IV Lounge
await captureAt(10500, '04_act4_lounge.png');
// 5. Hotspot Plate
await captureAt(12500, '05_hotspot_plate.png');
// 6. Footer with GWD Credit
await captureAt(height, '06_footer_credit.png');

await browser.close();
console.log('All walkthrough screenshots captured successfully.');
