import { createTheme } from "@mui/material/styles";

const ink = "#18313b";
const mutedInk = "#52636a";
const forest = "#315b4b";
const paper = "#ffffff";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: ink,
      dark: "#10242c",
      contrastText: "#ffffff",
    },
    secondary: {
      main: forest,
      dark: "#244536",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f4f6f5",
      paper,
    },
    text: {
      primary: ink,
      secondary: mutedInk,
    },
    divider: "#dce3e0",
    success: {
      main: "#315b4b",
      contrastText: "#ffffff",
    },
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: '"DM Sans", "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Manrope", "DM Sans", sans-serif',
      fontWeight: 800,
      letterSpacing: "-0.045em",
      lineHeight: 1.08,
    },
    h2: {
      fontFamily: '"Manrope", "DM Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.035em",
      lineHeight: 1.15,
    },
    h3: {
      fontFamily: '"Manrope", "DM Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.025em",
      lineHeight: 1.25,
    },
    button: {
      fontWeight: 700,
      textTransform: "none",
      letterSpacing: "0.01em",
    },
    overline: {
      fontWeight: 700,
      letterSpacing: "0.12em",
      lineHeight: 1.5,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
          scrollPaddingTop: "88px",
        },
        body: {
          backgroundColor: "#f4f6f5",
        },
        "::selection": {
          backgroundColor: "#c5d6cd",
          color: ink,
        },
        ":focus-visible": {
          outline: "3px solid #315b4b",
          outlineOffset: 3,
          boxShadow: "0 0 0 5px #ffffff",
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            scrollBehavior: "auto !important",
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
          },
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: "3px solid #315b4b",
            outlineOffset: 3,
            boxShadow: "0 0 0 5px #ffffff",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 7,
          minHeight: 44,
          paddingInline: 18,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          border: "1px solid #dce3e0",
          backgroundImage: "none",
        },
      },
    },
  },
});
