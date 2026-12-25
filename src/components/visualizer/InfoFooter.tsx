import React from "react";
import styled from "styled-components";

const InfoFlex = styled.dl`
  display: flex;
  column-gap: 20px;
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 20px;

  & > div {
    display: flex;
    column-gap: 8px;
  }
  & dt {
    color: var(--text-secondary);
  }
  & dd {
    margin: 0;
    font-family: var(--mono);
    font-variant-numeric: tabular-nums;
  }
`;

export function InfoFooter({
  swapCount,
  comparisionCount,
}: {
  swapCount: number;
  comparisionCount: number;
}) {
  return (
    <InfoFlex>
      <div>
        <dt>Swaps</dt>
        <dd>{swapCount}</dd>
      </div>
      <div>
        <dt>Comparisons</dt>
        <dd>{comparisionCount}</dd>
      </div>
    </InfoFlex>
  );
}
