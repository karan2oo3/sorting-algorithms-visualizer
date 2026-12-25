import type { Highlight, MarkSort, Steps, Swap } from './types';

export async function* InsertionSort(array: number[], swap: Swap, highlight: Highlight, marksort: MarkSort): Steps {
  for (let i = 0; i < array.length; i++) {
    let keyIndex = i;
    let j: number;
    for (j = i - 1; j >= 0; j--) {
      yield await highlight([keyIndex, j]);

      if (array[j] > array[keyIndex]) {
        yield await swap(j, keyIndex);
        keyIndex = j;
      } else {
        yield;
        break;
      }
    }

    marksort(i);
    yield;
  }
}
