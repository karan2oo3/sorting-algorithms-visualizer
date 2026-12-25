# Sorting-Algorithms-Visualizer

**Live demo:** https://sorting-algorithms-visualizer-phi.vercel.app

![Six sorting algorithms running side by side](docs/demo.gif)

The Sorting Visualizer project aims to develop a responsive web platform that visually represents various sorting algorithms, including Bubble Sort, Selection Sort, and Merge Sort. Each value is drawn as a bar, and the bars are colored as the algorithm compares, swaps and settles them.


## Key Benefits

- Gain a deeper understanding of sorting algorithms.
- Track the total number of swaps required during sorting.
- Monitor the total number of comparisons made.
- Compare different algorithms side by side.
- Approximate the time taken for sorting (time is used for comparison purposes only).

## Features

- Sort any given array of positive integers consisting of three digits.
- Adjust the speed of execution according to your preference.
- Start, pause, and reset the execution as needed.
- Generate a random array of numbers for sorting.
- See how each algorithm works, with best, average and worst time, extra space and stability for these implementations.
- Speed is a multiplier: each comparison takes 1500 ms ÷ speed and each swap 3000 ms ÷ speed, shown next to the legend.

## Technologies Used

- TypeScript (strict) and React with hooks for the user interface.
- Styled components and Material UI v4 (themed) for styling and form controls.
- Geist and Geist Mono type.
- Zustand, a hooks-based state management library.
- Vite 8 as the bundler, Vitest for tests.

## Implementation Details

- Animations are implemented using pure CSS and follow the FLIP principle.
- Flex is utilized for array display and manipulation of positions, leveraging the flex order property.
- JavaScript async generators are heavily used to control the execution of algorithms.

## Run locally

Requires Node.js. Use a clean install: a `node_modules` folder copied from another machine or OS breaks the build.

```powershell
npm ci
npm run dev      # http://localhost:3000
npm run build    # outputs dist/
npm run typecheck
npm test         # the sort tests
```

## Tests

Each of the six sorts is run on empty, single, sorted, reversed, all-equal, duplicate-heavy and seeded random arrays (up to 60 values). The tests check that it sorts, that it only highlights real bars, and that it marks every bar as sorted by the end. For merge sort, they also replay its moves the way the view draws them and check the result. CI runs the typecheck, the tests and the build on every push and pull request.

## Performance

With the default and generated array sizes, at least 99.3% of frames in the six-sort view finish within the 60 FPS budget (16.7 ms), including with the CPU slowed down 4×. With 60 bars and a 6× slowdown, 6% to 10% of frames run over. Method and full results: [docs/PERFORMANCE.md](docs/PERFORMANCE.md). Measure again with `npm run measure:fps` (needs a local Chrome).

## License

[MIT](LICENSE)


