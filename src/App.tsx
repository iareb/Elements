import { useEffect } from 'react'
import { content } from './content.ts'
import { resolveAddress } from './engine/lesson/state.ts'
import { Consulta } from './reader/Consulta.tsx'
import { LessonReader } from './reader/LessonReader.tsx'
import { useRoute } from './navigation.ts'
import { hrefOf } from './route.ts'
import { LANG, strings } from './strings.ts'
import { ThemeButton } from './ThemeButton.tsx'

const REPO = 'https://github.com/iareb/Elements'

export function App() {
  const route = useRoute()
  if (route.page === 'consulta') return <Consulta query={route.query} tools={<ThemeButton />} />
  if (route.page === 'lesson') {
    const found = resolveAddress(content, route.address)
    if (!found) return <NotFound address={route.address} />
    // A new lesson starts with its own figures; the same lesson keeps its points between sections
    return (
      <LessonReader
        key={found.lesson.def.id}
        lesson={found.lesson}
        section={found.section}
        step={found.step}
        highlight={route.highlight}
        tools={<ThemeButton />}
      />
    )
  }
  return <Home />
}

function Home() {
  useEffect(() => {
    document.title = strings.appName
  }, [])
  return (
    <main className="home">
      <div className="home-tools">
        <ThemeButton />
      </div>
      <h1>{strings.appName}</h1>
      <p className="tagline">{strings.tagline}</p>
      <p>
        <a className="button" href={hrefOf({ page: 'consulta', query: '' })}>
          {strings.consulta}
        </a>
      </p>
      <h2>{strings.lessonsHeading}</h2>
      <ul className="lessons">
        {[...content.lessons.values()].map((l) => (
          <li key={l.def.id}>
            <a href={hrefOf({ page: 'lesson', address: l.def.id, highlight: false })}>
              {l.texts[LANG].title}
            </a>
          </li>
        ))}
      </ul>
      <p className="status">{strings.status}</p>
      <nav className="links">
        <a href={REPO}>{strings.sourceLink}</a>
        <a href={`${REPO}/blob/main/docs/roadmap.md`}>{strings.roadmapLink}</a>
      </nav>
    </main>
  )
}

function NotFound({ address }: { address: string }) {
  useEffect(() => {
    document.title = `${strings.notFound} · ${strings.appName}`
  }, [])
  return (
    <main className="home">
      <h1>{strings.notFound}</h1>
      <p>{strings.notFoundAddress(address)}</p>
      <a href={hrefOf({ page: 'home' })}>{strings.backHome}</a>
    </main>
  )
}
