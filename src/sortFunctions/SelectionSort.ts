import type { Highlight, MarkSort, Steps, Swap } from './types';

export async function* SelectionSort(array: number[], swap: Swap, highlight: Highlight, marksort: MarkSort): Steps {
  for (let i = 0; i < array.length; i++) {
    let minIndex = i;
    let j: number;
    for (j = i + 1; j < array.length; j++) {
      yield await highlight([minIndex, j]);

      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i && array[minIndex] !== array[i]) {
      yield await swap(minIndex, i);
    }

    marksort(i);
    yield;
  }
}
