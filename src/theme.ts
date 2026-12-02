export type Theme = 'light' | 'dark'
export const themeKey = 'project100:021:theme:v1'
export function readTheme(): { theme: Theme; warning: string } {
  try {
    const stored = localStorage.getItem(themeKey)
    if (stored === 'light' || stored === 'dark') return { theme: stored, warning: '' }
    return { theme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', warning: stored === null ? '' : 'Saved theme preference was not recognized. Choose a theme to replace it.' }
  } catch {
    return { theme: 'light', warning: 'Theme storage is unavailable. Your choice will last for this visit.' }
  }
}
export function saveTheme(theme: Theme): string {
  try { localStorage.setItem(themeKey, theme); return '' }
  catch { return 'Theme could not be saved. Your choice will last for this visit.' }
}
