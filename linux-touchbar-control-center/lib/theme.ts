/**
 * Theme-driven colours (generic semantic slots).
 *
 * The theme is an independent source of truth: it exposes reusable, semantic
 * colour slots (primary / onPrimary, surface / surfaceVariant, backgrounds,
 * text tiers, status colors, borders, effects). Layers map their own UI onto
 * these slots, so the theme never depends on any specific layer.
 *
 * Reads THEME.colours from the user's config (see config.blueprint.ts).
 */
import { THEME } from './utils/configLoader';
import { THEMES } from './themes';

export interface ThemeColours {
  primary: string;
  primaryHover: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  border: string;
  borderWidth: number;
  divider: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  overlay: string;
  shadow: string;
}

const DEFAULT_THEME = 'macos';

export function resolveTheme(
  theme: string,
  useCustomColors: boolean,
  customColors: Partial<ThemeColours>,
): ThemeColours {
  const palette = THEMES[theme] ?? THEMES[DEFAULT_THEME];
  return useCustomColors ? { ...palette, ...customColors } : palette;
}

/** The active colour palette, resolved from THEME.theme by name. */
export const SELECTED_THEME: ThemeColours = resolveTheme(
  THEME.theme,
  THEME.useCustomColors,
  THEME.customColors,
);

/** Hex `#rrggbb` → `rgba(r, g, b, a)` for translucent fills from a theme slot. */
export function withAlpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
