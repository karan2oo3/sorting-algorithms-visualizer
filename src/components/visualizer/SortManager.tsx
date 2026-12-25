import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { ArrayContainer } from "./ArrayContainer";
import { MergeContainer } from "./MergeContainer";
import { InfoFooter } from "./InfoFooter";
import { Timer } from "./Timer";
import { delay } from "../../common/helper";
import shallow from "zustand/shallow";
import { useControls, useData, type Progress } from "../../common/store";
import type { Algorithm } from "../../common/config";
import type { MergeSort } from "../../sortFunctions/MergeSort";
import type { Steps, SwapSort } from "../../sortFunctions/types";

let compareTime = useControls.getState().compareTime;
let swapTime = useControls.getState().swapTime;

useControls.subscribe(
  ([cTime, sTime]: [number, number]) => {
    compareTime = cTime;
    swapTime = sTime;
  },
  (state): [number, number] => [state.compareTime, state.swapTime],
  shallow
);

const Container = styled.section`
  min-width: 0;
  padding: 16px 20px 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
`;

const AlgoHeaderBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  column-gap: 16px;
  margin-bottom: 12px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 15px;
  line-height: 20px;
  font-weight: 500;
`;

const TimerDiv = styled.div`
  font: 400 12px/16px var(--mono);
  font-variant-numeric: tabular-nums;
  color: var(--text-secondary);
`;

export const SortManager = React.memo(function ({
  array,
  sortFunction,
  sortingAlgorithmName,
  compact = false,
}: {
  array: number[];
  sortFunction: Algorithm["component"];
  sortingAlgorithmName: string;
  compact?: boolean;
}) {
  const [swapIndices, setSwapIndices] = useState([-1, -1]);
  const [hightlightedIndices, setHightlightedIndices] = useState([-1, -1]);

  const algoArray = useRef<number[]>([]);
  const sortedIndices = useRef<number[]>([]);
  const pivot = useRef(-1);
  const swapCount = useRef(0);
  const comparisionCount = useRef(0);
  const isAlgoExecutionOver = useRef(false);
  const isComponentUnMounted = useRef(false);

  const markSortngDone = useControls((state) => state.markSortngDone);
  const progress = useRef<Progress>("reset");
  const sortProgressIterator = useRef<Steps<unknown> | null>(null);

  async function reset() {
    algoArray.current = [...useData.getState().sortingArray];
    sortedIndices.current = [];
    pivot.current = -1;
    swapCount.current = 0;
    comparisionCount.current = 0;
    isAlgoExecutionOver.current = false;
    setSwapIndices([-1, -1]);
    setHightlightedIndices([-1, -1]);

    sortProgressIterator.current =
      sortingAlgorithmName === "MergeSort"
        ? (sortFunction as typeof MergeSort)(algoArray.current, combine, highlight, markSort)
        : (sortFunction as SwapSort)(algoArray.current, swap, highlight, markSort);
  }

  useEffect(() => {
    progress.current = useControls.getState().progress;
    useControls.subscribe(
      (value: Progress) => {
        progress.current = value;
        
        if (progress.current === "start") runAlgo();
        if (progress.current === "reset") reset();
      },
      (state) => state.progress,
    );

    return () => {
      isComponentUnMounted.current = true;
    };
  }, []);

  useEffect(() => {
    reset();
  }, [array]);

  async function runAlgo() {
    let completion: IteratorResult<void, unknown> | undefined = { done: false, value: undefined };
    while (
      !completion?.done &&
      progress.current === "start" &&
      !isComponentUnMounted.current
    ) {
      completion = await sortProgressIterator.current?.next();
    }

    if (isComponentUnMounted.current) {
      return;
    }

    if (!isAlgoExecutionOver.current && completion?.done) {
      isAlgoExecutionOver.current = true;
      pivot.current = -1;
      setSwapIndices([-1, -1]);
      setHightlightedIndices([-1, -1]);
      markSortngDone();
    }
  }

  async function swap(i: number, j: number) {
    let tmp = algoArray.current[i];
    algoArray.current[i] = algoArray.current[j];
    algoArray.current[j] = tmp;
    setSwapIndices([i, j]);
    
    pivot.current = -1;
    swapCount.current += 1;
    await delay(swapTime);
  }

  async function combine(source: number, destination: number) {
    if (source !== destination) {
      swapCount.current += 1;
      setHightlightedIndices([-1, -1]);
      setSwapIndices([source, destination]);
      await delay(swapTime);
    }
  }

  async function highlight(indices: number[], p?: number) {
    setSwapIndices([-1, -1]);
    comparisionCount.current += 1;
    pivot.current = p ?? -1;
    setHightlightedIndices(indices);
    await delay(compareTime);
  }

  function markSort(...indices: number[]) {
    sortedIndices.current.push(...indices);
  }

  // Value labels only fit when each bar has roughly 24px or more.
  const showValues = algoArray.current.length <= (compact ? 14 : 32);

  const mergeContainer = (
    <MergeContainer
      array={algoArray.current}
      source={swapIndices[0]}
      destination={swapIndices[1]}
      hightlightedIndices={hightlightedIndices}
      sortedIndices={sortedIndices.current}
      compact={compact}
      showValues={showValues}
    />
  );
  const arrayContainer = (
    <ArrayContainer
      array={algoArray.current}
      source={swapIndices[0]}
      destination={swapIndices[1]}
      pivot={pivot.current}
      highlightIndices={hightlightedIndices}
      sortedIndices={sortedIndices.current}
      compact={compact}
      showValues={showValues}
    />
  );

  return (
    <Container>
      <AlgoHeaderBar>
        <Title>{sortingAlgorithmName.replace(/Sort$/, " sort")}</Title>
        <TimerDiv aria-label="Elapsed time">
          <Timer isAlgoExecutionOver={isAlgoExecutionOver.current} />
        </TimerDiv>
      </AlgoHeaderBar>
      {sortingAlgorithmName === "MergeSort" ? mergeContainer : arrayContainer}
      <InfoFooter
        swapCount={swapCount.current}
        comparisionCount={comparisionCount.current}
      ></InfoFooter>
    </Container>
  );
});
