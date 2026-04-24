import type { Route } from './router'
import { clear, el } from './dom'
import { renderHome } from '../pages/home'
import { renderCompanies } from '../pages/companies'
import { renderTimeline } from '../pages/timeline'
import { renderPrep } from '../pages/prep'
import { renderSources } from '../pages/sources'

function navLink(label: string, hash: string, current: Route) {
  const active =
    (current.kind === 'home' && hash === '#/') ||
    (current.kind === 'companies' && hash === '#/firmalar') ||
    (current.kind === 'timeline' && hash === '#/takvim') ||
    (current.kind === 'prep' && hash === '#/hazirlik') ||
    (current.kind === 'sources' && hash === '#/kaynakca')

  return el(
    'a',
    {
      href: hash,
      class: active ? 'nav-link active' : 'nav-link',
    },
    [label],
  )
}

export function render(root: HTMLDivElement, route: Route, _onNavigate: (hash: string) => void) {
  clear(root)

  const header = el('header', { class: 'site-header' }, [
    el('div', { class: 'brand' }, [
      el('div', { class: 'brand-title' }, ['Veri Merkezi Staj Rehberi']),
      el('div', { class: 'brand-sub' }, ['İzmir • Bursa • Manisa | Altyapı • Bulut • Sistem Yönetimi']),
    ]),
    el('nav', { class: 'nav' }, [
      navLink('Ana Sayfa', '#/', route),
      navLink('Firma Rehberi', '#/firmalar', route),
      navLink('Başvuru Takvimi', '#/takvim', route),
      navLink('Teknik Hazırlık', '#/hazirlik', route),
      navLink('Kaynakça', '#/kaynakca', route),
    ]),
  ])

  const main = el('main', { class: 'main' })
  const footer = el('footer', { class: 'footer' }, [
    el('div', { class: 'muted' }, [
      'Bu site, sağladığın PDF içeriğindeki firma profilleri ve başvuru notları üzerinden oluşturulmuştur. ',
      'Resmi duyurular firmaların kendi kanallarında değişebilir.',
    ]),
  ])

  root.append(header, main, footer)

  switch (route.kind) {
    case 'home':
      renderHome(main)
      return
    case 'companies':
      renderCompanies(main)
      return
    case 'timeline':
      renderTimeline(main)
      return
    case 'prep':
      renderPrep(main)
      return
    case 'sources':
      renderSources(main)
      return
    default:
      main.append(
        el('section', { class: 'card' }, [
          el('h1', {}, ['Sayfa bulunamadı']),
          el('p', { class: 'muted' }, ['Menüden bir sayfa seçebilir veya ana sayfaya dönebilirsin.']),
          el('a', { class: 'btn', href: '#/' }, ['Ana sayfaya dön']),
        ]),
      )
  }
}

