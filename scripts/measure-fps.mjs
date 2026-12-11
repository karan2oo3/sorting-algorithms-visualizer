// Measures frame timing of the "All" tab (six sorts at once) at max speed.
// Usage: npm run measure:fps -- [url]   (default: the live demo)
// Needs a local Chrome; set CHROME_PATH if it is not in a default location.
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const url = process.argv[2] ?? 'https://sorting-algorithms-visualizer-phi.vercel.app';
const SECONDS = 10;
const CPU_SLOWDOWNS = [1, 4, 6]; // DevTools presets: none, mid-tier mobile, low-end mobile
const SIZES = [12, 24, 60]; // default array, largest "Generate" array, stress case
const FRAME_BUDGET_MS = 1000 / 60;

const chromePath =
  process.env.CHROME_PATH ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
  ].find(existsSync);
if (!chromePath) throw new Error('Chrome not found; set CHROME_PATH');

// Runs in the page: starts sorting, records every animation frame for `seconds`.
async function recordFrames(seconds) {
  const longTasks = [];
  new PerformanceObserver((list) => list.getEntries().forEach((e) => longTasks.push(e.duration))).observe({
    type: 'longtask',
  });
  const frames = [];
  const end = performance.now() + seconds * 1000;
  await new Promise((resolve) => {
    const tick = (t) => {
      frames.push(t);
      if (t < end) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
  const gaps = frames.slice(1).map((t, i) => t - frames[i]);
  const swaps = [...document.body.innerText.matchAll(/Swaps: (\d+)/g)].map((m) => +m[1]);
  return { gaps, longTasks, swaps };
}

async function measure(browser, cpuSlowdown, size) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.emulateCPUThrottling(cpuSlowdown);
  await page.goto(url, { waitUntil: 'networkidle0' });

  await page.locator('[role=tab]::-p-text(All)').click();
  const input = Array.from({ length: size }, (_, i) => size - i).join(','); // reversed: worst case for most sorts
  // Type key by key: locator.fill() sets the value without updating the app's state.
  await page.click('#outlined-basic');
  await page.keyboard.down('Control');
  await page.keyboard.press('KeyA');
  await page.keyboard.up('Control');
  await page.keyboard.press('Backspace');
  await page.keyboard.type(input);
  const bars = await page.$eval(
    '[role=tabpanel]:not([hidden])',
    (el) => (el.innerText.match(/^\d+$/gm) ?? []).length,
  );
  if (bars !== size * 6) throw new Error(`expected ${size * 6} bars on screen, found ${bars}`);
  await page.focus('[role=slider]');
  await page.keyboard.press('End');
  const speed = await page.$eval('[role=slider]', (el) => el.getAttribute('aria-valuenow'));
  if (speed !== '10') throw new Error(`speed slider at ${speed}, expected 10`);

  // The play icon is the first icon next to the speed slider.
  const play = await page.evaluateHandle(() => {
    const slider = document.querySelector('[role=slider]');
    return [...slider.closest('div').parentElement.querySelectorAll('svg')].find((s) => !slider.contains(s));
  });
  await play.click();
  const { gaps, longTasks, swaps } = await page.evaluate(recordFrames, SECONDS);
  await page.close();

  if (!swaps.some((s) => s > 0)) throw new Error('sorting did not start');
  const sorted = [...gaps].sort((a, b) => a - b);
  const pct = (p) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))];
  return {
    cpuSlowdown,
    size,
    fps: gaps.length / (gaps.reduce((a, b) => a + b, 0) / 1000),
    p99: pct(0.99),
    max: sorted.at(-1),
    overBudget: gaps.filter((g) => g > FRAME_BUDGET_MS).length,
    frames: gaps.length,
    longTasks: longTasks.length,
  };
}

const browser = await puppeteer.launch({ executablePath: chromePath, headless: true });
const version = await browser.version();
const rows = [];
try {
  for (const cpu of CPU_SLOWDOWNS) for (const size of SIZES) rows.push(await measure(browser, cpu, size));
} finally {
  await browser.close();
}

console.log(`${version}, headless, 1280x800, "All" tab, speed 10, ${SECONDS} s per run, ${url}\n`);
console.log('| CPU slowdown | Array size | Avg FPS | p99 frame (ms) | Worst frame (ms) | Frames over 16.7 ms | Long tasks |');
console.log('| --- | --- | --- | --- | --- | --- | --- |');
for (const r of rows) {
  console.log(
    `| ${r.cpuSlowdown}× | ${r.size} | ${r.fps.toFixed(1)} | ${r.p99.toFixed(1)} | ${r.max.toFixed(1)} | ${r.overBudget} of ${r.frames} | ${r.longTasks} |`,
  );
}
