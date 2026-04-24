export type Route =
  | { kind: 'home' }
  | { kind: 'companies' }
  | { kind: 'timeline' }
  | { kind: 'prep' }
  | { kind: 'sources' }
  | { kind: 'notFound' }

const routes: Record<string, Route> = {
  '#/': { kind: 'home' },
  '#/firmalar': { kind: 'companies' },
  '#/takvim': { kind: 'timeline' },
  '#/hazirlik': { kind: 'prep' },
  '#/kaynakca': { kind: 'sources' },
}

export function routeFromHash(hash: string): Route {
  if (!hash || hash === '#') return { kind: 'home' }
  return routes[hash] ?? { kind: 'notFound' }
}

export function setHashRoute(hash: string) {
  const target = hash.startsWith('#') ? hash : `#${hash}`
  if (location.hash === target) return
  location.hash = target
}

