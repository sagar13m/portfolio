import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");

  // The inline script in index.html has already applied any saved theme.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#0b0a16" : "#f7f6fd");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable in private browsing; the toggle still works.
    }
    setTheme(next);
  };

  return { theme, toggle };
}
