import { describe, expect, it } from 'vitest';
import { BubbleSort } from './BubbleSort';
import { HeapSort } from './HeapSort';
import { InsertionSort } from './InsertionSort';
import { MergeSort } from './MergeSort';
import { QuickSort } from './QuickSort';
import { SelectionSort } from './SelectionSort';
import type { SwapSort } from './types';

const SWAP_SORTS: Record<string, SwapSort> = { BubbleSort, HeapSort, InsertionSort, QuickSort, SelectionSort };

// Seeded so a failure can be reproduced.
function random(seed: number) {
  return () => {
    seed = (seed * 1103515245 + 12345) % 2 ** 31;
    return seed / 2 ** 31;
  };
}
const next = random(42);
const randomArray = (n: number, max = 999) => Array.from({ length: n }, () => Math.floor(next() * max));

const CASES: Record<string, number[]> = {
  empty: [],
  single: [7],
  two: [2, 1],
  sorted: [1, 2, 3, 4, 5, 6, 7, 8],
  reversed: [9, 8, 7, 6, 5, 4, 3, 2, 1],
  'all equal': [5, 5, 5, 5, 5],
  duplicates: [3, 1, 3, 2, 1, 3, 2],
  ...Object.fromEntries(
    [5, 12, 20, 33, 60].map((n) => [`random ${n}`, randomArray(n)]),
  ),
  'random 30, few distinct values': randomArray(30, 4),
};

/** Runs a sort the way SortManager does, recording every call it makes. */
async function run(sort: SwapSort, input: number[]) {
  const array = [...input];
  const events = { swaps: 0, highlights: [] as number[][], marked: [] as number[] };
  const swap = async (i: number, j: number) => {
    [array[i], array[j]] = [array[j], array[i]];
    events.swaps++;
  };
  const highlight = async (indices: number[], pivot?: number) => {
    events.highlights.push(pivot === undefined ? indices : [...indices, pivot]);
  };
  const markSort = (...indices: number[]) => events.marked.push(...indices);

  const it = sort(array, swap, highlight, markSort);
  let step;
  do step = await it.next();
  while (!step.done);
  return { array, events, result: step.value };
}

const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);
const indices = (n: number) => Array.from({ length: n }, (_, i) => i);

describe.each(Object.entries(SWAP_SORTS))('%s', (_name, sort) => {
  it.each(Object.entries(CASES))('sorts %s', async (_case, input) => {
    const { array, events } = await run(sort, input);
    expect(array).toEqual(sorted(input));
    // Only ever points at real bars.
    for (const group of events.highlights) {
      for (const i of group) expect(i >= 0 && i < input.length, `index ${i}`).toBe(true);
    }
    // Every bar ends up marked as settled, so the view turns them all green.
    if (input.length > 0) expect([...new Set(events.marked)].sort((a, b) => a - b)).toEqual(indices(input.length));
  });
});

describe('MergeSort', () => {
  /** combine(source, destination) moves one bar; replay the moves on a copy, as MergeContainer draws them. */
  async function runMerge(input: number[]) {
    const shown = [...input];
    const marked: number[] = [];
    const combine = async (source: number, destination: number) => {
      const [bar] = shown.splice(source, 1);
      shown.splice(destination, 0, bar!);
    };
    const it = MergeSort([...input], combine, async () => {}, (...i) => marked.push(...i));
    let step;
    do step = await it.next();
    while (!step.done);
    return { result: step.value, shown, marked };
  }

  it.each(Object.entries(CASES).filter(([, input]) => input.length > 0))(
    'sorts %s',
    async (_case, input) => {
      const { result, shown, marked } = await runMerge(input);
      expect(result).toEqual(sorted(input));
      expect(shown).toEqual(sorted(input));
      expect([...new Set(marked)].sort((a, b) => a - b)).toEqual(indices(input.length));
    },
  );
});
