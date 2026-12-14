// Stable addresses in the URL's hash, so they work on GitHub Pages without a server:
// #/i1/proof/circle-a opens a step, #/consulta?q=cerchio a search. Every change of address is
// a new entry in the browser's history, so Back retraces the navigation.

export type Route =
  | { page: 'home' }
  | { page: 'consulta'; query: string }
  /** highlight: opened from "Consulta", with the essential text marked */
  | { page: 'lesson'; address: string; highlight: boolean }

export function parseRoute(hash: string): Route {
  const [path = '', search = ''] = hash.replace(/^#\/?/, '').split('?')
  const params = new URLSearchParams(search)
  const address = path.replace(/\/+$/, '')
  if (address === '') return { page: 'home' }
  if (address === 'consulta') return { page: 'consulta', query: params.get('q') ?? '' }
  return {
    page: 'lesson',
    address: decodeURIComponent(address),
    highlight: params.has('evidenzia'),
  }
}

export function hrefOf(route: Route): string {
  switch (route.page) {
    case 'home':
      return '#/'
    case 'consulta':
      return route.query ? `#/consulta?q=${encodeURIComponent(route.query)}` : '#/consulta'
    case 'lesson':
      return `#/${route.address}${route.highlight ? '?evidenzia' : ''}`
  }
}
