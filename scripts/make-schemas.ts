// pnpm schemas: writes the JSON Schemas of the content files into content/schema/.
// A test fails when the files there are not what this would write.

import { mkdirSync, writeFileSync } from 'node:fs'
import { jsonSchemas } from './schemas.ts'

mkdirSync('content/schema', { recursive: true })
for (const [name, text] of Object.entries(jsonSchemas())) {
  writeFileSync(`content/schema/${name}`, text)
  console.log(`content/schema/${name}`)
}
