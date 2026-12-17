"use client";

import { useDarkMode } from "@/hooks/useDarkMode";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useDarkMode();

  return (
    <button
      className={styles.button}
      onClick={toggleTheme}
      aria-label="Cambiar tema"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}