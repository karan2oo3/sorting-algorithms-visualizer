import create from "zustand";
import { devtools } from "zustand/middleware";
import {
  sortingArray,
  compareTime,
  swapTime,
  sortingAlgorithms,
} from "./config";

export type Progress = "reset" | "start" | "pause" | "done";

interface Controls {
  progress: Progress;
  speed: number;
  compareTime: number;
  swapTime: number;
  doneCount: number;
  startSorting: () => void;
  pauseSorting: () => void;
  resetSorting: () => void;
  markSortngDone: () => void;
  setSpeed: (speed: number) => void;
}

interface Data {
  /** Index into sortingAlgorithms; sortingAlgorithms.length means all six at once. */
  algorithm: number;
  sortingArray: number[];
  setSortingArray: (array: number[]) => void;
  setAlgorithm: (idx: number) => void;
}

export const useControls = create<Controls>(
  devtools((set) => ({
    progress: "reset",
    speed: 3,
    compareTime: compareTime,
    swapTime: swapTime,
    doneCount: 0,

    startSorting: () => set({ progress: "start" }),
    pauseSorting: () => set({ progress: "pause" }),
    resetSorting: () => set({ progress: "reset", doneCount: 0 }),
    markSortngDone: () =>
      set((state): Pick<Controls, "progress" | "doneCount"> => {
        // In the six-at-once view, finish only when the last of the six is done.
        if (useData.getState().algorithm === sortingAlgorithms.length) {
          if (state.doneCount === sortingAlgorithms.length - 1)
            return { doneCount: 0, progress: "done" };
          return { doneCount: state.doneCount + 1, progress: state.progress };
        }
        return { doneCount: state.doneCount, progress: "done" };
      }),
    setSpeed: (speed: number) =>
      set(() => {
        return { swapTime: 3000 / speed, compareTime: 1500 / speed, speed };
      }),
  }))
);

export const useData = create<Data>(
  devtools((set) => ({
    algorithm: 0,
    sortingArray: sortingArray,

    setSortingArray: (array: number[]) => set({ sortingArray: array }),
    setAlgorithm: (idx: number) => set({ algorithm: idx }),
  }))
);
