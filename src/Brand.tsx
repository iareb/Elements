import { hrefOf } from './route.ts'
import { strings } from './strings.ts'

/** The name, with the figure of I.1, as a way back to the home page */
export function Brand() {
  return (
    <a className="brand" href={hrefOf({ page: 'home' })}>
      <svg width="34" height="34" viewBox="-3 -3.1 6 6" aria-hidden="true">
        <circle cx="-1" cy="0.6" r="2" />
        <circle cx="1" cy="0.6" r="2" />
        <path d="M-1 0.6L1 0.6L0 -1.132Z" />
      </svg>
      <span className="brand-name">{strings.appName}</span>
    </a>
  )
}
