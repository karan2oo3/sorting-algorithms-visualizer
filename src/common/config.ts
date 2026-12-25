import { getScreenWidth } from "./helper";
import { BubbleSort } from "../sortFunctions/BubbleSort";
import { SelectionSort } from "../sortFunctions/SelectionSort";
import { InsertionSort } from "../sortFunctions/InsertionSort";
import { QuickSort } from "../sortFunctions/QuickSort";
import { HeapSort } from "../sortFunctions/HeapSort";
import { MergeSort } from "../sortFunctions/MergeSort";
import type { SwapSort } from "../sortFunctions/types";


// colors setting
export const comparisionColor = "#d97706";
export const swapColor = "#dc4a32";
export const sortedColor = "#2f55d4";
export const pivotColor = "#171717";

// time setting
export let swapTime = 1000;
export let compareTime = 500;

// init array
export let sortingArray = initArrayForScreenSize();

export interface Algorithm {
  component: SwapSort | typeof MergeSort;
  title: string;
  name: string;
  best: string;
  average: string;
  worst: string;
  space: string;
  stable: boolean;
  about: string;
}

// Complexities describe these implementations, not textbook variants.
export const sortingAlgorithms: Algorithm[] = [
  {
    component: BubbleSort,
    title: "Bubble",
    name: "BubbleSort",
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    about:
      "Compares neighbours and swaps any pair that is out of order, so the largest remaining value moves to the end on each pass. This version has no early exit, so it makes every pass even when the array is already sorted.",
  },
  {
    component: SelectionSort,
    title: "Selection",
    name: "SelectionSort",
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: false,
    about:
      "Scans the unsorted part for the smallest value and swaps it to the front. It always makes about n²/2 comparisons but at most n − 1 swaps.",
  },
  {
    component: InsertionSort,
    title: "Insertion",
    name: "InsertionSort",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    about:
      "Takes the next value and swaps it left until the value before it is not larger. Fast on nearly sorted input: an already sorted array needs only n − 1 comparisons and no swaps.",
  },
  {
    component: MergeSort,
    title: "Merge",
    name: "MergeSort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    stable: true,
    about:
      "Splits the array in half, sorts each half, then merges the two sorted halves. It does the same amount of work on any input, at the cost of an extra array. Here each value moved during a merge counts as a swap.",
  },
  {
    component: HeapSort,
    title: "Heap",
    name: "HeapSort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(log n)",
    stable: false,
    about:
      "Arranges the array into a max-heap, then repeatedly swaps the largest value to the end and sifts the new first value down. It needs no extra array; the O(log n) space is the recursion of this sift-down.",
  },
  {
    component: QuickSort,
    title: "Quick",
    name: "QuickSort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n) to O(n)",
    stable: false,
    about:
      "Uses the first value as the pivot, moves smaller values to its left and larger ones to its right, then sorts each side. With a first-value pivot, an already sorted or reversed array, like the default input, is its worst case.",
  },
];

function initArrayForScreenSize() {
  const screenSize = getScreenWidth();
  if (screenSize < 460) return [4, 3, 2, 1];
  else if (screenSize < 720) return [8, 7, 6, 5, 4, 3, 2, 1];
  return [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
}



































