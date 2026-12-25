import styled, { keyframes } from "styled-components";

// Plot area: bars stand on a baseline over a faint graph-paper grid.
export const ArrayHolder = styled.div<{ compact?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: flex-end;
  height: ${(props) => (props.compact ? 160 : 260)}px;
  padding: 16px 12px 0;
  border-bottom: 1px solid var(--line-strong);
  position: relative;
  isolation: isolate;

  /* Grid on its own compositor layer, so bar updates don't repaint it. */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image: linear-gradient(var(--grid) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 16px 16px;
    background-position: -1px -1px;
    will-change: transform;
  }
`;

// One slot per array index. Slots are equal width, so a swap animation moves a
// bar by `distance * 100%` of its own width, whatever the panel size.
export const ArrayItem = styled.div`
  flex: 1 1 0;
  max-width: 48px;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  color: var(--bar);
`;

export const Bar = styled.div`
  width: calc(100% - 4px);
  max-width: 32px;
  min-height: 2px;
  border-radius: 4px 4px 2px 2px;
  background: currentColor;
`;

export const BarValue = styled.span`
  font: 400 11px/16px var(--mono);
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);
  margin-bottom: 4px;
  white-space: nowrap;
`;

export const IndexAxis = styled.div`
  display: flex;
  justify-content: center;
  padding: 4px 12px 0;
  font: 400 10px/16px var(--mono);
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);

  & > span {
    flex: 1 1 0;
    max-width: 48px;
    min-width: 0;
    text-align: center;
  }
`;

const LIFT = "-12px";

export const swapAnimation = (distance: number, swapColor: string) => keyframes`
  0% { color: ${swapColor}; }
  10% { transform: translate(0, 0); color: ${swapColor}; }
  30% { transform: translate(0, ${LIFT}); color: ${swapColor}; }
  70% { transform: translate(${-distance * 100}%, ${LIFT}); color: ${swapColor}; }
  99% { transform: translate(${-distance * 100}%, 0); color: ${swapColor}; }
  100% { transform: translate(${-distance * 100}%, 0); }
`;

export const moveAnimation = () => keyframes`
  0% { transform: translate(0, 0); }
  100% { transform: translate(100%, 0); }
`;

// The bar that slides along the baseline.
export const destinationAnimation = (distance: number, swapColor: string) => keyframes`
  0% { color: ${swapColor}; }
  40% { transform: translate(0, 0); color: ${swapColor}; }
  80% { transform: translate(${-distance * 100}%, 0); color: ${swapColor}; }
  99% { transform: translate(${-distance * 100}%, 0); color: ${swapColor}; }
  100% { transform: translate(${-distance * 100}%, 0); }
`;

// The bar that lifts, crosses over and sets down.
export const sourceAnimation = (distance: number, swapColor: string) => keyframes`
  0% { color: ${swapColor}; }
  40% { transform: translate(0, 0); color: ${swapColor}; }
  60% { transform: translate(0, ${LIFT}); color: ${swapColor}; }
  80% { transform: translate(${distance * 100}%, ${LIFT}); color: ${swapColor}; }
  99% { transform: translate(${distance * 100}%, 0); color: ${swapColor}; }
  100% { transform: translate(${distance * 100}%, 0); }
`;
