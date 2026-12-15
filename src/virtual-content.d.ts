declare module 'virtual:content' {
  const bundle: import('./engine/lesson/bundle.ts').ContentBundle
  export default bundle
}

/** The version in package.json, written by Vite (vite.config.ts) */
declare const __APP_VERSION__: string
