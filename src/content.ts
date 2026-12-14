// The lessons, as the Vite plugin loaded and checked them at build time (scripts/content-plugin.ts).

import bundle from 'virtual:content'
import { fromBundle } from './engine/lesson/bundle.ts'

export const content = fromBundle(bundle)
