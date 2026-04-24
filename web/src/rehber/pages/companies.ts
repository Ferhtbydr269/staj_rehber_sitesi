import { el } from '../app/dom'
import { companies, type City, type CompanyCategory } from '../data/companies'

type Filters = {
  q: string
  city: City | 'Hepsi'
  category: CompanyCategory | 'Hepsi'
}

const cityOptions: Array<Filters['city']> = ['Hepsi', 'İzmir', 'Bursa', 'Manisa', 'Çoklu']
const categoryOptions: Array<Filters['category']> = [
  'Hepsi',
  'Veri Merkezi / Hosting',
  'Teknopark (Ağ & Bulut & Yazılım)',
  'Endüstriyel Veri Merkezi',
  'Sanayi (Kurumsal IT)',
  'Telekom Operatörü',
  'Sistem Entegratörü',
  'Siber Güvenlik / Danışmanlık',
]

function normalize(s: string) {
  return s
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
}

function matches(c: (typeof companies)[number], f: Filters) {
  if (f.city !== 'Hepsi' && c.city !== f.city) return false
  if (f.category !== 'Hepsi' && c.category !== f.category) return false

  const q = normalize(f.q.trim())
  if (!q) return true

  const hay = normalize(
    [
      c.name,
      c.city,
      c.location ?? '',
      c.category,
      ...c.focus,
      ...(c.scaleOrNotes ?? []),
      ...(c.internshipNotes ?? []),
      ...c.contacts.map((x) => x.value),
    ].join(' | '),
  )
  return hay.includes(q)
}

function contactHref(kind: 'email' | 'phone' | 'web', value: string) {
  if (kind === 'email') return `mailto:${value}`
  if (kind === 'phone') return `tel:${value.replaceAll(' ', '')}`
  return value
}

export function renderCompanies(root: HTMLElement) {
  let filters: Filters = { q: '', city: 'Hepsi', category: 'Hepsi' }

  const header = el('section', { class: 'card' }, [
    el('div', { class: 'row between gap' }, [
      el('div', {}, [
        el('h1', {}, ['Firma Rehberi']),
        el('p', { class: 'muted' }, [
          'Arama + şehir + kategori filtreleriyle hedefini daralt. Kartlarda “başvuru kanalı” en üstte.',
        ]),
      ]),
      el('a', { class: 'btn', href: '#/takvim' }, ['Takvime bak']),
    ]),
  ])

  const listRoot = el('section', { class: 'stack' })

  const qInput = el('input', {
    class: 'input',
    type: 'search',
    placeholder: 'Ara: şirket, teknoloji, e‑posta, “Linux”, “KVM”, “Tier 3”…',
  }) as HTMLInputElement

  const citySelect = el('select', { class: 'select' }, cityOptions.map((c) => el('option', { value: c }, [c]))) as HTMLSelectElement
  const categorySelect = el(
    'select',
    { class: 'select' },
    categoryOptions.map((c) => el('option', { value: c }, [c])),
  ) as HTMLSelectElement

  const filtersBar = el('section', { class: 'card' }, [
    el('div', { class: 'row wrap gap' }, [
      el('div', { class: 'field' }, [el('div', { class: 'label' }, ['Arama']), qInput]),
      el('div', { class: 'field' }, [el('div', { class: 'label' }, ['Şehir']), citySelect]),
      el('div', { class: 'field wide' }, [el('div', { class: 'label' }, ['Kategori']), categorySelect]),
      el('button', { class: 'btn', type: 'button' }, ['Sıfırla']),
    ]),
  ])

  const resetBtn = filtersBar.querySelector('button') as HTMLButtonElement

  const rerender = () => {
    listRoot.replaceChildren()

    const filtered = companies.filter((c) => matches(c, filters))
    listRoot.append(
      el('div', { class: 'row between' }, [
        el('div', { class: 'muted' }, [`Toplam: ${companies.length} | Gösterilen: ${filtered.length}`]),
        el('div', { class: 'muted' }, ['İpucu: “mail”, “tier”, “kubernetes” gibi terimlerle hızlı hedefle.']),
      ]),
    )

    if (filtered.length === 0) {
      listRoot.append(
        el('div', { class: 'card' }, [
          el('h3', {}, ['Sonuç yok']),
          el('p', { class: 'muted' }, ['Arama terimini sadeleştir veya filtreleri “Hepsi” yap.']),
        ]),
      )
      return
    }

    for (const c of filtered) {
      listRoot.append(
        el('article', { class: 'company-card' }, [
          el('div', { class: 'row between gap' }, [
            el('div', {}, [
              el('div', { class: 'kicker' }, [`${c.city}${c.location ? ` • ${c.location}` : ''}`]),
              el('h2', { class: 'company-title' }, [c.name]),
              el('div', { class: 'chips' }, [
                el('span', { class: 'chip' }, [c.category]),
                ...c.focus.slice(0, 3).map((x) => el('span', { class: 'chip subtle' }, [x])),
              ]),
            ]),
            el(
              'div',
              { class: 'contacts' },
              c.contacts.map((k) =>
                el(
                  'a',
                  { class: 'contact', href: contactHref(k.kind, k.value), target: k.kind === 'web' ? '_blank' : undefined },
                  [k.label ? `${k.label}: ${k.value}` : k.value],
                ),
              ),
            ),
          ]),
          el('div', { class: 'grid-2 gap' }, [
            el('div', {}, [
              el('h3', {}, ['Teknik odak']),
              el('ul', { class: 'list' }, c.focus.map((x) => el('li', {}, [x]))),
            ]),
            el('div', {}, [
              el('h3', {}, ['Kapasite / Notlar']),
              el(
                'ul',
                { class: 'list' },
                (c.scaleOrNotes?.length ? c.scaleOrNotes : ['(Bu bölüm için PDF’de sayısal kapasite/not belirtilmemiş.)']).map((x) =>
                  el('li', {}, [x]),
                ),
              ),
            ]),
          ]),
          c.internshipNotes?.length
            ? el('div', { class: 'note' }, [
                el('h3', {}, ['Staj / Başvuru notu']),
                el('ul', { class: 'list' }, c.internshipNotes.map((x) => el('li', {}, [x]))),
              ])
            : el('div', { class: 'note' }, [
                el('h3', {}, ['Staj / Başvuru notu']),
                el('p', { class: 'muted' }, ['Bu firma için PDF’de özel tarih/kanal notu yok; web veya e‑posta ile ilerle.']),
              ]),
        ]),
      )
    }
  }

  qInput.addEventListener('input', () => {
    filters = { ...filters, q: qInput.value }
    rerender()
  })
  citySelect.addEventListener('change', () => {
    filters = { ...filters, city: citySelect.value as Filters['city'] }
    rerender()
  })
  categorySelect.addEventListener('change', () => {
    filters = { ...filters, category: categorySelect.value as Filters['category'] }
    rerender()
  })
  resetBtn.addEventListener('click', () => {
    filters = { q: '', city: 'Hepsi', category: 'Hepsi' }
    qInput.value = ''
    citySelect.value = 'Hepsi'
    categorySelect.value = 'Hepsi'
    rerender()
  })

  root.append(header, filtersBar, listRoot)
  rerender()
}

