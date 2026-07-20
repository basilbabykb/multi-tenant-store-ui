/** Best-effort color-name -> swatch hex map for the variant colors used across the mock catalog. */
const COLOR_SWATCHES: Record<string, string> = {
  silver: '#c0c0c0',
  black: '#111111',
  'space grey': '#4b4b4e',
  blue: '#2563eb',
  white: '#ffffff',
  gold: '#d4af37',
  'antique gold': '#9c7a3c',
  'rose gold': '#b76e79',
  red: '#dc2626',
  green: '#16a34a',
  cream: '#f5f0e1',
  grey: '#9ca3af',
  khaki: '#c3b091',
  tan: '#d2b48c'
};

export function swatchColor(name: string): string | null {
  return COLOR_SWATCHES[name.trim().toLowerCase()] ?? null;
}
