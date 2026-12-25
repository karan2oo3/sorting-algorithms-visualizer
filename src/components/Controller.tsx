import React, { useState } from "react";
import styled from "styled-components";

import { FiPause, FiPlay, FiRotateCcw, FiShuffle } from "react-icons/fi";

import Slider from "@material-ui/core/Slider";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import { delay } from "../common/helper";
import {
  comparisionColor,
  swapColor,
  pivotColor,
  sortedColor,
} from "../common/config";

import shallow from "zustand/shallow";
import { useControls, useData } from "../common/store";
import {
  convertInputToArrayString,
  convertArrayStringToArray,
  getRandomArray,
} from "../common/helper";

const ControlBar = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;
  padding: 16px 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
`;

const ArrayBar = styled.div`
  display: flex;
  align-items: center;
  column-gap: 12px;
  flex: 1 1 420px;
  min-width: 0;
`;

const ExecutionBar = styled.div`
  display: flex;
  align-items: center;
  column-gap: 12px;
  flex: 0 1 auto;
  flex-wrap: wrap;
  row-gap: 12px;
`;

const SpeedGroup = styled.div`
  display: flex;
  align-items: center;
  column-gap: 12px;
  width: 240px;
  font-size: 13px;
  color: var(--text-secondary);

  & output {
    font-family: var(--mono);
    font-variant-numeric: tabular-nums;
    color: var(--text);
    min-width: 3ch;
    text-align: right;
  }
`;

const Legend = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin: 16px 4px 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  line-height: 20px;
  color: var(--text-secondary);

  & li {
    display: flex;
    align-items: center;
    column-gap: 8px;
  }
  & i {
    width: 10px;
    height: 10px;
    border-radius: 3px;
  }
  & li.timing {
    margin-left: auto;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }
`;

const legend = [
  ["Unsorted", "var(--bar)"],
  ["Comparing", comparisionColor],
  ["Swapping", swapColor],
  ["Pivot (quick sort)", pivotColor],
  ["Sorted", sortedColor],
];

const iconProps = { size: 16, strokeWidth: 1.5, "aria-hidden": true };

export function Controller() {

  const [isPausing, setIsPausing] = useState(false);

  const [progress, speed, compareTime, swapTime] = useControls(
    (state) => [state.progress, state.speed, state.compareTime, state.swapTime],
    shallow
  );

  const [sortingArray, setSortingArray] = useData(
    (state) => [state.sortingArray, state.setSortingArray],
    shallow
  );

  const [startSorting, pauseSorting, resetSorting, setSpeed] = useControls(
    (state) => [
      state.startSorting,
      state.pauseSorting,
      state.resetSorting,
      state.setSpeed,
    ],
    shallow
  );

  const [arrayInput, setArrayInput] = useState(sortingArray.join(","));

  async function pauseAndDelaySorting(){
    pauseSorting();
    setIsPausing(true);
    await delay(useControls.getState().swapTime);
    setIsPausing(false);
  }

  function arrayDataChangeHandler(value: string) {
    const arrayString = convertInputToArrayString(value);
    setArrayInput(arrayString);

    const array = convertArrayStringToArray(arrayString);
    setSortingArray(array);
    resetSorting();
  }

  function generate() {
    const randomArray = getRandomArray();
    setArrayInput(randomArray.join(","));
    setSortingArray(randomArray);
    resetSorting();
  }

  function getProgressButton() {
    const button = (label: string, icon: React.ReactNode, onClick?: () => void) => (
      <Button
        id="play-button"
        variant="contained"
        color="primary"
        disableElevation
        startIcon={icon}
        onClick={onClick}
        disabled={!onClick}
        style={{ minWidth: 104 }}
      >
        {label}
      </Button>
    );
    const play = <FiPlay {...iconProps} />;
    const pause = <FiPause {...iconProps} />;

    if (isPausing) return button("Pause", pause);

    switch (progress) {
      case "reset":
        return button("Play", play, startSorting);
      case "start":
        return button("Pause", pause, pauseAndDelaySorting);
      case "pause":
        return button("Resume", play, startSorting);
      case "done":
        return button("Done", play);
    }
  }

  return (
    <div>
      <ControlBar>
        <ArrayBar>
          <Button variant="outlined" onClick={generate} startIcon={<FiShuffle {...iconProps} />}>
            Generate
          </Button>

          <TextField
            id="array-input"
            label="Array"
            variant="outlined"
            onChange={(event) => arrayDataChangeHandler(event.target.value)}
            value={arrayInput}
            size="small"
            style={{ flexGrow: 1 }}
            inputProps={{ spellCheck: false }}
          />
        </ArrayBar>
        <ExecutionBar>
          <SpeedGroup>
            <span id="speed-label">Speed</span>
            <Slider
              value={speed}
              // A single-thumb slider always reports one number.
              onChange={(_event, value) => setSpeed(value as number)}
              aria-labelledby="speed-label"
              step={1}
              min={1}
              max={10}
            />
            <output>{speed}×</output>
          </SpeedGroup>

          {getProgressButton()}
          <Button variant="outlined" onClick={resetSorting} startIcon={<FiRotateCcw {...iconProps} />}>
            Reset
          </Button>
        </ExecutionBar>
      </ControlBar>
      <Legend aria-label="Bar colors">
        {legend.map(([label, color]) => (
          <li key={label}>
            <i style={{ background: color }} />
            {label}
          </li>
        ))}
        <li className="timing" aria-live="polite">
          {Math.round(compareTime)} ms per comparison · {Math.round(swapTime)} ms per swap
        </li>
      </Legend>
    </div>
  );
}
