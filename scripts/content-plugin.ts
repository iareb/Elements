// The content, loaded and checked when Vite builds or serves the site. `import content from
// 'virtual:content'` gives the browser the checked content (src/engine/lesson/bundle.ts).
// Any problem stops the build, with the same messages as pnpm lessons; in pnpm dev the page
// reloads when a content file changes.

import { join, resolve } from 'node:path'
import type { Plugin } from 'vite'
import { toBundle } from '../src/engine/lesson/bundle.ts'
import { loadContent } from '../src/engine/lesson/load.ts'
import type { Problem } from '../src/engine/lesson/problems.ts'
import { readContentFiles } from './content-files.ts'

const ID = 'virtual:content'
const RESOLVED = '\0' + ID

export function formatProblems(problems: Problem[]): string {
  return problems
    .map(
      (p) =>
        `${p.line ? `${p.file}:${p.line}` : p.file}${p.where ? `  (${p.where})` : ''}\n    ${p.message}`,
    )
    .join('\n')
}

export function contentPlugin(root = 'content'): Plugin {
  const dir = resolve(root)
  return {
    name: 'elements-content',
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load(id) {
      if (id !== RESOLVED) return
      const files = readContentFiles(dir)
      for (const f of [
        files.sources,
        files.register,
        files.references,
        ...Object.values(files.referenceTexts),
        files.catalogue,
        ...Object.values(files.catalogueTexts),
      ])
        this.addWatchFile(resolve(f.path))
      for (const l of files.lessons)
        for (const f of [l.yaml, ...Object.values(l.texts)]) this.addWatchFile(resolve(f.path))
      const { content, problems } = loadContent(files)
      if (!content)
        this.error(`${problems.length} problem(s) in the content:\n${formatProblems(problems)}`)
      return `export default ${JSON.stringify(toBundle(content))}`
    },
    handleHotUpdate({ file, server }) {
      if (!resolve(file).startsWith(join(dir, ''))) return
      const mod = server.moduleGraph.getModuleById(RESOLVED)
      if (mod) server.moduleGraph.invalidateModule(mod)
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}
