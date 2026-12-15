import { strings } from './strings.ts'

/** The level of a section, in words and as four marks: how far along the path it stands */
export function Level({ level }: { level: number }) {
  return (
    <span className="level">
      <span className="level-marks" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={n <= level ? 'on' : undefined} />
        ))}
      </span>
      {strings.level(level)}
    </span>
  )
}
