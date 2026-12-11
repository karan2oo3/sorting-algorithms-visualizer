import React from "react";
import styled from "styled-components";
import { createMuiTheme, ThemeProvider } from "@material-ui/core/styles";
import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { Controller } from "./components/Controller";
import { AlgoDisplay } from "./components/AlgoDisplay";
import { sortedColor } from "./common/config";

const theme = createMuiTheme({
  palette: {
    primary: { main: sortedColor },
    text: { primary: "#171717", secondary: "#525252" },
  },
  typography: {
    fontFamily: "var(--sans)",
    button: { textTransform: "none", fontWeight: 500, fontSize: 14 },
  },
  shape: { borderRadius: 8 },
  props: {
    MuiButtonBase: { disableRipple: true },
  },
  overrides: {
    MuiButton: {
      root: { height: 40, padding: "0 16px" },
      outlined: { padding: "0 16px", borderColor: "var(--line-strong)" },
    },
    MuiTab: {
      root: {
        minWidth: 0,
        "@media (min-width: 600px)": { minWidth: 0 },
        minHeight: 56,
        padding: "0 12px",
        textTransform: "none",
        fontSize: 14,
        fontWeight: 500,
      },
      textColorPrimary: { color: "var(--text-secondary)" },
    },
    MuiTabs: { root: { minHeight: 56 } },
    MuiOutlinedInput: { notchedOutline: { borderColor: "var(--line-strong)" } },
    MuiInputBase: { input: { fontFamily: "var(--mono)", fontSize: 13 } },
    MuiSlider: { root: { padding: "12px 0" } },
  },
});

const Main = styled.main`
  max-width: var(--page-width);
  margin: 0 auto;
  padding: 24px 32px 0;
  display: grid;
  row-gap: 24px;

  @media (max-width: 720px) {
    padding: 16px 16px 0;
  }
`;

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <NavBar />
      <Main>
        <Controller />
        <AlgoDisplay />
      </Main>
      <Footer />
    </ThemeProvider>
  );
}
