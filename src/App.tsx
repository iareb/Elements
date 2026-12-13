import { EquilateralPreview } from './EquilateralPreview.tsx'
import { strings } from './strings.ts'

const REPO = 'https://github.com/iareb/Elements'

export function App() {
  return (
    <main className="home">
      <h1>{strings.appName}</h1>
      <p className="tagline">{strings.tagline}</p>
      <EquilateralPreview />
      <p className="status">{strings.status}</p>
      <nav className="links">
        <a href={REPO}>{strings.sourceLink}</a>
        <a href={`${REPO}/blob/main/docs/roadmap.md`}>{strings.roadmapLink}</a>
      </nav>
    </main>
  )
}
