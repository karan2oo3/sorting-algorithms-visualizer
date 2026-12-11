# Performance

How smoothly the "All" tab (six sorts running at once) animates at top speed, measured on the live demo.

## Result

With the app's own array sizes (12 bars by default, up to 24 from **Generate**), at least 99.8% of frames finish inside the 16.7 ms a 60 FPS frame allows, both at full CPU speed and with the CPU slowed down 4×. The page never blocks the main thread for 50 ms or more in any run.

Under heavier load it starts to drop frames: with the CPU slowed down 6× and 60 bars per sort, 12% of frames take longer than 16.7 ms.

## Method

`npm run measure:fps` ([`scripts/measure-fps.mjs`](../scripts/measure-fps.mjs)) drives headless Chrome with Puppeteer. For each CPU slowdown and array size it:

1. Opens the "All" tab at 1280×800 and types a reversed array of the given size (the worst case for most of these sorts). It checks that 6 × size bars are on screen.
2. Sets the speed slider to 10 (the maximum) and presses play.
3. Records every `requestAnimationFrame` timestamp for 10 seconds, along with long tasks (main-thread blocks of 50 ms or more).

CPU slowdown uses Chrome's own throttling (`page.emulateCPUThrottling`), the same as DevTools' "4× slowdown" and "6× slowdown" presets.

The test machine's display runs at 165 Hz, so an unloaded page reaches about 165 FPS. Compare frame times against 16.7 ms, not the FPS column against 60.

## Results

Chrome 158 headless, AMD Ryzen 9 8940HX, Windows 11, December 2026, against https://sorting-algorithms-visualizer-phi.vercel.app.

| CPU slowdown | Array size | Avg FPS | p99 frame (ms) | Worst frame (ms) | Frames over 16.7 ms | Long tasks |
| ------------ | ---------- | ------- | -------------- | ---------------- | ------------------- | ---------- |
| 1×           | 12         | 164.8   | 6.2            | 12.1             | 0 of 1648           | 0          |
| 1×           | 24         | 164.5   | 6.2            | 13.6             | 0 of 1644           | 0          |
| 1×           | 60         | 165.0   | 6.2            | 6.3              | 0 of 1650           | 0          |
| 4×           | 12         | 164.0   | 6.2            | 18.2             | 2 of 1640           | 0          |
| 4×           | 24         | 164.3   | 6.2            | 12.2             | 0 of 1643           | 0          |
| 4×           | 60         | 138.3   | 30.2           | 54.3             | 52 of 1383          | 0          |
| 6×           | 12         | 158.9   | 12.2           | 30.2             | 8 of 1589           | 0          |
| 6×           | 24         | 151.5   | 18.2           | 30.3             | 24 of 1515          | 0          |
| 6×           | 60         | 112.7   | 30.3           | 48.5             | 135 of 1128         | 0          |

The throttled cases vary from run to run. In an earlier run the 4×/60 case had a p99 frame of 12.2 ms instead of 30.2 ms, and the 6×/60 case 24.3 ms instead of 30.3 ms. The unthrottled rows and the 4× rows at 12 and 24 bars had a p99 of 6.2 ms in both runs.

## Limits

- One machine, one browser, single runs. CPU throttling approximates a slower device but does not reproduce a real phone's GPU or screen.
- At speed 10 a swap animation lasts 300 ms and a comparison 150 ms, so most of the work per frame is CSS animation and React re-renders. Faster speeds, if added, would need measuring again.
