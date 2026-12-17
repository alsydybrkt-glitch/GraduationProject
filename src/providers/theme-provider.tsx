"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

import { DEFAULT_THEME, THEME_COLORS, THEME_STORAGE_KEY, isTheme, type ResolvedTheme, type Theme } from "@/lib/theme/theme";

type ThemeContextValue = {
  theme: Theme;

  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const CHANGE_EVENT = "intelliscan-theme-change";
const MEDIA_QUERY = "(prefers-color-scheme: light)";

function readTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function systemTheme(): ResolvedTheme {
  return window.matchMedia(MEDIA_QUERY).matches ? "light" : "dark";
}

function resolveTheme(theme: Theme): ResolvedTheme {
  return theme === "system" ? systemTheme() : theme;
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(MEDIA_QUERY);
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  media.addEventListener("change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
    media.removeEventListener("change", onChange);
  };
}

/** Resolved theme is part of the snapshot string so OS changes re-render consumers while on "system". */
function getSnapshot() {
  const theme = readTheme();
  return `${theme}|${resolveTheme(theme)}`;
}
const getServerSnapshot = () => `${DEFAULT_THEME}|${DEFAULT_THEME}`;

function applyTheme(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[resolved]);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // useSyncExternalStore renders the server value during hydration, then re-renders with the real one: no mismatch warning.
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [theme, resolvedTheme] = snapshot.split("|") as [Theme, ResolvedTheme];

  useLayoutEffect(() => applyTheme(resolveTheme(readTheme())), [resolvedTheme]);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode): the choice still applies for this session through the event below */
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}
