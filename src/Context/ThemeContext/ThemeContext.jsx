import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../../Hooks/localStorage.js";

const ThemeContext = createContext(undefined); // set as undefined to make it easier to catch error

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  useEffect(() => {
    const root = window.document.documentElement;
    root.removeAttribute("class");
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error("useTheme must be inside a ThemeProvider");
  }

  return context;
}
