import { pickLayout, useLayout, type Layout } from './layout.ts'
import { strings } from './strings.ts'

const ALL = Object.keys(strings.layouts) as Layout[]

/**
 * The layouts a lesson can have. On a narrow screen side by side already is the figure on
 * top, so the two are one choice there. It is kept as side by side: with the phone turned, the
 * figure on top would have hardly any height left.
 */
export function LayoutChoice({ narrow = false }: { narrow?: boolean }) {
  const layout = useLayout()
  return (
    <label className="layout-choice">
      <span className={narrow ? undefined : 'visually-hidden'}>{strings.layout}</span>
      <select
        value={narrow && layout === 'top' ? 'side' : layout}
        onChange={(e) => pickLayout(e.target.value as Layout)}
      >
        {ALL.filter((l) => !narrow || l !== 'top').map((l) => (
          <option key={l} value={l}>
            {strings.layouts[narrow && l === 'side' ? 'top' : l]}
          </option>
        ))}
      </select>
    </label>
  )
}
