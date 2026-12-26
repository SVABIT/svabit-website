"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  AppearanceMode,
  BrandThemeId,
  DEFAULT_MODE,
  DEFAULT_THEME,
  MODE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  isValidAppearanceMode,
  isValidThemeId,
} from "@/config/themes";

interface ThemeContextValue {
  theme: BrandThemeId;
  mode: AppearanceMode;
  setTheme: (theme: BrandThemeId) => void;
  setMode: (mode: AppearanceMode) => void;
  toggleMode: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function applyAttributes(theme: BrandThemeId, mode: AppearanceMode) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-mode", mode);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<BrandThemeId>(DEFAULT_THEME);
  const [mode, setModeState] = useState<AppearanceMode>(DEFAULT_MODE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const savedMode = window.localStorage.getItem(MODE_STORAGE_KEY);

      const resolvedTheme = isValidThemeId(savedTheme) ? savedTheme : DEFAULT_THEME;
      const resolvedMode = isValidAppearanceMode(savedMode) ? savedMode : DEFAULT_MODE;

      setThemeState(resolvedTheme);
      setModeState(resolvedMode);
      applyAttributes(resolvedTheme, resolvedMode);
    } catch {
      applyAttributes(DEFAULT_THEME, DEFAULT_MODE);
    } finally {
      setMounted(true);
    }
  }, []);

  const setTheme = useCallback((nextTheme: BrandThemeId) => {
    setThemeState(nextTheme);
    if (typeof window !== "undefined") {
      document.documentElement.setAttribute("data-theme", nextTheme);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage quota or privacy-mode errors
      }
    }
  }, []);

  const setMode = useCallback((nextMode: AppearanceMode) => {
    setModeState(nextMode);
    if (typeof window !== "undefined") {
      document.documentElement.setAttribute("data-mode", nextMode);
      try {
        window.localStorage.setItem(MODE_STORAGE_KEY, nextMode);
      } catch {
        // Ignore storage quota or privacy-mode errors
      }
    }
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === "dark" ? "light" : "dark");
  }, [mode, setMode]);

  return (
    <ThemeContext.Provider value={{ theme, mode, setTheme, setMode, toggleMode, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
