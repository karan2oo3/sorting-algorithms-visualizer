import React from "react";
import styled from "styled-components";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import { FiGithub } from "react-icons/fi";
import { sortingAlgorithms } from "../common/config";
import { useData } from "../common/store";
import shallow from "zustand/shallow";

function a11yProps(index: number) {
  return {
    id: `scrollable-auto-tab-${index}`,
    "aria-controls": `scrollable-auto-tabpanel-${index}`,
  };
}

const Header = styled.header`
  background: var(--surface);
  border-bottom: 1px solid var(--line);
`;

const Inner = styled.div`
  max-width: var(--page-width);
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  align-items: center;
  column-gap: 32px;
  min-height: 56px;

  @media (max-width: 720px) {
    padding: 0 16px;
    flex-wrap: wrap;
  }
`;

const Wordmark = styled.h1`
  margin: 0;
  font-size: 16px;
  line-height: 56px;
  font-weight: 600;
  white-space: nowrap;
`;

const TabsWrap = styled.div`
  min-width: 0;

  @media (max-width: 720px) {
    order: 3;
    flex-basis: 100%;
  }
`;

const SourceLink = styled.a`
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  column-gap: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: 6px;
  transition: color 160ms var(--ease);

  &:hover {
    color: var(--text);
  }
`;

export function NavBar() {
  const [algorithm, setAlgorithm] = useData(
    (state) => [state.algorithm, state.setAlgorithm],
    shallow,
  );

  return (
    <Header>
      <Inner>
        <Wordmark>Sorting Visualizer</Wordmark>
        <TabsWrap>
          <Tabs
            value={algorithm}
            onChange={(event, id) => setAlgorithm(id)}
            indicatorColor="primary"
            textColor="primary"
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Sorting algorithm"
          >
            {sortingAlgorithms.map((algorithm, idx) => (
              <Tab
                label={algorithm.title}
                {...a11yProps(idx)}
                key={algorithm.title}
              />
            ))}
            <Tab label="All six" {...a11yProps(sortingAlgorithms.length)} />
          </Tabs>
        </TabsWrap>
        <SourceLink href="https://github.com/karan2oo3/sorting-algorithms-visualizer">
          <FiGithub size={16} strokeWidth={1.5} aria-hidden="true" />
          Source
        </SourceLink>
      </Inner>
    </Header>
  );
}
