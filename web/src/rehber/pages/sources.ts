import { el } from '../app/dom'
import { sources } from '../data/content'

export function renderSources(root: HTMLElement) {
  root.append(
    el('section', { class: 'card' }, [
      el('h1', {}, ['Kaynakça']),
      el('p', { class: 'muted' }, [
        'PDF içindeki “Alıntılanan çalışmalar” bölümü referans alınarak derlenmiştir. Bağlantılar zamanla değişebilir.',
      ]),
    ]),
    el(
      'section',
      { class: 'card' },
      sources.map((s) =>
        el('div', { class: 'source' }, [
          el('div', { class: 'kicker' }, [`[${s.n}]`]),
          el('a', { class: 'source-link', href: s.url, target: '_blank', rel: 'noreferrer' }, [s.title]),
          el('div', { class: 'muted mono' }, [s.url]),
        ]),
      ),
    ),
  )
}

