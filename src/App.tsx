import { useEffect } from 'react'
import { content } from './content.ts'
import { resolveAddress } from './engine/lesson/state.ts'
import { Home } from './home/Home.tsx'
import { StagePage } from './home/StagePage.tsx'
import { ComingSoon } from './reader/ComingSoon.tsx'
import { Consulta } from './reader/Consulta.tsx'
import { LessonReader } from './reader/LessonReader.tsx'
import { useRoute, useScrollMemory } from './navigation.ts'
import { hrefOf } from './route.ts'
import { strings } from './strings.ts'
import { stageOf } from './stages.ts'
import { ThemeButton } from './ThemeButton.tsx'
import { TopicsButton } from './Topics.tsx'

export function App() {
  const route = useRoute()
  useScrollMemory()
  const found = route.page === 'lesson' ? resolveAddress(content, route.address) : undefined
  const tools = (
    <>
      <ThemeButton />
      <TopicsButton
        current={route.page === 'lesson' ? route.address.split('/')[0] : undefined}
        reading={Boolean(found)}
      />
    </>
  )
  if (route.page === 'consulta') return <Consulta query={route.query} tools={tools} />
  if (route.page === 'stage')
    return stageOf(route.theme) ? (
      <StagePage key={route.theme} theme={route.theme} tools={tools} />
    ) : (
      <NotFound address={`tappa/${route.theme}`} />
    )
  if (route.page === 'lesson') {
    if (found)
      // A new lesson starts with its own figures; the same lesson keeps its points between sections
      return (
        <LessonReader
          key={found.lesson.def.id}
          lesson={found.lesson}
          section={found.section}
          step={found.step}
          highlight={route.highlight}
          tools={tools}
        />
      )
    // A lesson to come has the address it will have once written
    if (Object.hasOwn(content.catalogue.cards, route.address))
      return <ComingSoon key={route.address} id={route.address} tools={tools} />
    return <NotFound address={route.address} />
  }
  return <Home tools={tools} />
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
