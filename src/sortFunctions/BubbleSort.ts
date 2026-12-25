import type { Highlight, MarkSort, Steps, Swap } from './types';

export async function* BubbleSort(array: number[], swap: Swap, highlight: Highlight, marksort: MarkSort): Steps {
  for (let i = 0; i < array.length; i++) {
    let j: number;
    for (j = 0; j < array.length - i - 1; j++) {
      yield await highlight([j, j + 1]);

      if (array[j] > array[j + 1]) {
        yield await swap(j, j + 1);
      }
    }

    marksort(j);
    yield;
  }
}
