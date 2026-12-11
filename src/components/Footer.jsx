import React from "react";
import styled from "styled-components";

const FooterDiv = styled.footer`
  max-width: var(--page-width);
  margin: 0 auto;
  padding: 24px 32px 32px;
  font-size: 13px;
  line-height: 20px;
  color: var(--text-muted);

  & a {
    color: var(--text-secondary);
  }
`;

export function Footer() {
  return (
    <FooterDiv>
      Built by Karan Kumar ·{" "}
      <a href="https://github.com/karan2oo3/sorting-algorithms-visualizer">Source on GitHub</a>
    </FooterDiv>
  );
}
