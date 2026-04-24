import { el } from '../app/dom'
import { timeline } from '../data/content'

export function renderTimeline(root: HTMLElement) {
  root.append(
    el('section', { class: 'card' }, [
      el('div', { class: 'row between gap' }, [
        el('div', {}, [
          el('h1', {}, ['Başvuru Takvimi (PDF’den derlenen)']),
          el('p', { class: 'muted' }, [
            'Tarih aralıkları yıl bazında değişebilir. Burayı “ne zaman takip edeceğini” hatırlatan bir radar gibi kullan.',
          ]),
        ]),
        el('a', { class: 'btn primary', href: '#/firmalar' }, ['Firmalara git']),
      ]),
    ]),
    el(
      'section',
      { class: 'stack' },
      timeline.map((t) =>
        el('article', { class: 'card' }, [
          el('div', { class: 'kicker' }, [t.window]),
          el('h2', { class: 'company-title' }, [t.who]),
          el('p', { class: 'muted' }, [t.note]),
        ]),
      ),
    ),
  )
}

