import React from "react";
import styled from "styled-components";
import type { Algorithm } from "../common/config";

const Card = styled.section`
  margin-top: 16px;
  padding: 16px 20px 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

  & h2 {
    margin: 0 0 8px;
    font-size: 15px;
    line-height: 20px;
    font-weight: 500;
  }
  & p {
    margin: 0;
    max-width: 68ch;
    color: var(--text-secondary);
  }
`;

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px 24px;
  margin: 16px 0 0;

  & dt {
    font-size: 12px;
    line-height: 16px;
    color: var(--text-muted);
  }
  & dd {
    margin: 4px 0 0;
    font-family: var(--mono);
    font-size: 13px;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  line-height: 20px;

  & th,
  & td {
    padding: 8px 12px;
    text-align: left;
    border-bottom: 1px solid var(--line);
    white-space: nowrap;
  }
  & thead th {
    font-weight: 500;
    color: var(--text-muted);
  }
  & tbody th {
    font-weight: 500;
  }
  & td {
    font-family: var(--mono);
  }
  & tbody tr:last-child > * {
    border-bottom: 0;
  }
`;

const Scroll = styled.div`
  overflow-x: auto;
  margin: 8px -12px 0;
`;

const columns: [keyof Pick<Algorithm, "best" | "average" | "worst" | "space">, string][] = [
  ["best", "Best time"],
  ["average", "Average time"],
  ["worst", "Worst time"],
  ["space", "Extra space"],
];

const stableText = (algo: Algorithm) => (algo.stable ? "Yes" : "No");

export function AlgoInfo({ algo }: { algo: Algorithm }) {
  return (
    <Card aria-labelledby="algo-info-title">
      <h2 id="algo-info-title">How {algo.title.toLowerCase()} sort works</h2>
      <p>{algo.about}</p>
      <Facts>
        {columns.map(([key, label]) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{algo[key]}</dd>
          </div>
        ))}
        <div>
          <dt>Stable</dt>
          <dd>{stableText(algo)}</dd>
        </div>
      </Facts>
    </Card>
  );
}

export function ComplexityTable({ algorithms }: { algorithms: Algorithm[] }) {
  return (
    <Card aria-labelledby="complexity-title">
      <h2 id="complexity-title">Complexity of these implementations</h2>
      <p>n is the number of values. Stable sorts keep equal values in their original order.</p>
      <Scroll>
        <Table>
          <thead>
            <tr>
              <th scope="col">Algorithm</th>
              {columns.map(([key, label]) => (
                <th scope="col" key={key}>
                  {label}
                </th>
              ))}
              <th scope="col">Stable</th>
            </tr>
          </thead>
          <tbody>
            {algorithms.map((algo) => (
              <tr key={algo.name}>
                <th scope="row">{algo.title} sort</th>
                {columns.map(([key]) => (
                  <td key={key}>{algo[key]}</td>
                ))}
                <td>{stableText(algo)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Scroll>
    </Card>
  );
}
