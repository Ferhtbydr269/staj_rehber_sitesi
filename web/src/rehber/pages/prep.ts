import { el } from '../app/dom'
import { prep } from '../data/content'

export function renderPrep(root: HTMLElement) {
  root.append(
    el('section', { class: 'card' }, [
      el('h1', {}, [prep.title]),
      el('p', { class: 'muted' }, [
        'Bu sayfa, mülakatta “sistemin diliyle konuşabilmek” için minimum ama etkili bir çerçeve sunar.',
      ]),
    ]),
    el('section', { class: 'stack' }, [
      el('article', { class: 'card' }, [
        el('h2', {}, ['Kritik teknik bilgi alanları']),
        el(
          'div',
          { class: 'grid-2 gap' },
          prep.criticalAreas.map((a) =>
            el('div', { class: 'panel' }, [
              el('h3', {}, [a.title]),
              el('ul', { class: 'list' }, a.points.map((p) => el('li', {}, [p]))),
            ]),
          ),
        ),
      ]),
      el('article', { class: 'card' }, [
        el('h2', {}, ['Başvuru süreci için profesyonel tavsiyeler']),
        el(
          'div',
          { class: 'grid-2 gap' },
          prep.professionalTips.map((a) =>
            el('div', { class: 'panel' }, [
              el('h3', {}, [a.title]),
              el('ul', { class: 'list' }, a.points.map((p) => el('li', {}, [p]))),
            ]),
          ),
        ),
      ]),
      el('article', { class: 'card' }, [
        el('h2', {}, ['Bölgesel perspektif']),
        el('ul', { class: 'list' }, prep.perspective.map((p) => el('li', {}, [p]))),
      ]),
      el('article', { class: 'card callout' }, [
        el('h2', {}, ['Hızlı “başvuru hedefleme” önerisi']),
        el('div', { class: 'grid-2 gap' }, [
          el('div', {}, [
            el('h3', {}, ['Bulut/hosting odaklı']),
            el('p', { class: 'muted' }, [
              'Nginx/Apache, Linux servis yönetimi, DNS/CDN, sanallaştırma; incident & ticket kültürü.',
            ]),
          ]),
          el('div', {}, [
            el('h3', {}, ['Kurumsal DC/operasyon odaklı']),
            el('p', { class: 'muted' }, [
              'Network tasarımı, izleme (NOC/SOC), fiziksel & mantıksal güvenlik, yedeklilik, DR senaryoları.',
            ]),
          ]),
        ]),
      ]),
    ]),
  )
}

