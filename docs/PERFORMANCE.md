# Performance

How smoothly the "All six" view (six sorts running at once) animates at top speed.

## Result

With the app's own array sizes (12 bars by default, up to 24 from **Generate**), at least 99.7% of frames finish inside the 16.7 ms a 60 FPS frame allows, both at full CPU speed and with the CPU slowed down 4×.

Under heavier load it starts to drop frames: with the CPU slowed down 6× and 60 bars per sort, 9% of frames take longer than 16.7 ms, and the main thread blocks for 50 ms or more twice in 10 seconds.

## Method

`npm run measure:fps -- [url]` ([`scripts/measure-fps.mjs`](../scripts/measure-fps.mjs)) drives headless Chrome with Puppeteer. The URL defaults to the live demo. For each CPU slowdown and array size the script:

1. Opens the "All six" tab at 1280×800 and types a reversed array of the given size (the worst case for most of these sorts). It checks that 6 × size bars are on screen.
2. Sets the speed slider to 10 (the maximum) and presses Play.
3. Records every `requestAnimationFrame` timestamp for 10 seconds, along with long tasks (main-thread blocks of 50 ms or more).

CPU slowdown uses Chrome's own throttling (`page.emulateCPUThrottling`), the same as DevTools' "4× slowdown" and "6× slowdown" presets.

The test machine's display runs at 165 Hz, so an unloaded page reaches about 165 FPS. Compare frame times against 16.7 ms, not the FPS column against 60.

## Results

Chrome 158 headless, AMD Ryzen 9 8940HX, Windows 11, December 2026, against a local production build (`npm run build && npm run serve`).

| CPU slowdown | Array size | Avg FPS | p99 frame (ms) | Worst frame (ms) | Frames over 16.7 ms | Long tasks |
| ------------ | ---------- | ------- | -------------- | ---------------- | ------------------- | ---------- |
| 1×           | 12         | 165.0   | 6.2            | 6.4              | 0 of 1650           | 0          |
| 1×           | 24         | 164.6   | 6.2            | 12.1             | 0 of 1646           | 0          |
| 1×           | 60         | 165.0   | 6.3            | 6.4              | 0 of 1650           | 0          |
| 4×           | 12         | 162.4   | 12.1           | 24.2             | 4 of 1624           | 0          |
| 4×           | 24         | 162.7   | 12.1           | 30.4             | 3 of 1627           | 0          |
| 4×           | 60         | 156.7   | 18.1           | 60.6             | 17 of 1567          | 0          |
| 6×           | 12         | 145.7   | 24.2           | 42.6             | 40 of 1458          | 0          |
| 6×           | 24         | 155.8   | 18.1           | 42.2             | 18 of 1558          | 0          |
| 6×           | 60         | 118.4   | 30.4           | 90.9             | 102 of 1184         | 2          |

The throttled cases vary from run to run, by up to about 2× in the slow-frame count.

## What the redesign changed

The December 2026 redesign (bars drawn by height, value labels, an index axis) roughly quadrupled the DOM nodes per bar. A first measurement of the redesign was clearly slower than the old number boxes: 60 of 1331 frames over budget at 4× / 12 bars, against 2 for the old UI. Two changes brought it back in line:

- **Stable keys.** Every bar used to get a new React `key` on every step, so all bars remounted each time anything moved. Now only the two bars being swapped remount, to restart their animation.
- **No color transition on bars.** A 160 ms color fade on every bar cost more than it added.

The graph-paper grid sits on its own compositor layer so that bar updates don't repaint it.

For comparison, the old UI (one box per value) measured 2 / 0 / 52 slow frames at 4× with 12 / 24 / 60 bars, and 8 / 24 / 135 at 6×.

## Limits

- One machine, one browser, single runs. CPU throttling approximates a slower device but does not reproduce a real phone's GPU or screen.
- At speed 10 a swap animation lasts 300 ms and a comparison 150 ms, so most of the work per frame is CSS animation and React re-renders. Faster speeds, if added, would need measuring again.
