/** Swaps two bars (and the values in the array the sort is working on). */
export type Swap = (i: number, j: number) => Promise<void>;
/** Merge sort's move: the bar at `source` goes to `destination`. */
export type Combine = (source: number, destination: number) => Promise<void>;
/** Shows the bars being compared, and the quick/heap sort pivot or parent. */
export type Highlight = (indices: number[], pivot?: number) => Promise<void>;
/** Marks bars as in their final place. */
export type MarkSort = (...indices: number[]) => void;
/** Each `next()` runs one visible step; SortManager waits between them. */
export type Steps<R = void> = AsyncGenerator<void, R, undefined>;

export type SwapSort = (array: number[], swap: Swap, highlight: Highlight, markSort: MarkSort) => Steps;
