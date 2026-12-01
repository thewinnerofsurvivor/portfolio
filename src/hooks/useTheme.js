import { useCallback, useEffect, useState } from "react";

const THEME_COLORS = { dark: "#0b0f1a", light: "#f7f8fb" };

/**
 * Light / dark theme. The initial theme is applied before first paint by the
 * inline script in index.html; this hook reads it, keeps <html data-theme> and
 * the theme-color meta tag in sync, and follows the OS preference until the
 * visitor picks a theme themselves.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = THEME_COLORS[theme];
  }, [theme]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      if (!localStorage.getItem("theme")) setTheme(e.matches ? "dark" : "light");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      return next;
    });
  }, []);

  return [theme, toggleTheme];
}
