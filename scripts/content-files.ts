// Reads the content folder from disk into the shape loadContent expects.

import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import {
  LANGUAGES,
  type ContentFiles,
  type Language,
  type SourceFile,
} from '../src/engine/lesson/load.ts'

export function readContentFiles(root: string, cwd = process.cwd()): ContentFiles {
  const read = (...parts: string[]): SourceFile => {
    const path = join(root, ...parts)
    return { path: relative(cwd, path).replaceAll('\\', '/'), text: readFileSync(path, 'utf8') }
  }
  const perLanguage = (make: (lang: Language) => SourceFile) =>
    Object.fromEntries(LANGUAGES.map((l) => [l, make(l)])) as Record<Language, SourceFile>

  const lessonsDir = join(root, 'lessons')
  const lessons = readdirSync(lessonsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()
    .map((name) => ({
      yaml: read('lessons', name, 'lesson.yaml'),
      texts: perLanguage((l) => read('lessons', name, `${l}.md`)),
    }))

  return {
    sources: read('sources.yaml'),
    register: read('register.yaml'),
    references: read('references.yaml'),
    referenceTexts: perLanguage((l) => read(`references.${l}.md`)),
    catalogue: read('catalogue.yaml'),
    catalogueTexts: perLanguage((l) => read(`catalogue.${l}.md`)),
    lessons,
  }
}
