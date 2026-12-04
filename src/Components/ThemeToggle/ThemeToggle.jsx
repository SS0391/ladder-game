import { useTheme } from "../../Context/ThemeContext/ThemeContext";
import Styles from "./ThemeToggle.module.css";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <div className={Styles.toggleWrapper}>
      <span className={!isLight ? Styles.activeLabel : Styles.label}>Dark Mode</span>
      <button className={`{Styles.switchBtn} ${isLight ? Styles.switchLight : ""}`} onClick={toggleTheme} aria-label="Toggle-Dark and Light Mode">
        {isLight ? "☀️" : "🌙"}
      </button>
      <span className={isLight ? Styles.activeLabel : Styles.label}>Light Mode</span>
    </div>
  );
};

export default ThemeToggle;
