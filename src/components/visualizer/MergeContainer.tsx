import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { comparisionColor, swapColor, sortedColor } from "../../common/config";
import {
  ArrayHolder,
  ArrayItem,
  swapAnimation,
  moveAnimation,
} from "../../common/styles";
import { Axis, BarContent } from "./ArrayContainer";
import { useControls } from "../../common/store";

let swapTime = useControls.getState().swapTime;
useControls.subscribe(
  (time: number) => (swapTime = time),
  (state) => state.swapTime
);

const AnimatedItem = styled(ArrayItem)<{ distance: number }>`
  animation: ${(props) => swapAnimation(props.distance, swapColor)}
    ${() => swapTime / 1000}s forwards;
`;

const MoveItem = styled(ArrayItem)`
  animation: ${moveAnimation()} ${() => swapTime / 1000}s forwards;
`;

const generateItems = (
  setItems: React.Dispatch<React.SetStateAction<number[]>>,
  source: number,
  destination: number,
) => {
  setItems((items) => {
    const newItems = [...items];

    const temp = newItems[source];
    for (let i = source; i > destination; i--) {
      newItems[i] = newItems[i - 1];
    }

    newItems[destination] = temp;
    return newItems;
  });
};

export function MergeContainer({
  array,
  source,
  destination,
  hightlightedIndices,
  sortedIndices,
  compact,
  showValues,
}: {
  array: number[];
  source: number;
  destination: number;
  hightlightedIndices: number[];
  sortedIndices: number[];
  compact: boolean;
  showValues: boolean;
}) {
  const [items, setItems] = useState([...array]);

  useEffect(() => {
    if (source !== -1 && destination !== -1) {
      generateItems(setItems, source, destination);
    }
  }, [source, destination]);

  useEffect(() => {
    setItems([...array]);
  }, [array]);

  const max = Math.max(...items);

  function getColor(i: number) {
    if (sortedIndices.includes(i)) return sortedColor;
    if (hightlightedIndices.includes(i)) return comparisionColor;
    return undefined;
  }

  return (
    <>
      <ArrayHolder compact={compact}>
        {items.map((value, i) => {
          if (i === destination) {
            return (
              <AnimatedItem
                key={i + ":" + value}
                style={{
                  order: source + 1,
                  color: getColor(i),
                }}
                distance={source - destination}
              >
                <BarContent value={value} max={max} showValues={showValues} />
              </AnimatedItem>
            );
          } else if (i > destination && i <= source) {
            return (
              <MoveItem
                key={i + ":" + value}
                style={{
                  order: i,
                  color: getColor(i),
                  transform: "translate(100%, 0)",
                }}
              >
                <BarContent value={value} max={max} showValues={showValues} />
              </MoveItem>
            );
          } else {
            return (
              <ArrayItem
                key={i + ":" + value}
                style={{
                  order: i,
                  color: getColor(i),
                }}
              >
                <BarContent value={value} max={max} showValues={showValues} />
              </ArrayItem>
            );
          }
        })}
      </ArrayHolder>
      <Axis length={items.length} showValues={showValues} />
    </>
  );
}
