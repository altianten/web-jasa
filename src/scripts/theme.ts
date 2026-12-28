type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const THEME_COLORS: Record<Theme, string> = { light: "#f3f6f2", dark: "#0b1613" };

const root = document.documentElement;
const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const systemDarkMode = matchMedia("(prefers-color-scheme: dark)");

const getCurrentTheme = (): Theme => (root.dataset.theme === "dark" ? "dark" : "light");

const readSavedTheme = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const saveTheme = (theme: Theme): void => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Penyimpanan diblokir browser: tema tetap berganti, hanya tidak diingat.
  }
};

const applyTheme = (theme: Theme): void => {
  root.dataset.theme = theme;
  themeColorMeta?.setAttribute("content", THEME_COLORS[theme]);
};

const changeTheme = (theme: Theme): void => {
  if (!document.startViewTransition || reducedMotion.matches) {
    applyTheme(theme);
    return;
  }

  root.toggleAttribute("data-theme-changing", true);
  const transition = document.startViewTransition(() => applyTheme(theme));
  transition.finished.finally(() => root.removeAttribute("data-theme-changing"));
};

document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
  const nextTheme: Theme = getCurrentTheme() === "dark" ? "light" : "dark";
  saveTheme(nextTheme);
  changeTheme(nextTheme);
});

systemDarkMode.addEventListener("change", ({ matches }) => {
  if (!readSavedTheme()) changeTheme(matches ? "dark" : "light");
});

applyTheme(getCurrentTheme());
