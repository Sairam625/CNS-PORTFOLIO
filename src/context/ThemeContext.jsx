import React, { createContext, useContext, useState, useEffect } from "react";
import { sounds } from "../utils/sound";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("cns-upi-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return "dark";
  });

  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem("cns-upi-sound");
      return saved !== "false";
    } catch (e) {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("cns-upi-theme", theme);
    } catch (e) {}
  }, [theme]);

  useEffect(() => {
    sounds.toggle(soundEnabled);
    try {
      localStorage.setItem("cns-upi-sound", String(soundEnabled));
    } catch (e) {}
  }, [soundEnabled]);

  const toggleTheme = () => {
    sounds.playClick();
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) sounds.playPaySuccess();
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === "dark",
        toggleTheme,
        soundEnabled,
        toggleSound
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
