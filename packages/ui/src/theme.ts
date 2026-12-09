/**
 * Theme choice: "light", "dark", or "system" (follow the device).
 *
 * The CSS reads `data-theme` on <html>. No attribute means "system". The choice is kept
 * in localStorage under THEME_KEY.
 */
export type Theme = "light" | "dark" | "system";
export const THEME_KEY = "kiff-theme";

/**
 * A tiny script for <head>. It runs before the page paints, so a saved choice is
 * applied with no flash. Without it, saved "dark" would show light for a moment on
 * a light system. Put it in the page head, for example with Void's `headDefaults`.
 */
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export function readTheme(): Theme {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "light" || t === "dark") return t;
  } catch {
    // Storage can be blocked. "system" is a safe answer.
  }
  return "system";
}

export function applyTheme(theme: Theme): void {
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    if (theme === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Not saved, but the theme still applies for this visit.
  }
}
