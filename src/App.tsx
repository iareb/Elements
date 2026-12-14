import { lazy, Suspense } from 'react'
import { EquilateralPreview } from './EquilateralPreview.tsx'
import { strings } from './strings.ts'

const REPO = 'https://github.com/iareb/Elements'

// Spike sphere-r3f: three.js and React Three Fiber load only at #sphere
const SphereSpike = lazy(() => import('./spikes/SphereSpike.tsx'))

export function App() {
  if (window.location.hash === '#sphere')
    return (
      <Suspense fallback={null}>
        <SphereSpike />
      </Suspense>
    )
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
