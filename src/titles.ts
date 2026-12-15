// What to call an address of the content: "La somma degli angoli di un triangolo · Enunciato"

import { content } from './content.ts'
import { resolveAddress } from './engine/lesson/state.ts'
import { LANG } from './strings.ts'

/** undefined: the content has no such address, or no longer has it */
export function titleOf(address: string): string | undefined {
  const found = resolveAddress(content, address)
  if (!found) return undefined
  const { title, blocks } = found.lesson.texts[LANG]
  const part = (key: string) => blocks.get(key)?.fields.title
  return [
    title,
    address.includes('/') && part(`section ${found.section.id}`),
    found.step && part(`step ${found.step.id}`),
  ]
    .filter(Boolean)
    .join(' · ')
}
