export type ThemeMode = "light" | "dark";

export const COLORS = {
  light: {
    background: "#f7f7f9",
    surface: "#ffffff",
    surfaceElevated: "#ffffff",
    textPrimary: "#1a1a1a",
    textSecondary: "#6b6b6b",
    textOnPrimary: "#ffffff",
    border: "#e5e5ea",
    primary: "#e91e63",
    primaryDark: "#c2185b",
    success: "#4caf50",
    warning: "#ff9800",
    error: "#f44336",
    disabled: "#d3d3d3",
    cardBackground: "#ffffff",
    overlay: "rgba(0,0,0,0.45)",
  },
  dark: {
    background: "#121212",
    surface: "#1e1e1e",
    surfaceElevated: "#2a2a2a",
    textPrimary: "#f5f5f5",
    textSecondary: "#a9a9a9",
    textOnPrimary: "#ffffff",
    border: "#333333",
    primary: "#ff4081",
    primaryDark: "#f50057",
    success: "#69f0ae",
    warning: "#ffb74d",
    error: "#ef5350",
    disabled: "#444444",
    cardBackground: "#2a2a2a",
    overlay: "rgba(0,0,0,0.6)",
  },
} as const;

export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const RADIUS = { sm: 8, md: 12, lg: 16, full: 999 };
export const TEXT = {
  h1: { fontSize: 28, fontWeight: "bold" as const },
  h2: { fontSize: 22, fontWeight: "bold" as const },
  body: { fontSize: 16 },
  caption: { fontSize: 13, fontWeight: "500" as const },
};
