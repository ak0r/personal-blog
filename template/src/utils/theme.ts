const THEME_KEY = "theme";

export const LIGHT = "light";
export const DARK = "dark";

export type Theme = typeof LIGHT | typeof DARK;

declare global {
  interface Window {
    __theme?: {
      value: Theme;
    };
  }
}

export function getTheme(): Theme {
  return window.__theme?.value ?? getPreferredTheme();
}

export function setTheme(
  theme: Theme,
  persist = true,
) {
  applyTheme(theme);

  if (persist) {
    localStorage.setItem(THEME_KEY, theme);
  }

  window.dispatchEvent(
    new CustomEvent("themechange", {
      detail: theme,
    }),
  );
}

export function toggleTheme() {
  setTheme(
    getTheme() === LIGHT
      ? DARK
      : LIGHT,
  );
}

function getPreferredTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY) as Theme | null;

  if (stored) return stored;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? DARK
    : LIGHT;
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.pfTheme = theme;
  // satteri-callouts' dark theme is gated on a `.dark` class ancestor, not
  // our data-theme attribute — kept in sync purely for that vendor CSS's
  // sake, not used as our own theme switch.
  document.documentElement.classList.toggle("dark", theme === DARK);
  document.documentElement.style.colorScheme = theme;

  window.__theme = { value: theme };

  updateThemeColor();
}

function updateThemeColor() {
  const background = getComputedStyle(document.documentElement)
    .getPropertyValue("--background")
    .trim();

  document
    .querySelector("meta[name='theme-color']")
    ?.setAttribute("content", background);
}

function setupThemeToggle() {
  document
    .querySelector<HTMLButtonElement>("[data-theme-toggle]")
    ?.addEventListener("click", toggleTheme);
}

export function initTheme() {
  applyTheme(getPreferredTheme());

  setupThemeToggle();
}

initTheme();

document.addEventListener(
  "astro:after-swap",
  initTheme,
);

window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", ({ matches }) => {
    if (localStorage.getItem(THEME_KEY)) return;

    setTheme(
      matches ? DARK : LIGHT,
      false,
    );
  });