import React from "react";
import styled from "styled-components";
import {
  comparisionColor,
  swapColor,
  sortedColor,
  pivotColor,
} from "../../common/config";
import { useControls } from "../../common/store";

let swapTime = useControls.getState().swapTime;
useControls.subscribe(
  (time: number) => (swapTime = time),
  (state) => state.swapTime
);

import {
  ArrayHolder,
  ArrayItem,
  Bar,
  BarValue,
  IndexAxis,
  sourceAnimation,
  destinationAnimation,
} from "../../common/styles";

const Source = styled(ArrayItem)<{ distance: number }>`
  animation: ${(props) => destinationAnimation(props.distance, swapColor)}
    ${() => swapTime / 1000}s forwards;
`;

const Destination = styled(ArrayItem)<{ distance: number }>`
  animation: ${(props) => sourceAnimation(props.distance, swapColor)}
    ${() => swapTime / 1000}s forwards;
`;

const LABEL_SPACE = 20; // value label height + gap above each bar

// Bar contents shared by every slot: optional value label, then the bar itself.
interface BarContentProps {
  value: number;
  max: number;
  showValues: boolean;
}

export const BarContent = React.memo(function BarContent({ value, max, showValues }: BarContentProps) {
  const ratio = max > 0 ? value / max : 0;
  const reserved = showValues ? LABEL_SPACE : 0;
  return (
    <>
      {showValues && <BarValue>{value}</BarValue>}
      <Bar data-bar style={{ height: `calc((100% - ${reserved}px) * ${ratio})` }} />
    </>
  );
});

export const Axis = React.memo(function Axis({
  length,
  showValues,
}: {
  length: number;
  showValues: boolean;
}) {
  return (
    <IndexAxis aria-hidden="true">
      {Array.from({ length }, (_, i) => (
        <span key={i}>{showValues || i % 5 === 0 ? i : ""}</span>
      ))}
    </IndexAxis>
  );
});

export function ArrayContainer({
  array,
  source,
  destination,
  pivot = -1,
  highlightIndices,
  sortedIndices,
  compact,
  showValues,
}: {
  array: number[];
  source: number;
  destination: number;
  pivot?: number;
  highlightIndices: number[];
  sortedIndices: number[];
  compact: boolean;
  showValues: boolean;
}) {
  const max = Math.max(...array);

  function getColor(i: number) {
    if (i === pivot) return pivotColor;
    if (highlightIndices.includes(i)) return comparisionColor;
    if (sortedIndices.includes(i)) return sortedColor;
    return undefined;
  }

  return (
    <>
      <ArrayHolder compact={compact}>
        {array.map((value, i) => {
          const content = <BarContent value={value} max={max} showValues={showValues} />;
          if (i === source) {
            return (
              <Source
                key={i + ":" + source + ":" + destination + ":" + value}
                distance={destination - source}
                style={{ order: destination, color: getColor(i) }}
              >
                {content}
              </Source>
            );
          }
          if (i === destination) {
            return (
              <Destination
                key={i + ":" + destination + ":" + source + ":" + value}
                distance={destination - source}
                style={{ order: source, color: getColor(i) }}
              >
                {content}
              </Destination>
            );
          }
          return (
            // Stable key: bars that are not moving stay mounted between steps.
            <ArrayItem
              key={i + ":" + value}
              style={{ order: i, color: getColor(i) }}
            >
              {content}
            </ArrayItem>
          );
        })}
      </ArrayHolder>
      <Axis length={array.length} showValues={showValues} />
    </>
  );
}
