"use client";

import { useTheme } from "./ThemeProvider";
import styles from "./Navbar.module.css";

export default function Navbar(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.badge}>DPS104</span>
          <h1 className={styles.title}>Guia 3 - Componentes React con TypeScript</h1>
        </div>

        <button
          type="button"
          className={styles.switch}
          onClick={toggleTheme}
          aria-label={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
          aria-pressed={isDark}
        >
          <span className={styles.switchTrack}>
            <span className={`${styles.switchThumb} ${isDark ? styles.switchThumbDark : ""}`} />
          </span>
          <span className={styles.switchLabel}>{isDark ? "Oscuro" : "Claro"}</span>
        </button>
      </div>
    </header>
  );
}
