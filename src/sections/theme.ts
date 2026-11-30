
type ThemeName = "dark" | "light" | "purple";

interface Theme {
  background: string;
  foreground: string;
  secondary: string;
  accent: string;
  surface: string;
  border: string;
}

const themes: Record<ThemeName, Theme> = {
  dark: {
    background: "#070707",
    foreground: "#ffffff",
    secondary: "#767575",
    accent: "#9963b7",
    surface: "#151515",
    border: "rgba(255,255,255,0.15)",
  },

  light: {
    background: "#f5f5f5",
    foreground: "#111111",
    secondary: "#666666",
    accent: "#8050a8",
    surface: "#ffffff",
    border: "rgba(0,0,0,0.15)",
  },

  purple: {
    background: "#100a18",
    foreground: "#ffffff",
    secondary: "#b5a5c5",
    accent: "#c084fc",
    surface: "#21152d",
    border: "rgba(255,255,255,0.15)",
  },
};

export function setTheme(themeName: ThemeName): void {
  const theme = themes[themeName];
  const root = document.documentElement;

  Object.entries(theme).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });

  document.body.dataset.theme = themeName;
}

export function getCurrentTheme(): ThemeName {
  return (document.body.dataset.theme as ThemeName) || "dark";
}
