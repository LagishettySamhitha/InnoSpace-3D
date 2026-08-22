import puppeteer from 'puppeteer-core';
import { existsSync } from 'fs';

const GUESSES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].filter((p) => existsSync(p));

const browser = await puppeteer.launch({
  executablePath: GUESSES[0],
  headless: 'new',
  args: ['--autoplay-policy=no-user-gesture-required'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });

try {
  await page.waitForSelector('[data-begin]', { timeout: 4000 });
  await page.click('[data-begin]');
} catch {}

const height = await page.evaluate(() => Math.max(
  document.body.scrollHeight, document.documentElement.scrollHeight
) - window.innerHeight);

let maxLegible = 0;
const samples = 80;

for (let i = 0; i < samples; i++) {
  const y = Math.round((height * i) / (samples - 1));
  await page.evaluate((to) => {
    if (window.__scroll?.scrollTo) window.__scroll.scrollTo(to, { immediate: true });
    else window.scrollTo(0, to);
  }, y);

  const count = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.beat-card')];
    return cards.filter((c) => {
      const op = parseFloat(c.style.opacity || window.getComputedStyle(c).opacity || '0');
      return op > 0.35;
    }).length;
  });

  if (count > maxLegible) maxLegible = count;
}

await browser.close();

console.log(`\nOverlap sweep across ${samples} positions: Max simultaneously legible text blocks = ${maxLegible}`);
if (maxLegible <= 1) {
  console.log('OVERLAP CHECK PASSED: Maximum visible beat count is 1.');
} else {
  console.log(`OVERLAP WARNING: Maximum visible beat count is ${maxLegible}.`);
}
