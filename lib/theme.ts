/**
 * The dynamic theme model. These three colors are what the builder edits.
 * They are mapped to CSS custom properties and exposed to Tailwind as
 * `bg-background`, `text-primary`, `text-secondary`, etc. (see app/globals.css).
 */
export type Theme = {
  /** Page background color */
  background: string;
  /** Primary text / accent color */
  primary: string;
  /** Secondary / muted text color */
  secondary: string;
  /** Optional full-bleed background video (public URL). Empty = aurora only. */
  videoUrl?: string;
  /** Top scroll-progress bar color (defaults to primary). */
  scrollbar?: string;
  /** Highlight background when selecting text (defaults to primary). */
  selectionBg?: string;
  /** Text color when selecting text (defaults to background). */
  selectionText?: string;
};

/** Romantic modern "Pink" default palette. */
export const DEFAULT_THEME: Theme = {
  background: "#fff5f7",
  primary: "#d6336c",
  secondary: "#8a5a6d",
};

/** A few ready-made palettes the builder can offer as presets. */
export const THEME_PRESETS: Record<string, Theme> = {
  Blush: DEFAULT_THEME,
  Sunset: { background: "#fff7ed", primary: "#db2777", secondary: "#9a6b5a" },
  Lavender: { background: "#faf5ff", primary: "#9333ea", secondary: "#6d5a8a" },
  Midnight: { background: "#0f0a14", primary: "#f472b6", secondary: "#c4b5d8" },
};

/** Maps a Theme to the CSS variables consumed by globals.css.
 *  Optional vars are only emitted when set; globals.css supplies defaults. */
export function themeToCssVars(theme: Theme): Record<string, string> {
  const v: Record<string, string> = {
    "--bg": theme.background,
    "--primary": theme.primary,
    "--secondary": theme.secondary,
  };
  if (theme.scrollbar) v["--scrollbar"] = theme.scrollbar;
  if (theme.selectionBg) v["--selection-bg"] = theme.selectionBg;
  if (theme.selectionText) v["--selection-text"] = theme.selectionText;
  return v;
}

/** Serialize theme vars as a CSS declaration string (for an inline <style>). */
export function themeToCssText(theme: Theme): string {
  return Object.entries(themeToCssVars(theme))
    .map(([k, val]) => `${k}:${val}`)
    .join(";");
}

/** Imperatively apply a theme to the document (used by ThemeProvider). */
export function applyTheme(theme: Theme, el: HTMLElement = document.documentElement) {
  for (const [key, value] of Object.entries(themeToCssVars(theme))) {
    el.style.setProperty(key, value);
  }
}
