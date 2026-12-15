import { strings } from './strings.ts'
import { pickTheme, useTheme } from './theme.ts'

/** Switches between the light and the dark theme; it shows the one it switches to. */
export function ThemeButton() {
  const other = useTheme() === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="theme-button"
      aria-label={strings.switchTheme[other]}
      title={strings.switchTheme[other]}
      onClick={() => pickTheme(other)}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        {other === 'light' ? (
          <>
            <circle cx="10" cy="10" r="3.5" />
            <path d="M10 1.5v2.5M10 16v2.5M1.5 10h2.5M16 10h2.5M4 4l1.8 1.8M14.2 14.2l1.8 1.8M4 16l1.8-1.8M14.2 5.8l1.8-1.8" />
          </>
        ) : (
          <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7z" />
        )}
      </svg>
    </button>
  )
}
