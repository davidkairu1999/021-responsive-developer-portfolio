import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readTheme, saveTheme, themeKey } from './theme'

beforeEach(() => { localStorage.clear(); vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false })) })
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })
describe('theme preference', () => {
  it.each(['light', 'dark'] as const)('reads a stored %s preference', theme => { localStorage.setItem(themeKey, theme); expect(readTheme()).toEqual({ theme, warning: '' }) })
  it('uses the operating system preference when no choice is stored', () => { vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true })); expect(readTheme().theme).toBe('dark') })
  it('falls back to light without matchMedia', () => { vi.stubGlobal('matchMedia', undefined); expect(readTheme().theme).toBe('light') })
  it('rejects and preserves an invalid stored value until an explicit choice', () => { localStorage.setItem(themeKey, 'broken'); expect(readTheme().warning).toContain('not recognized'); expect(localStorage.getItem(themeKey)).toBe('broken'); expect(saveTheme('dark')).toBe(''); expect(localStorage.getItem(themeKey)).toBe('dark') })
  it('reports unavailable reads', () => { vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('unavailable') }); expect(readTheme()).toEqual({ theme: 'light', warning: 'Theme storage is unavailable. Your choice will last for this visit.' }) })
  it('reports failed writes and does not overwrite existing data', () => { localStorage.setItem(themeKey, 'light'); vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota') }); expect(saveTheme('dark')).toContain('could not be saved'); expect(localStorage.getItem(themeKey)).toBe('light') })
  it('does not modify another project storage', () => { localStorage.setItem('project100:022:theme:v1', 'retained'); saveTheme('dark'); expect(localStorage.getItem('project100:022:theme:v1')).toBe('retained') })
})
