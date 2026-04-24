import { el } from '../app/dom'
import { intro } from '../data/content'

export function renderHome(root: HTMLElement) {
  root.append(
    el('section', { class: 'hero-card' }, [
      el('div', { class: 'hero-top' }, [
        el('h1', {}, [intro.title]),
        el('p', { class: 'lead' }, [intro.subtitle]),
      ]),
      el('div', { class: 'grid-3' }, intro.highlights.map((h) => el('div', { class: 'pill' }, [h]))),
      el('div', { class: 'cta-row' }, [
        el('a', { class: 'btn primary', href: '#/firmalar' }, ['Firmaları keşfet']),
        el('a', { class: 'btn', href: '#/hazirlik' }, ['Teknik hazırlık planı']),
        el('a', { class: 'btn', href: '#/takvim' }, ['Başvuru takvimi']),
      ]),
    ]),
    el('section', { class: 'card' }, [
      el('h2', {}, ['Bu sitede ne var?']),
      el('div', { class: 'grid-2' }, [
        el('div', {}, [
          el('h3', {}, ['Firma profilleri']),
          el('p', { class: 'muted' }, [
            'İletişim kanalı, lokasyon, teknik odak, kapasite/notlar ve (varsa) staj başvuru aralığı tek kartta.',
          ]),
        ]),
        el('div', {}, [
          el('h3', {}, ['Stratejik hazırlık']),
          el('p', { class: 'muted' }, [
            'Ağ + Linux + sanallaştırma/bulut + güvenlik başlıklarını kısa bir “hazırlık checklist” gibi kullan.',
          ]),
        ]),
      ]),
    ]),
  )
}

