import { render } from './render'
import { routeFromHash, setHashRoute } from './router'

export function mountApp(root: HTMLDivElement) {
  const onNavigate = (hash: string) => setHashRoute(hash)

  const sync = () => {
    const route = routeFromHash(location.hash)
    render(root, route, onNavigate)
  }

  window.addEventListener('hashchange', sync)
  sync()
}

