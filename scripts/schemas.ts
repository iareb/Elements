// The JSON Schemas of the content files, from the zod definitions. Editors that read them
// (VS Code with the YAML extension) give hints and flag mistakes while a lesson is written.

import { z } from 'zod'
import {
  catalogueDef,
  lessonDef,
  referencesDef,
  registerDef,
  sourcesDef,
} from '../src/engine/lesson/schema.ts'

/** File name in content/schema/ → its text */
export function jsonSchemas(): Record<string, string> {
  const text = (schema: z.ZodType) =>
    JSON.stringify(z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }), null, 2) + '\n'
  return {
    'lesson.schema.json': text(lessonDef),
    'catalogue.schema.json': text(catalogueDef),
    'references.schema.json': text(referencesDef),
    'sources.schema.json': text(sourcesDef),
    'register.schema.json': text(registerDef),
  }
}
